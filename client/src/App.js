import { useState } from 'react';
import FileUpload from './components/FileUpload';
import Summary from './components/Summary';
import SectionComparison from './components/SectionComparison';
import Loader from './components/Loader';
import { compareLabels } from './services/api';
import './App.css';

const App = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCompare = async (fileA, fileB) => {
    setLoading(true);
    setResult(null);

    try {
      const data = await compareLabels(fileA, fileB);
      setResult(data);
    } catch (err) {
      alert('Comparison failed');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Pharma Label Comparator</h1>

      <FileUpload onCompare={handleCompare} loading={loading} />

      {loading && <Loader />}

      {result && (
        <>
          <Summary summary={result.summary} />
          {result.sections.map((sec, i) => (
            <SectionComparison key={i} section={sec} />
          ))}
        </>
      )}
    </div>
  );
};

export default App;
