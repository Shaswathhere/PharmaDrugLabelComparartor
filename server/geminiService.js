const { GoogleGenAI, Type } = require('@google/genai');
const { Criticality } = require('./criticality');
const { SECTIONS_TO_ANALYZE } = require('./sections');

const analyzeLabels = async (fileABase64, fileBBase64) => {
  if (!process.env.API_KEY) {
    throw new Error('Gemini API key missing');
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  

  const differenceSchema = {
    type: Type.OBJECT,
    properties: {
      description: { type: Type.STRING },
      criticality: {
        type: Type.STRING,
        enum: Object.values(Criticality)
      },
      reason: { type: Type.STRING }
    },
    required: ['description', 'criticality', 'reason']
  };

  const sectionSchema = {
    type: Type.OBJECT,
    properties: {
      sectionName: { type: Type.STRING },
      hasChanges: { type: Type.BOOLEAN },
      labelATextSummary: { type: Type.STRING },
      labelBTextSummary: { type: Type.STRING },
      differences: {
        type: Type.ARRAY,
        items: differenceSchema
      }
    },
    required: [
      'sectionName',
      'hasChanges',
      'labelATextSummary',
      'labelBTextSummary',
      'differences'
    ]
  };

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      summary: {
        type: Type.OBJECT,
        properties: {
          totalChanges: { type: Type.NUMBER },
          safetyCount: { type: Type.NUMBER },
          medicalCount: { type: Type.NUMBER },
          minorCount: { type: Type.NUMBER }
        },
        required: [
          'totalChanges',
          'safetyCount',
          'medicalCount',
          'minorCount'
        ]
      },
      sections: {
        type: Type.ARRAY,
        items: sectionSchema
      }
    },
    required: ['summary', 'sections']
  };


  const prompt = `
You are a Senior Regulatory Affairs Specialist in the pharmaceutical industry.

Document A is the Reference Label (Current).
Document B is the Proposed Label (New).

Extract and compare clinical content even if present in tables, charts, or fine print.

Focus strictly on these sections:
${SECTIONS_TO_ANALYZE.join(', ')}

Classification rules:
- SAFETY_CRITICAL: Boxed warnings, new contraindications, severe adverse reactions.
- MEDICAL_CRITICAL: Dosage, administration, indication changes.
- MINOR: Wording or formatting changes.
For each section:
    1. Scan both documents for relevant information. If the document is a brochure, look for fine print, footnotes, and claims in the graphics.
    2. If a section (like "Contraindications") is missing from the marketing material, note that it is "Not specified in document".
    3. Identify differences in meaning, values, or safety information.
    4. Classify each difference strictly using this criteria:
       - SAFETY_CRITICAL: Changes to Boxed Warnings, new Contraindications, severe Adverse Reactions, or major warnings.
       - MEDICAL_CRITICAL: Changes to Dosage amounts, Administration instructions, new Indications, or removal of Indications.
       - MINOR: Wording changes, design updates, or minor clarifications.
`;


  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: {
      parts: [
        { text: prompt },
        { text: '--- DOCUMENT A ---' },
        {
          inlineData: {
            mimeType: 'application/pdf',
            data: fileABase64
          }
        },
        { text: '--- DOCUMENT B ---' },
        {
          inlineData: {
            mimeType: 'application/pdf',
            data: fileBBase64
          }
        }
      ]
    },
    config: {
      responseMimeType: 'application/json',
      responseSchema,
      temperature: 0.1
    }
  });

  if (!response.text) {
    throw new Error('Empty response from Gemini');
  }

  return JSON.parse(response.text);
};

module.exports = { analyzeLabels };
