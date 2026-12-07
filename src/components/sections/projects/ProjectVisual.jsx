import { useState } from 'react';
import { Activity, Fingerprint, Network, ScanLine } from 'lucide-react';
export function ProjectVisual({ project, scene = 0 }) {
  const trade = project.id === 'tradepulse';
  const [view, setView] = useState(0);
  const views = trade ? ['Exchange rate', 'Shipping cost'] : ['Session', 'Assessment'];
  const trends = [
    [94, 88, 98, 78, 85, 70, 76, 47, 56, 37, 52, 33],
    [48, 57, 44, 83, 75, 61, 91, 79, 109, 93, 86, 71],
  ];
  const Icon = trade ? Network : Fingerprint;
  const Detail = trade ? Activity : ScanLine;
  return (
    <figure className={'project-visual ' + (trade ? 'trade' : 'assessment')}>
      <div className="visual-top">
        <Icon size={21} />
        <span>{trade ? 'CORRIDOR INTELLIGENCE' : 'ASSESSMENT ENGINE'}</span>
      </div>
      <div className="preview-picker" role="group" aria-label={project.name + ' example views'}>
        {views.map((name, i) => (
          <button key={name} aria-pressed={view === i} onClick={() => setView(i)}>
            {name}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 500 190"
        role="img"
        aria-label={trade ? 'Illustrative corridor trend lines' : 'Conceptual assessment signal rings'}
      >
        {trade ? (
          <g fill="none" stroke="currentColor">
            {[0, 1, 2].map((i) => (
              <path
                key={i}
                opacity={i === scene % 3 ? 1 : 0.42}
                strokeWidth={i === scene % 3 ? 4 : 1.5}
                transform={'translate(0 ' + i * 10 + ')'}
                d={trends[view]
                  .map((y, x) => (x ? 'L' : 'M') + x * 45 + ' ' + (y + i * Math.sin(x) * 9))
                  .join(' ')}
              />
            ))}
          </g>
        ) : (
          <g fill="none" stroke="currentColor" transform="translate(250 95)">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <ellipse
                key={i}
                rx={22 + i * 8}
                ry={13 + i * 8}
                transform={'rotate(' + (i * (view ? 23 : 11) + scene * 13) + ')'}
                strokeWidth={i % 3 === scene % 3 ? 2.8 : 1}
              />
            ))}
            <path d="M-160 0h95m130 0h95M0 -90v18m0 144v18" strokeDasharray="3 4" />
          </g>
        )}
      </svg>
      <p className="preview-detail" aria-live="polite">
        {trade
          ? view
            ? 'Shipping cost index · 12 sample periods'
            : 'Exchange rate index · 12 sample periods'
          : view
            ? 'Local scoring → saved result'
            : 'Candidate session → scenario selection'}
      </p>
      <div className="visual-base">
        <Detail size={16} />
        <span>{project.scenes[scene]?.title}</span>
        <span className="ml-auto">
          0{scene + 1} / 0{project.scenes.length}
        </span>
      </div>
      <figcaption>Illustrative project visualization · synthetic data</figcaption>
    </figure>
  );
}
