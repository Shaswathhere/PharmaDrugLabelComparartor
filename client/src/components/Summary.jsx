const Summary = ({ summary }) => {
  return (
    <div className="summary">
      <h2>Comparison Summary</h2>
      <div className="summary-grid">
        <div className="card total">Total: {summary.totalChanges}</div>
        <div className="card safety">🔴 Safety: {summary.safetyCount}</div>
        <div className="card medical">🟠 Medical: {summary.medicalCount}</div>
        <div className="card minor">🟢 Minor: {summary.minorCount}</div>
      </div>
    </div>
  );
};

export default Summary;
