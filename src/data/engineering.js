export const expertise = [
  {
    title: 'Frontend engineering',
    icon: 'layout',
    text: 'Coordinate shared filters, charts and remote state across a React dashboard.',
    project: 'tradepulse',
    keywords: 'Redux Toolkit · TanStack Query',
  },
  {
    title: 'Backend engineering',
    icon: 'server',
    text: 'Serve mobile and administrative clients through validated APIs and shared payment services.',
    project: 'qa-preneur',
    keywords: 'Express.js · Socket.IO',
  },
  {
    title: 'Database engineering',
    icon: 'database',
    text: 'Keep assessment scores and candidate results consistent across writes.',
    project: 'simulator',
    keywords: 'Mongoose · Transactions',
  },
  {
    title: 'Cloud & integrations',
    icon: 'cloud',
    text: 'Give dashboard users time-limited access to stored recordings.',
    project: 'surveillance-analytics',
    keywords: 'AWS S3 · Pre-signed URLs',
  },
  {
    title: 'Performance engineering',
    icon: 'chart',
    text: 'Load storefront routes on demand and serve smaller product images.',
    project: 'fortitude-fashion',
    keywords: 'Code splitting · WebP',
  },
  {
    title: 'Software delivery',
    icon: 'tools',
    text: 'Carry requirements through development, testing, installation and handover.',
    project: 'simulator',
    keywords: 'Logic tests · Windows deployment',
  },
];
export const workflows = [
  {
    name: 'Offline assessment',
    project: 'simulator',
    steps: [
      ['Candidate UI', 'React presents the selected scenario.'],
      ['Local API', 'Express receives the candidate response on the local machine.'],
      ['Scoring', 'The assessment engine evaluates the response and tracks timing.'],
      ['MongoDB', 'A transaction keeps results and assessment progression consistent.'],
    ],
  },
  {
    name: 'Trade intelligence',
    project: 'tradepulse',
    steps: [
      ['Dashboard', 'A visitor chooses a corridor and product.'],
      ['Redux Toolkit', 'Shared filters synchronize the panels.'],
      ['Query & Axios', 'Query caching and a common API layer coordinate requests.'],
      ['Services', 'Analytics and supplier services return the selected data.'],
    ],
  },
  {
    name: 'Secure media',
    project: 'surveillance-analytics',
    steps: [
      ['Report', 'A user selects a recording.'],
      ['Backend', 'The application requests temporary media access.'],
      ['AWS S3', 'A pre-signed URL scopes access to a stored object.'],
      ['Playback', 'The user can view or download the recording before expiry.'],
    ],
  },
  {
    name: 'Payments',
    project: 'qa-preneur',
    steps: [
      ['Client', 'The mobile or administration interface initiates a payment workflow.'],
      ['Payment API', 'The backend consolidates payment operations.'],
      ['Razorpay', 'The provider processes the payment.'],
      ['Status', 'Socket.IO carries payment-related updates to the client.'],
    ],
  },
  {
    name: 'Catalogue',
    project: 'fortitude-fashion',
    steps: [
      ['Admin portal', 'An administrator edits a product.'],
      ['REST API', 'Protected endpoints handle catalogue changes.'],
      ['Models', 'Mongoose associates products with categories.'],
      ['Storefront', 'The storefront loads the updated catalogue.'],
    ],
  },
];
