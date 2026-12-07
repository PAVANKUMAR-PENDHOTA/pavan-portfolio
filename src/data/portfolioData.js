import heroPhoto from '../assets/images/photo.jpg';
import portraitPhoto from '../assets/images/pass_photo.jpg';
import doctoriteImg from '../assets/images/01.png';
import runfitImg from '../assets/images/02.jpg';
import twistImg from '../assets/images/03.jpg';

export const PROFILE = {
  monogram: 'PP',
  name: 'Pavankumar Pendhota',
  firstName: 'Pavankumar',
  roleTitle: 'UI/UX & Full-Stack Developer',
  experienceYears: '4+',
  location: 'Hyderabad, TG, IND',
  email: 'pendhotapavankumar@gmail.com',
  phone: '+91 7673970306',
  github: 'https://github.com/PAVANKUMAR-PENDHOTA',
  linkedin: 'https://www.linkedin.com/in/pavankumar-pendhota-58b47123b/',
  heroImage: heroPhoto,
  portraitImage: portraitPhoto,
  tagline:
    'From concept to production—I build whatever the project demands.',
  subHeadline:
    'I create high-performance, accessible, and visually stunning digital experiences across the JavaScript stack, design systems, and secure web architecture.',
  aboutSummary:
    "I'm a passionate Full Stack Developer with 4+ years of experience building web applications using the JavaScript stack (React, Node.js, Express, MongoDB). I focus on clean code, intuitive UI/UX, and creative problem-solving to deliver high-quality solutions.",
  aboutManifesto:
    'Whether architecting resilient APIs, refining micro-interactions in React & Next.js, prototyping systems in Figma, or hardening web apps against vulnerabilities—every layer is built with intention.',
};

export const ROLE_TICKER_ITEMS = [
  'Web Apps',
  'Brand Systems',
  'Interactive UI',
  'AI Products',
  'Full-Stack Builds',
];

export const PROJECT_FILTERS = [
  'All',
  'Web & Apps',
  'UI/UX Design',
  'Brand & Motion',
  'Custom Builds',
];

export const PROJECTS_DATA = [
  {
    id: 'doctorite',
    title: 'Doctorite',
    subtitle: 'Mental Wellness & Behavioral Care Platform',
    categories: ['Web & Apps', 'UI/UX Design'],
    primaryType: 'Web & Apps',
    year: '2024',
    featured: true,
    image: doctoriteImg,
    visit: 'https://www.doctorite.ai/',
    stack: ['React', 'TypeScript', 'Material-UI', 'Behavioral UX'],
    summary:
      'Doctorite is a mental wellness platform that provides comprehensive care solutions for behavioral health needs.',
    challenge:
      'Behavioral healthcare interfaces often overwhelm patients and clinicians with dense clinical forms and fragmented appointment flows. The goal was to craft a calm, accessible, trust-first experience that handles complex care workflows smoothly on every device.',
    built:
      'Engineered modular React and TypeScript views backed by accessible Material-UI primitives, streamlined onboarding and care-navigation flows, and responsive layouts optimized for both patient sessions and practitioner dashboards.',
    previewHighlights: [
      'Patient-first intake & care routing flows',
      'WCAG-minded contrast & keyboard navigation',
      'Modular component system across web & mobile',
    ],
    accentGradient: 'from-indigo-500/20 via-violet-500/10 to-transparent',
  },
  {
    id: 'twist-bioscience',
    title: 'Twist Bioscience',
    subtitle: 'Enterprise Synthetic DNA Platform',
    categories: ['Web & Apps', 'Custom Builds'],
    primaryType: 'Custom Builds',
    year: '2023',
    featured: false,
    image: twistImg,
    visit: 'https://www.twistbioscience.com/',
    stack: ['React', 'Next.js', 'Redux', 'Web Security'],
    summary:
      'Contributed to the development of a secure web application for manufacturing synthetic DNA and DNA products.',
    challenge:
      'Biotech order pipelines demand strict data integrity, role-aware security boundaries, and zero-friction performance across multi-step custom sequence configuration flows.',
    built:
      'Contributed to production React, Next.js, and Redux interfaces with hardened client-side state management, secure API consumption, and responsive UI modules built for high-precision scientific workflows.',
    previewHighlights: [
      'Secure enterprise order & manufacturing workflows',
      'Predictable Redux state & Next.js SSR performance',
      'Cross-functional delivery with strict QA standards',
    ],
    accentGradient: 'from-violet-600/20 via-indigo-500/10 to-transparent',
  },
  {
    id: 'runfit-pro',
    title: 'Runfit.pro',
    subtitle: 'Corporate Wellness & Marathon Platform',
    categories: ['Web & Apps', 'Brand & Motion'],
    primaryType: 'Brand & Motion',
    year: '2023',
    featured: false,
    image: runfitImg,
    visit: 'https://www.fitniti.com/',
    stack: ['React', 'Node.js', 'REST APIs', 'Kinetic UI'],
    summary:
      'RunFit.pro conducts corporate wellness programs, community challenges, and large-scale marathon events.',
    challenge:
      'Event and fitness platforms need high-energy visual storytelling paired with dependable registration, challenge tracking, and mobile responsiveness for runners on the move.',
    built:
      'Designed and built responsive event landing pages, interactive challenge cards, and API-driven participant flows with smooth scroll choreography and mobile-first ergonomics.',
    previewHighlights: [
      'Corporate wellness & community challenge hubs',
      'High-conversion marathon event registration flows',
      'Mobile-first visual rhythm and crisp motion cues',
    ],
    accentGradient: 'from-amber-700/25 via-rose-800/10 to-transparent',
  },
  {
    id: 'obsidian-ui-system',
    title: 'Obsidian Design & Motion Kit',
    subtitle: 'Figma-to-React Brand & Kinetic System',
    categories: ['UI/UX Design', 'Brand & Motion'],
    primaryType: 'UI/UX Design',
    year: '2024',
    featured: false,
    image: null,
    visit: 'https://github.com/PAVANKUMAR-PENDHOTA',
    stack: ['Figma', 'Adobe XD', 'Framer Motion', 'Premiere Pro'],
    summary:
      'A multi-surface visual language bridging Figma token architecture, Photoshop/Premiere motion assets, and 60fps React components.',
    challenge:
      'Bridging static brand mockups and production code often breaks motion timing, spacing rhythm, and dark-surface contrast when handed off between tools.',
    built:
      'Created an end-to-end token and motion specification linking Figma & Adobe XD prototypes directly to reusable React + Tailwind + Framer Motion primitives calibrated around cubic-bezier(0.16, 1, 0.3, 1).',
    previewHighlights: [
      'Unified typography, glass border & color-grade tokens',
      'GPU-only transform/opacity motion choreography',
      'Editorial & Bento layout primitives ready for production',
    ],
    accentGradient: 'from-indigo-500/25 via-amber-700/15 to-transparent',
    mockupType: 'design-system',
  },
  {
    id: 'mern-security-workbench',
    title: 'Sentinel MERN & Security Stack',
    subtitle: 'Full-Stack API & Web Security Hardening',
    categories: ['Custom Builds', 'Web & Apps'],
    primaryType: 'Custom Builds',
    year: '2024',
    featured: true,
    image: null,
    visit: 'https://github.com/PAVANKUMAR-PENDHOTA',
    stack: ['Node.js', 'Express', 'MongoDB', 'Penetration Testing'],
    summary:
      'Custom full-stack JavaScript architecture engineered with offensive security testing, RESTful API hardening, and Linux deployment discipline.',
    challenge:
      'Fast-moving MERN applications frequently ship with overlooked auth edge cases, permissive CORS, or unvalidated payloads that surface only under penetration testing.',
    built:
      'Architected clean Express + MongoDB REST services paired with React dashboards, applying Kali Linux / OWASP-style penetration testing practices to harden endpoints, headers, and session flows.',
    previewHighlights: [
      'MERN full-stack architecture from schema to UI',
      'Security-audited RESTful APIs & input sanitization',
      'Ubuntu / Linux-ready deployment & Git workflows',
    ],
    accentGradient: 'from-purple-700/20 via-indigo-600/15 to-transparent',
    mockupType: 'security-stack',
  },
];

export const CAPABILITIES_MATRIX = [
  {
    id: 'strategy',
    number: '01',
    title: 'Strategy & Architecture',
    subtitle: 'System foundations & security-first thinking',
    accent: 'indigo',
    summary:
      'Scoping technical architecture, RESTful data contracts, and defensive security postures before writing a single line of UI.',
    deliverables: [
      'Full-Stack JavaScript System Design',
      'RESTful API & Data Modeling',
      'Web Security & Penetration Testing',
      'Ethical Hacking & OWASP Hardening',
      'Kali Linux & Ubuntu Environments',
    ],
    tools: ['System Design', 'RESTful APIs', 'Web Security', 'Penetration Testing', 'Git'],
  },
  {
    id: 'design',
    number: '02',
    title: 'Visual & UI Design',
    subtitle: 'Crafted interfaces & design systems',
    accent: 'violet',
    summary:
      'Translating product ambiguity into high-contrast, accessible, editorial interfaces with consistent spacing and visual hierarchy.',
    deliverables: [
      'End-to-End UI/UX Product Flows',
      'Interactive Wireframes & Prototypes',
      'Component & Token Design Systems',
      'Responsive Mobile-First Layouts',
      'Visual Asset Creation & Retouching',
    ],
    tools: ['Figma', 'Adobe XD', 'UI/UX Design', 'Adobe Photoshop', 'Accessibility'],
  },
  {
    id: 'engineering',
    number: '03',
    title: 'Full-Stack Engineering',
    subtitle: 'Polyglot backends, databases & modern UIs',
    accent: 'amber',
    summary:
      'Shipping scalable applications across React.js, Next.js, TypeScript, and multi-language backends in Node.js, C, C++, Java, and Python.',
    deliverables: [
      'React.js, Next.js & TypeScript Frontends',
      'C, C++, Java & Python Full-Stack Development',
      'Node.js, Express & RESTful API Architecture',
      'MySQL, PostgreSQL & MongoDB Databases',
      'Data Structures, Algorithms (DSA) & Redux',
    ],
    tools: [
      'React.js',
      'Next.js',
      'C',
      'C++',
      'Java',
      'Python',
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Node.js',
      'Express',
      'TypeScript',
    ],
  },
  {
    id: 'motion',
    number: '04',
    title: 'Motion & Polish',
    subtitle: '60fps choreography & narrative pacing',
    accent: 'rose',
    summary:
      'Adding weighted kinetic typography, GPU-accelerated transitions, and editorial video/motion polish that make products feel alive.',
    deliverables: [
      'Scroll-Linked Narrative Choreography',
      'GPU-Accelerated Framer Motion Systems',
      'Weighted Cubic-Bezier Micro-Interactions',
      'Inertial Scroll & Gesture Polish',
      'Editorial Video & Motion Editing',
    ],
    tools: ['Framer Motion', 'Premiere Pro', 'HTML5 / CSS3', 'Lenis', '60fps GPU'],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    type: 'work',
    badge: 'Current',
    role: 'Fullstack Developer & Trainer',
    company: 'TechSign Solutions Pvt. Ltd.',
    duration: '2026 July — Present',
    description:
      'Developed end-to-end web applications as a Full Stack Developer while mentoring students in the MERN stack, JavaScript, as well as C, C++, Java, Python, and Data Structures & Algorithms (DSA).',
  },
  {
    type: 'work',
    badge: 'Freelance',
    role: 'Senior Full Stack Engineer',
    company: 'Freelancer',
    duration: '2024 Feb — 2026 June',
    description:
      'Led full-stack and frontend engineering efforts building scalable React, Next.js, and Node.js applications with intuitive UI/UX design, performance, and accessibility.',
  },
  {
    type: 'work',
    badge: 'Full-Time',
    role: 'Frontend Developer',
    company: 'Sparity Soft Technologies Pvt. Ltd.',
    duration: '2022 Feb — 2024 Jan',
    description:
      'Developed and maintained client websites using React, Redux, Next.js, and Material-UI, gaining hands-on experience with real-world enterprise projects and collaborative delivery.',
  },
  {
    type: 'learning',
    badge: 'Training',
    role: 'Full Stack Developer — Internship & MERN Stack Course',
    company: 'STPI & VisualPath Code Academy',
    duration: '2021 — 2022',
    description:
      'Started with a Full Stack Developer internship at STPI Kakatiya IT Park working with PHP, then completed an intensive MERN Stack course at VisualPath Code Academy to master modern JavaScript engineering.',
  },
  {
    type: 'education',
    badge: 'Degree',
    role: 'M.Sc. in Computer Science',
    company: 'Kakatiya University',
    duration: '2018 — 2020',
    description:
      'Graduated with honors, specializing in software engineering and web development.',
  },
];

export const TESTIMONIALS_DATA = [
  {
    name: 'Mahesh D',
    role: 'Developer',
    text: 'This is an amazing product!',
  },
  {
    name: 'Shiva T',
    role: 'Designer',
    text: 'Loved the clean UI and UX!',
  },
  {
    name: 'Sai Kumar P',
    role: 'Manager',
    text: 'Improved our workflow tremendously.',
  },
];
