import { lazy, Suspense, useState } from 'react';
import { Section } from '../common/Section';
import { Icon } from '../icons/Icon';
import { expertise } from '../../data/engineering';
import { projects } from '../../data/projects';
const Architecture = lazy(() => import('./Architecture'));

export function Engineering() {
  const [open, setOpen] = useState(false);
  return (
    <Section id="expertise" labelledBy="expertise-title">
      <p className="folio-label">Engineering expertise</p>
      <h2 id="expertise-title" className="chapter-heading">
        How I build.
      </h2>
      <div className="expertise-grid">
        {expertise.map((e) => (
          <article key={e.title}>
            <Icon name={e.icon} className="size-6 text-accent" />
            <h3>{e.title}</h3>
            <p>{e.text}</p>
            <div className="stack-line">{e.keywords}</div>
            <a className="text-action" href={'#work-' + e.project}>
              {projects.find((p) => p.id === e.project).name} ↗
            </a>
          </article>
        ))}
      </div>
      <div className="system-panel" id="architecture">
        <p className="folio-label">Architecture playground</p>
        <h3 className="chapter-heading">Follow a request.</h3>
        <p>Explore simplified flows from five professional projects.</p>
        <button className="text-action" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Close playground' : 'Explore architecture'} {open ? '−' : '→'}
        </button>
        {open && (
          <Suspense fallback={<p>Loading workflows…</p>}>
            <Architecture />
          </Suspense>
        )}
      </div>
    </Section>
  );
}
