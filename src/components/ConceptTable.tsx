import type { Concept } from '../types';
import { validateScore, getConceptColor } from '../utils';
import './ConceptTable.css';

interface ConceptTableProps {
  concepts: Concept[];
  onConceptChange: (id: number, updates: Partial<Concept>) => void;
}

function ConceptTable({ concepts, onConceptChange }: ConceptTableProps) {
  const handleNameChange = (id: number, name: string) => {
    onConceptChange(id, { name });
  };

  const handleImpactChange = (id: number, value: string) => {
    const impact = validateScore(value);
    onConceptChange(id, { impact });
  };

  const handleEffortChange = (id: number, value: string) => {
    const effort = validateScore(value);
    onConceptChange(id, { effort });
  };

  return (
    <div className="concept-table-container">
      <h2>Product Concepts</h2>
      <div className="table-wrapper">
        <table className="concept-table">
          <thead>
            <tr>
              <th className="col-id">#</th>
              <th className="col-name">Concept</th>
              <th className="col-score">Impact<br /><span className="hint">(1-10)</span></th>
              <th className="col-score">Effort<br /><span className="hint">(1-10)</span></th>
            </tr>
          </thead>
          <tbody>
            {concepts.map((concept) => (
              <tr 
                key={concept.id}
                style={{ 
                  borderLeft: `4px solid ${getConceptColor(concept.id)}`,
                }}
              >
                <td className="col-id">
                  <span 
                    className="color-indicator"
                    style={{ backgroundColor: getConceptColor(concept.id) }}
                  />
                  {concept.id}
                </td>
                <td className="col-name">
                  <input
                    type="text"
                    value={concept.name}
                    onChange={(e) => handleNameChange(concept.id, e.target.value)}
                    placeholder="Enter concept name..."
                    className="name-input"
                  />
                </td>
                <td className="col-score">
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={concept.impact ?? ''}
                    onChange={(e) => handleImpactChange(concept.id, e.target.value)}
                    className="score-input"
                  />
                </td>
                <td className="col-score">
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={concept.effort ?? ''}
                    onChange={(e) => handleEffortChange(concept.id, e.target.value)}
                    className="score-input"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ConceptTable;

