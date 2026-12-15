export const PROJECT_CATEGORIES = ['All', 'AI & ML', 'Full-Stack', 'Blockchain'];

export const PROJECTS = [
  {
    id: 'medtrust',
    title: 'MedTrust — AI Medical Crowdfunding Platform',
    category: 'AI & ML',
    tags: ['AI & ML', 'Full-Stack', 'Security'],
    summary:
      'An AI-assisted verification and risk-analysis platform built to improve transparency and donor trust in medical crowdfunding.',
    problem:
      'Medical crowdfunding campaigns often lack verifiable documentation checks, making it difficult for donors to distinguish genuine emergencies from fraudulent appeals.',
    solution:
      'Built a Flask and SQLite web platform combining automated risk scoring, campaign verification workflows, donation tracking, and cryptographic integrity using SHA-256 hashing and AES-256 encryption.',
    technologies: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript', 'SHA-256', 'AES-256'],
    features: [
      'AI-based campaign risk score estimation',
      'Structured campaign verification pipeline',
      'End-to-end donation tracking ledger',
      'Secure admin & donor dashboard with AES-256 / SHA-256 protection',
    ],
    learningOutcome:
      'Learned how to pair backend cryptography primitives with practical verification workflows in Flask.',
    github: null,
    availabilityLabel: 'Academic Project',
    featured: true,
    accent: 'from-indigo-500 to-cyan-500',
  },
  {
    id: 'green-campus',
    title: 'Green Campus Energy Monitor',
    category: 'Full-Stack',
    tags: ['Full-Stack', 'Data Viz'],
    summary:
      'An intelligent campus energy monitoring dashboard helping educational institutions track consumption and identify efficiency opportunities.',
    problem:
      'Educational campuses struggle to monitor electricity usage across departments in real time, resulting in avoidable energy waste.',
    solution:
      'Developed a role-based Flask dashboard integrated with Chart.js visualizations and SQLite storage to inspect consumption trends and generate actionable reports.',
    technologies: ['Python', 'Flask', 'SQLite', 'Chart.js', 'HTML', 'CSS'],
    features: [
      'Interactive energy consumption dashboard',
      'Real-time monitoring views with Chart.js',
      'Exportable usage summary reports',
      'Role-based authentication for administrators & staff',
    ],
    learningOutcome:
      'Strengthened database schema design, role-based access control, and visual analytics with Chart.js.',
    github: null,
    availabilityLabel: 'Academic Project',
    featured: true,
    accent: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'diabetes-prediction',
    title: 'Diabetes Prediction using Machine Learning',
    category: 'AI & ML',
    tags: ['AI & ML', 'Healthcare'],
    summary:
      'A supervised machine learning workflow designed to assist early diabetes risk screening using clinical feature evaluation.',
    problem:
      'Early detection of diabetes risk from routine diagnostic metrics requires reliable, interpretable classification models rather than guesswork.',
    solution:
      'Implemented a structured Python ML pipeline with Pandas preprocessing, NumPy numerical transforms, and Scikit-learn classifiers evaluated through confusion matrices and classification reports.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
    features: [
      'Data cleaning and feature preprocessing',
      'Diagnostic prediction workflow',
      'Confusion matrix visualization & error analysis',
      'Precision, recall, and F1 classification report evaluation',
    ],
    learningOutcome:
      'Built strong intuition around false negatives in healthcare ML and systematic model evaluation metrics.',
    github: null,
    availabilityLabel: 'Academic Project',
    featured: true,
    accent: 'from-violet-500 to-fuchsia-500',
  },
  {
    id: 'blockchain-visitor',
    title: 'Blockchain Visitor Management System',
    category: 'Blockchain',
    tags: ['Blockchain', 'Security'],
    summary:
      'A tamper-evident visitor registration and QR pass verification system backed by Ethereum smart contracts.',
    problem:
      'Traditional paper or centralized visitor logs can be altered retroactively, weakening campus and facility auditability.',
    solution:
      'Created a Solidity-backed visitor verification flow where host approvals issue verifiable QR passes anchored on Ethereum.',
    technologies: ['Blockchain', 'Ethereum', 'Solidity', 'QR Code'],
    features: [
      'On-chain visitor registration records',
      'Host approval workflow prior to entry',
      'Dynamic QR Code pass generation',
      'Immutable blockchain pass verification',
    ],
    learningOutcome:
      'Explored how smart contracts enforce auditability and prevent silent tampering in access logs.',
    github: null,
    availabilityLabel: 'Academic Project',
    featured: false,
    accent: 'from-amber-500 to-orange-500',
  },
  {
    id: 'alvena-smart-vault',
    title: 'ALVENA Smart Vault',
    category: 'Blockchain',
    tags: ['Blockchain', 'Full-Stack', 'Security'],
    summary:
      'A decentralized multisignature smart contract wallet on Ethereum Sepolia with Google Authentication, MetaMask integration, and Firebase Firestore proposal tracking.',
    problem:
      'Single-key wallets create a single point of failure where one compromised signer can execute unauthorized treasury transfers.',
    solution:
      'Built a Solidity multisignature vault on Ethereum Sepolia integrated with Ethers.js, MetaMask, and Firebase Firestore so transactions require multi-owner proposals and approvals before execution.',
    technologies: [
      'Solidity',
      'Ethers.js',
      'Ethereum Sepolia',
      'MetaMask',
      'Firebase',
      'JavaScript',
      'HTML',
      'CSS',
    ],
    features: [
      'Google Sign-In with Firebase Authentication & Firestore',
      'MetaMask wallet connection & Sepolia treasury balance',
      'Multi-owner transaction proposal & approval workflow',
      'Proposal, approval & transaction activity history tracking',
    ],
    learningOutcome:
      'Integrated on-chain multisignature contract execution with off-chain Firebase proposal workflows and owner verification.',
    github: 'https://github.com/aarthi02032008-spec/Alvena-Smart-Vault',
    featured: true,
    accent: 'from-indigo-600 to-violet-600',
  },
  {
    id: 'wallet',
    title: 'Wallet',
    category: 'Blockchain',
    tags: ['Blockchain', 'Web3'],
    summary:
      'A JavaScript and Ethers.js Ethereum wallet module handling account generation, transaction creation, and blockchain interaction.',
    problem:
      'Understanding low-level Ethereum key management and transaction signing requires building wallet primitives directly without heavy abstractions.',
    solution:
      'Implemented wallet creation and transaction utilities in Node.js using Ethers.js v6 with environment-backed provider configuration.',
    technologies: ['JavaScript', 'Node.js', 'Ethers.js', 'Ethereum'],
    features: [
      'Programmatic wallet initialization and key handling',
      'Ethereum transaction signing and dispatch',
      'Ethers.js v6 provider integration',
      'Modular wallet and transaction script separation',
    ],
    learningOutcome:
      'Strengthened foundational knowledge of Ethereum signers, transaction lifecycles, and Ethers.js v6 APIs.',
    github: 'https://github.com/aarthi02032008-spec/wallet',
    featured: false,
    accent: 'from-sky-500 to-cyan-500',
  },
  {
    id: 'alvena-wallet',
    title: 'ALVENA Crypto Wallet',
    category: 'Blockchain',
    tags: ['Blockchain', 'Full-Stack'],
    summary:
      'A React and Ethers.js Ethereum wallet interface supporting account creation, importing, transfers, and transaction tracking.',
    problem:
      'New Web3 learners need a clean, understandable interface to practice key management, balances, and Ethereum transactions.',
    solution:
      'Built a React wallet application connected with Ethers.js and Firebase to manage wallet creation, imports, transfers, and activity history.',
    technologies: ['React', 'Firebase', 'Ethereum', 'Ethers.js'],
    features: [
      'New wallet generation & existing wallet import',
      'Live ETH balance lookup',
      'Send and receive transaction flows',
      'Structured transaction history view',
    ],
    learningOutcome:
      'Practiced React state management alongside Ethers.js provider/signer abstractions.',
    github: null,
    availabilityLabel: 'Private Repository',
    featured: false,
    accent: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'nft-token-creation',
    title: 'NFT & ERC Token Creation',
    category: 'Blockchain',
    tags: ['Blockchain', 'Smart Contracts'],
    summary:
      'Smart contracts for minting NFTs and deploying custom ERC tokens on Ethereum test networks using Hardhat and MetaMask.',
    problem:
      'Understanding token standards requires hands-on implementation of minting logic, metadata handling, and testnet deployment.',
    solution:
      'Authored, compiled, and deployed ERC token and NFT minting contracts with Solidity, Hardhat scripts, and MetaMask verification.',
    technologies: ['Solidity', 'Ethereum', 'Hardhat', 'MetaMask'],
    features: [
      'Custom NFT minting contract workflow',
      'Fungible ERC token creation & supply setup',
      'Hardhat compilation and network deployment scripts',
      'MetaMask wallet interaction testing',
    ],
    learningOutcome:
      'Gained practical fluency in Ethereum token standards, gas awareness, and Hardhat deployment pipelines.',
    github: null,
    availabilityLabel: 'Source Code Available on Request',
    featured: false,
    accent: 'from-purple-500 to-indigo-600',
  },
  {
    id: 'crowdfunding-smart-contract',
    title: 'Crowdfunding Smart Contract',
    category: 'Blockchain',
    tags: ['Blockchain', 'Smart Contracts'],
    summary:
      'A decentralized crowdfunding smart contract enabling campaign creation, transparent fund contributions, admin controls, and automated tests.',
    problem:
      'Centralized fundraising platforms rely purely on platform trust for fund custody and campaign state rules.',
    solution:
      'Implemented a Solidity crowdfunding contract with Hardhat and JavaScript unit tests to validate contributions, state rules, and admin controls.',
    technologies: ['Solidity', 'Hardhat', 'Ethereum', 'JavaScript'],
    features: [
      'On-chain campaign creation with funding targets',
      'Transparent fund contribution tracking',
      'Role-restricted admin control mechanisms',
      'Automated JavaScript smart contract test suite',
    ],
    learningOutcome:
      'Learned test-driven smart contract verification with Hardhat and defensive Solidity access patterns.',
    github: null,
    availabilityLabel: 'Academic Project',
    featured: false,
    accent: 'from-rose-500 to-pink-600',
  },
];
