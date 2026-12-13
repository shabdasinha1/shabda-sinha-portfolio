/**
 * Professional experience — based on the approved role-specific resumes.
 * Both roles were at the same company, so they are grouped under it.
 */
export const experience = {
  index: '02',
  eyebrow: 'Experience',
  title: 'Where I have shipped production software.',
  description:
    'More than two years at one company, from intern to Junior Software Developer, building APIs, integrations and full-stack features for live client products.',
  company: {
    name: 'Robotronix Engineering Tech Pvt. Ltd.',
    period: 'Jul 2024 – Oct 2026',
    summary: 'Indore · SaaS, e-commerce, analytics and standalone software.',
  },
  // Numbers stated on the resume.
  metrics: [
    { value: '100+', label: 'RESTful APIs built and deployed' },
    { value: '8+', label: 'Production web & mobile apps powered' },
    { value: '2', label: 'Junior developers mentored' },
  ],
  roles: [
    {
      id: 'junior-swe',
      title: 'Junior Software Developer',
      subtitle: 'MERN Stack Developer',
      period: 'Jan 2025 – Oct 2026',
      highlights: [
        'Independently delivered an offline Windows assessment simulator and integrated distributed services for TradePulse AI.',
        'Built and deployed 100+ RESTful APIs with Node.js and Express.js, powering 8+ production web and mobile applications across SaaS, e-commerce and analytics domains.',
        'Implemented authentication and authorisation using JWT, refresh tokens and role-based access control (RBAC) to protect user data and admin features.',
        'Designed reusable payment gateway modules for Razorpay and Easebuzz, standardising checkout and billing flows across multiple products.',
        'Optimised MongoDB queries and API endpoints, using indexes and aggregation pipelines for reporting and structured API responses.',
        'Integrated Razorpay, Easebuzz, Socket.IO and Firebase; automated cleanup with cron jobs and secured AWS S3 access with time-limited pre-signed URLs.',
        'Used MongoDB transactions to keep assessment data consistent, and optimized frontend performance with API caching, request deduplication, lazy loading and reusable components.',
        'Worked in Agile sprints with cross-functional teams, taking features from requirements gathering to production deployment.',
        'Mentored 2 junior developers through code reviews and led end-to-end development of the official Robotronix company website.',
        'Gained hands-on experience with TypeScript, Next.js and Redis, and used AI-assisted workflows for implementation, debugging, code review and refactoring.',
      ],
      stack: ['Node.js', 'Express.js', 'React.js', 'Next.js', 'TypeScript', 'MongoDB', 'Redis', 'JWT / RBAC', 'Socket.IO', 'Razorpay', 'Easebuzz', 'AWS S3', 'Firebase'],
    },
    {
      id: 'intern',
      title: 'Software Development Intern',
      subtitle: 'MERN Stack · Full-time',
      period: 'Jul 2024 – Dec 2024',
      highlights: [
        'Developed backend APIs in Node.js and Express.js and integrated them with React.js frontends for live client projects.',
        'Resolved bugs, joined peer code reviews, followed Git/GitLab branching strategies and helped reduce page load times.',
      ],
      stack: ['Node.js', 'Express.js', 'React.js', 'Git', 'GitLab'],
    },
  ],
  recognition: [
    {
      id: 'delivery', text: 'Independently delivered an offline simulator for a defence-sector client.' },
    { id: 'mentoring', text: 'Mentored two junior developers through code reviews.' },
    { id: 'lead-angel',
      text: 'Received client appreciation for dynamic analytics dashboards and graphical reporting built for the Lead Angel project.',
    },
    {
      id: 'incentives',
      text: 'Awarded performance-based incentives for delivering 8+ production applications and 100+ APIs.',
    },
    {
      id: 'workshops',
      text: 'Conducted frontend development workshops for 100+ engineering students.',
    },
  ],
};
