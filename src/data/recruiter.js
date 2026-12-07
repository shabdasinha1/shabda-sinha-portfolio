const records = [
  [
    'Full Stack Software Engineer',
    'Full_Stack_Software_Engineer',
    'I take ownership across the interface, API and data model, including independent delivery of standalone Windows software.',
    ['React.js', 'Express.js', 'MongoDB'],
    ['simulator', 'fortitude-fashion'],
  ],
  [
    'Node.js Backend Engineer',
    'Node_JS_Backend_Engineer',
    'I build authenticated services, payment integrations and consistent data workflows for production clients.',
    ['Node.js', 'MongoDB', 'Socket.IO'],
    ['qa-preneur', 'simulator'],
  ],
  [
    'React.js Frontend Engineer',
    'React_JS_Frontend_Engineer',
    'I turn service data into responsive dashboards with shared filters, reusable components and cached requests.',
    ['React.js', 'Redux Toolkit', 'TanStack Query'],
    ['tradepulse', 'surveillance-analytics'],
  ],
];
export const roles = records.map(([name, stem, summary, stack, projects], index) => {
  const prefix = import.meta.env.BASE_URL + 'resumes/Shabda_Sinha_' + stem;
  return {
    name,
    summary,
    stack,
    projects,
    documents: [
      { label: 'One-page résumé', pages: 1, href: prefix + '_One_Page.pdf' },
      { label: 'Detailed résumé', pages: 2, href: prefix + (index === 0 ? '_Resume_V2.pdf' : '_Resume.pdf') },
    ],
  };
});
