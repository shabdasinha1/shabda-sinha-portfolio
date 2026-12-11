import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { Dialog } from '../common/Dialog';
import { projects } from '../../data/projects';
import { roles } from '../../data/recruiter';
import { socials } from '../../data/socials';
import { navItems } from '../../data/navigation';
import { skillCategories } from '../../data/skills';
import { useTheme } from '../../hooks/useTheme';
const commands = [
  ...[
    ...navItems,
    { id: 'recruiter', label: 'Recruiter hub' },
    { id: 'architecture', label: 'Architecture playground' },
    { id: 'education', label: 'Education' },
  ].map((i) => ({ label: i.label, href: '#' + i.id })),
  ...projects.map((p) => ({ label: p.name, href: '#work-' + p.id })),
  ...roles.flatMap((r) =>
    r.documents.map((d) => ({ label: r.name + ' · ' + d.label, href: d.href, download: true })),
  ),
  ...socials,
  ...Object.values(skillCategories)
    .flat()
    .map((label) => ({ label, href: '#skills', skill: label })),
];
export function CommandPalette() {
  const [open, setOpen] = useState(false),
    [query, setQuery] = useState('');
  const { toggleTheme } = useTheme();
  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (!document.querySelector('dialog[open]') || document.querySelector('#commands-title')) {
          setOpen((v) => !v);
          setQuery('');
        }
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  const options = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));
  function navigate(c) {
    setOpen(false);
    if (c.skill) window.dispatchEvent(new CustomEvent('portfolio-skill', { detail: c.skill }));
  }
  return (
    <>
      <button
        className="command-trigger"
        aria-keyshortcuts="Control+k Meta+k"
        title="Search portfolio (Ctrl / ⌘ K)"
        onClick={() => {
          setOpen(true);
          setQuery('');
        }}
      >
        <Search size={16} aria-hidden="true" />
          <span className="sr-only">Search portfolio</span>
        <kbd>{/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'}</kbd>
      </button>
      {open && (
        <Dialog compact titleId="commands-title" onClose={() => setOpen(false)}>
          <h2 id="commands-title">Search portfolio</h2>
          <input
            autoFocus
            type="search"
            aria-label="Search commands"
            placeholder="Project, technology, resume…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="command-results">
            {options.map((c) => (
              <a
                key={c.label + c.href}
                href={c.href}
                download={c.download || undefined}
                onClick={() => navigate(c)}
              >
                {c.label} <span>↗</span>
              </a>
            ))}
            {'switch theme'.includes(query.toLowerCase()) && (
              <button
                onClick={() => {
                  toggleTheme();
                  setOpen(false);
                }}
              >
                Switch theme
              </button>
            )}
            {!options.length && !'switch theme'.includes(query.toLowerCase()) && <p>No results.</p>}
          </div>
        </Dialog>
      )}
    </>
  );
}
