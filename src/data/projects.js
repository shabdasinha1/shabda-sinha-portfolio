export const projects = [
  {
    id: 'simulator',
    name: 'Cybersecurity Training & Assessment Simulator',
    category: 'Offline assessment · Windows',
    role: 'Independent full-stack delivery',
    tags: ['Full Stack', 'Backend', 'Standalone'],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JavaScript', 'REST APIs'],
    problem:
      'A defence-sector client needed repeatable cybersecurity assessments on a Windows system without internet access.',
    description:
      'I took the application from client requirements through architecture, implementation, automated logic tests and local deployment on Windows.',
    outcome: 'The simulator runs entirely offline and automatically scores each randomized assessment.',
    scenes: [
      {
        title: 'Candidate interface',
        text: 'React presents fictional communication scenarios and records responses within a candidate session.',
      },
      {
        title: 'Assessment engine',
        text: 'The local Express service chooses scenarios, randomizes the sequence and prevents repeats. The server evaluates responses and tracks response times.',
      },
      {
        title: 'Consistent results',
        text: 'MongoDB models link candidates, scenarios and assessments. Transaction workflows keep scoring and saved results consistent.',
      },
      {
        title: 'Delivery',
        text: 'I tested scenario selection and scoring logic, installed the application on Windows and handled the final client handover.',
      },
    ],
  },
  {
    id: 'tradepulse',
    name: 'TradePulse AI',
    category: 'Corridor intelligence · SaaS',
    role: 'Frontend engineering & API integration',
    tags: ['Frontend', 'SaaS', 'Analytics'],
    stack: ['React.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'TanStack Query', 'Axios', 'Recharts', 'Vite', 'REST APIs'],
    problem:
      'Businesses evaluating trade corridors needed a consistent view of shipping costs, exchange rates, products and suppliers.',
    description:
      'I built interactive Recharts dashboards that combine data from distributed services and share filters through Redux Toolkit.',
    outcome:
      'Delivered connected analytics and administrative workflows and contributed to the handover of an 18-repository system.',
    scenes: [
      {
        title: 'Shared filters',
        text: 'Redux Toolkit holds corridor, product and date selections so dashboard panels can respond to the same business question.',
      },
      {
        title: 'Server state',
        text: 'TanStack Query caches service responses and deduplicates requests. A shared Axios layer connects analytics, supplier and scheduler services. Next.js and TypeScript support rendering, SEO and type safety.',
      },
      {
        title: 'Intelligence views',
        text: 'Reusable Recharts components present historical trends alongside product intelligence and supplier management interfaces.',
      },
      {
        title: 'Technical handover',
        text: 'I documented service integrations and frontend workflows for the wider engineering team. My ownership covered frontend and integration work.',
      },
    ],
  },
  {
    id: 'fortitude-fashion',
    name: 'Fortitude Fashion',
    category: 'E-commerce · Content management',
    role: 'Full-stack engineering',
    tags: ['Full Stack', 'E-Commerce'],
    stack: ['React.js', 'Next.js', 'TypeScript', 'React Router', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'WebP'],
    problem: 'Store staff needed to update a growing fashion catalogue without editing hardcoded pages.',
    description: 'I built a responsive storefront and a JWT-protected admin portal for managing products and inventory.',
    outcome: 'Staff can search, browse and update 100+ products without developer help.',
    scenes: [
      {
        title: 'Catalogue model',
        text: 'Mongoose schemas link products to categories. Unique indexes and protected category deletion guard catalogue relationships.',
      },
      {
        title: 'Storefront delivery',
        text: 'Search, filters and pagination support catalogue browsing. Next.js and TypeScript provide SEO-friendly rendering and maintainability, while route splitting, lazy loading and WebP images reduce unnecessary downloads.',
      },
    ],
  },
  {
    id: 'qa-preneur',
    name: 'QA Preneur',
    category: 'SaaS · Business operations',
    role: 'Backend services & integrations',
    tags: ['Backend', 'SaaS'],
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Redis',
      'Razorpay',
      'Firebase',
      'Socket.IO',
      'WebSockets',
    ],
    problem:
      'An admin dashboard and consumer mobile app needed consistent authentication, payments and notifications.',
    description: 'I built the Node.js backend and secure REST APIs for the admin panel and mobile app.',
    outcome: 'Both apps use one Razorpay payment API and receive live status updates through Socket.IO.',
    scenes: [
      {
        title: 'Shared services',
        text: 'Authentication, authorization, request validation and centralized error handling support the admin and mobile clients.',
      },
      {
        title: 'Payment updates',
        text: 'Socket.IO and WebSockets deliver real-time payment updates, Redis caching reduces repeated work and Firebase supports push notifications.',
      },
    ],
  },
  {
    id: 'surveillance-analytics',
    name: 'Surveillance Analytics & Video Intelligence Dashboard',
    category: 'Analytics · Secure media',
    role: 'Dashboard development & media integration',
    tags: ['Frontend', 'Analytics', 'Backend'],
    stack: ['React.js', 'Chart.js', 'REST APIs', 'AWS S3', 'Node.js', 'Express.js'],
    problem:
      'Analysts needed to explore processed activity by camera and date, then access the corresponding recordings.',
    description: 'I worked with the AI/ML team to present processed data in interactive reports.',
    outcome: 'Users can filter activity and access recordings through time-limited links.',
    scenes: [
      {
        title: 'Reporting',
        text: 'Chart.js visualizes camera-wise and date-wise activity from processed API data.',
      },
      {
        title: 'Media access',
        text: 'The frontend requests a pre-signed S3 URL through the backend for temporary viewing or download.',
      },
    ],
  },
  {
    id: 'lead-angel',
    name: 'Lead Angel',
    category: 'Graphical reporting',
    role: 'Analytics interfaces',
    tags: ['Frontend', 'Analytics'],
    stack: [],
    problem: 'The client needed activity data presented as graphical reports.',
    description: 'I developed dynamic analytics dashboards and graphical reporting.',
    outcome: 'Received client appreciation for the visualization and reporting work.',
    scenes: [],
  },
  {
    id: 'robotronix',
    name: 'Robotronix Official Website',
    category: 'Company website',
    role: 'End-to-end delivery',
    tags: ['Frontend'],
    stack: [],
    problem: 'Robotronix needed its official web presence developed and delivered.',
    description: 'I led the development and delivery of the official company website.',
    outcome: 'Completed the company website from development through delivery.',
    scenes: [],
  },
];
