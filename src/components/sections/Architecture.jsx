import { useState } from 'react';
import { workflows } from '../../data/engineering';
export default function Architecture() {
  const [flow, setFlow] = useState(workflows[0]);
  const [step, setStep] = useState(0);
  return (
    <div className="mt-6">
      <label className="folio-label">
        Workflow{' '}
        <select
          value={flow.name}
          onChange={(e) => {
            setFlow(workflows.find((f) => f.name === e.target.value));
            setStep(0);
          }}
        >
          {workflows.map((f) => (
            <option key={f.name}>{f.name}</option>
          ))}
        </select>
      </label>
      <ol className="flow-steps">
        {flow.steps.map(([title], i) => (
          <li key={title}>
            <button aria-pressed={step === i} onClick={() => setStep(i)}>
              <small>0{i + 1}</small>
              {title}
            </button>
          </li>
        ))}
      </ol>
      <p aria-live="polite" className="flow-description" key={flow.name + step}>
        {flow.steps[step][1]}
      </p>
      <a className="text-action" href={'#work-' + flow.project}>
        Open related case study ↗
      </a>
    </div>
  );
}
