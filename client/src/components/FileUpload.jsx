import { useState } from 'react';

const FileUpload = ({ onCompare, loading }) => {
  const [fileAName, setFileAName] = useState('');
  const [fileBName, setFileBName] = useState('');

  const handleCompare = () => {
    const fileA = document.getElementById('labelA').files[0];
    const fileB = document.getElementById('labelB').files[0];

    if (!fileA || !fileB) {
      alert('Please upload both drug label PDFs');
      return;
    }

    onCompare(fileA, fileB);
  };

  return (
    <div className="upload-card">
      <h2>Upload Drug Labels</h2>
      <p className="upload-subtitle">
        Upload the <strong>Reference</strong> and <strong>Proposed</strong> pharma label PDFs.
      </p>

      <div className="upload-grid">
        {/* Label A */}
        <label className={`upload-box ${fileAName ? 'uploaded' : ''}`}>
          <span className="upload-title">Label A</span>
          <span className="upload-desc">Reference Label</span>

          {fileAName ? (
            <span className="file-name">📄 {fileAName}</span>
          ) : (
            <span className="upload-hint">Click to upload PDF</span>
          )}

          <input
            type="file"
            accept="application/pdf"
            id="labelA"
            onChange={(e) => setFileAName(e.target.files[0]?.name || '')}
          />
        </label>

        {/* Label B */}
        <label className={`upload-box ${fileBName ? 'uploaded' : ''}`}>
          <span className="upload-title">Label B</span>
          <span className="upload-desc">Proposed Label</span>

          {fileBName ? (
            <span className="file-name">📄 {fileBName}</span>
          ) : (
            <span className="upload-hint">Click to upload PDF</span>
          )}

          <input
            type="file"
            accept="application/pdf"
            id="labelB"
            onChange={(e) => setFileBName(e.target.files[0]?.name || '')}
          />
        </label>
      </div>

      <button
        className="compare-btn"
        disabled={loading || !fileAName || !fileBName}
        onClick={handleCompare}
      >
        {loading ? 'Analyzing…' : 'Compare Labels'}
      </button>
    </div>
  );
};

export default FileUpload;
