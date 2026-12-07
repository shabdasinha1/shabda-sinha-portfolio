import { useEffect, useState } from 'react';
import { skillCategories } from '../../../data/skills';
import { projects } from '../../../data/projects';
import { Section } from '../../common/Section';

export function Skills() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [skill, setSkill] = useState(null);
  useEffect(() => {
    const select = (e) => {
      setCategory('All');
      setSearch(e.detail);
      setSkill(e.detail);
    };
    window.addEventListener('portfolio-skill', select);
    return () => window.removeEventListener('portfolio-skill', select);
  }, []);
  const evidence = skill ? projects.filter((p) => p.stack.includes(skill)) : [];
  const visible = Object.entries(skillCategories)
    .filter(([name]) => category === 'All' || category === name)
    .map(([name, items]) => [
      name,
      items.filter((item) => item.toLowerCase().includes(search.trim().toLowerCase())),
    ])
    .filter(([, items]) => items.length);
  return (
    <Section id="skills" labelledBy="skills-title">
      <p className="folio-label">Technology stack</p>
      <h2 id="skills-title" className="chapter-heading">
        Tools of the trade.
      </h2>
      <div className="stack-controls">
        <input
          aria-label="Search technologies"
          placeholder="Search technologies…"
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setSkill(null);
          }}
        />
        <select
          aria-label="Technology category"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setSkill(null);
          }}
        >
          {['All', ...Object.keys(skillCategories)].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      {visible.map(([name, items]) => (
        <div key={name} className="skill-row">
          <h3>{name}</h3>
          <div className="filter-row">
            {items.map((item) => (
              <button key={item} aria-pressed={skill === item} onClick={() => setSkill(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
      ))}
      {!visible.length && <p role="status">No matching technologies.</p>}
      {skill && (
        <aside className="skill-evidence" aria-live="polite">
          <strong>{skill}</strong>
          <p>
            {evidence.length
              ? 'Used in these professional projects.'
              : 'Listed in my professional experience.'}
          </p>
          {evidence.map((p) => (
            <a key={p.id} href={'#work-' + p.id}>
              {p.name} ↗{' '}
            </a>
          ))}
        </aside>
      )}
    </Section>
  );
}
