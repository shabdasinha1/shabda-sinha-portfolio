import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '../../common/Section';
import { projects } from '../../../data/projects';
import { Tilt3D } from '../../common/Tilt3D';
import { ProjectVisual } from './ProjectVisual';
const CaseStudy = lazy(() => import('./CaseStudy'));
const filters = ['All projects', ...new Set(projects.flatMap((p) => p.tags))];
const targetProject = () => projects.find((p) => location.hash === '#work-' + p.id);
export function Projects() {
  const [filter, setFilter] = useState(filters[0]);
  const [selected, setSelected] = useState(targetProject);
  useEffect(() => {
    const follow = () => {
      const project = targetProject();
      setSelected(project);
      if (project) document.getElementById('projects')?.scrollIntoView();
    };
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, []);
  function close() {
    if (targetProject()) history.replaceState(null, '', '#projects');
    setSelected(undefined);
  }
  const visible = projects.filter((p) => filter === filters[0] || p.tags.includes(filter));
  return (
    <Section id="projects" labelledBy="work-title">
      <p className="folio-label">Selected engineering work</p>
      <h2 id="work-title" className="chapter-heading">
        Systems I’ve built<span className="ink-dot">.</span>
      </h2>
      <div className="filter-row" role="group" aria-label="Project categories">
        {filters.map((f) => (
          <button aria-pressed={f === filter} key={f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="work-grid">
        {visible.map((p) => {
          const index = projects.indexOf(p),
            flagship = index < 2;
          return (
            <article
              key={p.id}
              className={'work-card ' + (flagship ? 'flagship' : index > 4 ? 'concise' : '')}
            >
              <div>
                <p className="folio-label">
                  {String(index + 1).padStart(2, '0')} / {p.category}
                </p>
                <h3>{p.name}</h3>
                <p className="byline">{p.role}</p>
                <p className="text-muted">{p.description}</p>
                {!!p.stack.length && <p className="stack-line">{p.stack.slice(0, 4).join(' / ')}</p>}
                <button
                  className="text-action"
                  onClick={() => setSelected(p)}
                  aria-label={'Read case study for ' + p.name}
                >
                  Read case study <ArrowUpRight size={16} />
                </button>
              </div>
              {flagship && (
                <Tilt3D max={2} glare={false}>
                  <ProjectVisual project={p} />
                </Tilt3D>
              )}
            </article>
          );
        })}
      </div>
      {selected && (
        <Suspense fallback={<p role="status">Opening case study…</p>}>
          <CaseStudy project={selected} onClose={close} />
        </Suspense>
      )}
    </Section>
  );
}
