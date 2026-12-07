import { useEffect, useRef, useState } from 'react';
import { Dialog } from '../../common/Dialog';
import { ProjectLinks } from './ProjectLinks';
import { ProjectVisual } from './ProjectVisual';

import { workflows } from '../../../data/engineering';

export default function CaseStudy({ project, onClose }) {
  const workflow = workflows.find((flow) => flow.project === project.id);
  const body = useRef(null);
  const [scene, setScene] = useState(0);
  useEffect(() => {
    if (!project.scenes.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setScene(Number(entry.target.dataset.scene));
      },
      { root: body.current.closest('dialog'), rootMargin: '0px 0px -30% 0px', threshold: 0.5 },
    );
    body.current.querySelectorAll('[data-scene]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [project]);
  return (
    <Dialog titleId="case-title" onClose={onClose}>
      <article ref={body}>
        <p className="folio-label">Professional project · {project.category}</p>
        <h2 id="case-title" className="chapter-heading">
          {project.name}
        </h2>
        <p className="byline">{project.role}</p>
        <p className="case-lead">{project.problem}</p>
        <div className="case-layout">
          <div className="case-sticky">
            {['simulator', 'tradepulse'].includes(project.id) && (
              <ProjectVisual project={project} scene={scene} />
            )}
            {workflow && (
              <figure className="case-flow">
                <figcaption className="folio-label">Conceptual architecture</figcaption>
                <ol>
                  {workflow.steps.map(([label], i) => (
                    <li key={label}>
                      <span aria-hidden="true">{i === 0 ? '●' : '↓'}</span> {label}
                    </li>
                  ))}
                </ol>
              </figure>
            )}
            {!!project.stack.length && <p className="stack-line">{project.stack.join(' / ')}</p>}
          </div>
          <div>
            <h3>My contribution</h3>
            <p>{project.description}</p>
            {project.scenes.map((s, i) => (
              <section className="case-scene" data-scene={i} key={s.title}>
                <span className="folio-label">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </section>
            ))}
            <h3>Outcome</h3>
            <p>{project.outcome}</p>
            <ProjectLinks links={project.links} projectName={project.name} />
          </div>
        </div>
      </article>
    </Dialog>
  );
}
