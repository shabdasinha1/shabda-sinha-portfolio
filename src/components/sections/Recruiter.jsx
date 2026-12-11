import { useState } from 'react';
import { roles } from '../../data/recruiter';
import { projects } from '../../data/projects';
import { profile } from '../../data/profile';
import { Section } from '../common/Section';
import { SocialLinks } from '../common/SocialLinks';
import { CopyEmailButton } from './contact/CopyEmailButton';
import { FileText, Download } from 'lucide-react';

export function Recruiter() {
  const [role, setRole] = useState(roles[0]);
  return (
    <Section id="recruiter" labelledBy="recruiter-title" tone="muted">
      <p className="folio-label">Recruiter hub</p>
      <h2 id="recruiter-title" className="chapter-heading">
        Choose your resume.
      </h2>
      <p className="text-muted">
        Indore, Madhya Pradesh, India · 2+ years of experience · Available immediately for full-time, remote and relocation
        opportunities.
      </p>
      <div className="filter-row">
        {roles.map((r) => (
          <button key={r.name} aria-pressed={r === role} onClick={() => setRole(r)}>
            {r.name}
          </button>
        ))}
      </div>
      <div key={role.name} className="recruiter-spread">
        <div>
          <h3>{role.name}</h3>
          <p>{role.summary}</p>
          <p className="stack-line">{role.stack.join(' / ')}</p>
          {role.projects.map((id) => (
            <a className="block underline mt-2" key={id} href={'#work-' + id}>
              {projects.find((p) => p.id === id).name} ↗
            </a>
          ))}
        </div>
        <div>
          {role.documents.map((d) => (
            <div key={d.label} className="document-row">
              <FileText aria-hidden="true" />
              <div>
                <strong>{d.label}</strong>
                <p className="folio-label">
                  PDF · {d.pages} {d.pages === 1 ? 'page' : 'pages'}
                </p>
              </div>
              <div className="doc-actions">
                <a
                  aria-label={'View ' + role.name + ' ' + d.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  href={d.href}
                >
                  View
                </a>
                <a href={d.href} download aria-label={'Download ' + role.name + ' ' + d.label}>
                  <Download size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <CopyEmailButton email={profile.email} />
        <SocialLinks />
      </div>
    </Section>
  );
}
