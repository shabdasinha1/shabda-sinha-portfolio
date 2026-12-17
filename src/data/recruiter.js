const records = [
  [
    'Full Stack Software Engineer',
    'Full_Stack',
    'I shipped 8+ React frontends and built 100+ secure REST APIs. My work spans SaaS, e-commerce, analytics and offline training for the defence sector.',
    ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
    ['simulator', 'tradepulse', 'qa-preneur', 'fortitude-fashion'],
    2,
  ],
  [
    'Backend Developer',
    'Backend_Developer',
    'I build secure Node.js and Express.js APIs, MongoDB data models and payment and real-time integrations for production clients.',
    ['Node.js', 'Express.js', 'JavaScript'],
    ['simulator', 'qa-preneur'],
  ],
  [
    'Frontend Developer',
    'Frontend_Developer',
    'I build responsive React.js and Next.js interfaces, interactive dashboards and reusable components with efficient API integrations.',
    ['React.js', 'Next.js', 'TypeScript'],
    ['tradepulse', 'fortitude-fashion'],
  ],
];
export const roles = records.map(([name, stem, summary, stack, projects, pages = 1]) => {
  const prefix = import.meta.env.BASE_URL + 'resumes/Shabda_Sinha_' + stem;
  return {
    name,
    summary,
    stack,
    projects,
    documents: [{ label: 'Resume', pages, href: prefix + '_Resume.pdf' }],
  };
});
