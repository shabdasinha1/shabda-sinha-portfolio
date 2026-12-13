const records = [
  [
    'Full Stack Software Engineer',
    'Full_Stack',
    'I take features from requirements to deployment across React.js and Next.js interfaces, Node.js and Express.js APIs and MongoDB data.',
    ['React.js', 'Next.js', 'Node.js'],
    ['simulator', 'tradepulse'],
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
export const roles = records.map(([name, stem, summary, stack, projects]) => {
  const prefix = import.meta.env.BASE_URL + 'resumes/Shabda_Sinha_' + stem;
  return {
    name,
    summary,
    stack,
    projects,
    documents: [{ label: 'Resume', pages: 1, href: prefix + '_Resume.pdf' }],
  };
});
