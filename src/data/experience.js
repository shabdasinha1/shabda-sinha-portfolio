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
    summary: 'Indore · SaaS, e-commerce, analytics and defence training.',
  },
  // Numbers stated on the resume.
  metrics: [
    { value: '100+', label: 'RESTful APIs built and deployed' },
    { value: '8+', label: 'Full-stack applications deployed' },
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
        'Delivered 8+ full-stack applications across SaaS, e-commerce and analytics, from requirements and architecture through testing and deployment.',
        'Built 100+ REST APIs with Node.js and Express.js, securing them with input validation, JWT access and refresh tokens, and role-based access control (RBAC).',
        'Built a unified payment API with reusable modules for Razorpay and Easebuzz.',
        'Optimised MongoDB queries and API endpoints, using indexes and aggregation pipelines for reporting and structured API responses.',
        'Secured video downloads with time-limited AWS S3 pre-signed URLs and added Firebase push notifications for web and mobile users.',
        'Used MongoDB transactions to keep assessment data consistent, and optimized frontend performance with API caching, request deduplication, lazy loading and reusable components.',
        'Built interactive dashboards for business teams and integrated WebSockets and background jobs.',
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
        'Submitted bug fixes for peer review through GitLab and helped improve page load times and API response consistency.',
      ],
      stack: ['Node.js', 'Express.js', 'React.js', 'Git', 'GitLab'],
    },
  ],
  recognition: [
    {
      id: 'delivery', text: 'Independently delivered an offline simulator for a defence-sector client.' },
    { id: 'mentoring', text: 'Mentored two junior developers through code reviews.' },
    { id: 'qa-preneur',
      text: 'Received client recognition and a bonus for delivering the QA Preneur platform.',
    },
    {
      id: 'incentives',
      text: 'Earned performance incentives for consistent delivery across client projects.',
    },
    {
      id: 'workshops',
      text: 'Conducted frontend development workshops for 100+ engineering students.',
    },
  ],
};
