const getColorClass = (criticality) => {
  if (criticality === "SAFETY_CRITICAL") return "diff safety";
  if (criticality === "MEDICAL_CRITICAL") return "diff medical";
  return "diff minor";
};

const SectionComparison = ({ section }) => {
  return (
    <div className="section">
      <h3>{section.sectionName}</h3>

      <div className="side-by-side">
        <div>
          <h4>Label A (Reference)</h4>
          <p style={{ whiteSpace: "pre-wrap", lineHeight: "1.6" }}>
            {section.labelATextSummary}
          </p>
        </div>
        <div>
          <h4>Label B (Proposed)</h4>
          <p style={{ whiteSpace: "pre-wrap", lineHeight: "1.6" }}>
            {section.labelBTextSummary}
          </p>
        </div>
      </div>

      {section.hasChanges && (
        <ul className="diff-list">
          {section.differences.map((d, i) => (
            <li key={i} className={getColorClass(d.criticality)}>
              <strong>{d.criticality}</strong>: {d.description}
              <br />
              <em>{d.reason}</em>
            </li>
          ))}
        </ul>
      )}

      {!section.hasChanges && <p className="no-change">No changes</p>}
    </div>
  );
};

export default SectionComparison;
