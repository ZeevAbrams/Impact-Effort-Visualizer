import { useState } from 'react';
import type { Concept } from './types';
import { initializeConcepts } from './utils';
import ConceptTable from './components/ConceptTable';
import ImpactEffortChart from './components/ImpactEffortChart';
import './App.css';

function App() {
  const [concepts, setConcepts] = useState<Concept[]>(initializeConcepts(20));

  const handleConceptChange = (id: number, updates: Partial<Concept>) => {
    setConcepts(prevConcepts =>
      prevConcepts.map(concept =>
        concept.id === id ? { ...concept, ...updates } : concept
      )
    );
  };

  const handlePointChange = (id: number, effort: number, impact: number) => {
    setConcepts(prevConcepts =>
      prevConcepts.map(concept =>
        concept.id === id ? { ...concept, effort, impact } : concept
      )
    );
  };

  const handleReset = () => {
    setConcepts(initializeConcepts(20));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Impact Effort Visualizer</h1>
        <button className="reset-button" onClick={handleReset}>
          Reset All
        </button>
      </header>
      <div className="app-content">
        <div className="table-section">
          <ConceptTable concepts={concepts} onConceptChange={handleConceptChange} />
        </div>
        <div className="chart-section">
          <ImpactEffortChart concepts={concepts} onPointChange={handlePointChange} />
        </div>
      </div>
    </div>
  );
}

export default App;

