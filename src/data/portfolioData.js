import phoenixCert from '../assets/certificates/phoenix-softech-ml.jpg';
import webwalkCert from '../assets/certificates/webwalk-java.jpg';

export const PROFILE = {
  name: 'Hariharan',
  role: 'Frontend Developer | UI/UX Enthusiast',
  tagline:
    'B.Tech Information Technology student at P.S.R. Engineering College (2023–2027) crafting clean, user-friendly web applications, responsive WordPress experiences, and intuitive interfaces.',
  email: 'hariharan.m02005@gmail.com',
  phone: '+91 9042757237',
  linkedin: 'https://www.linkedin.com/in/hariharan505/',
  github: 'https://github.com/Hariharan-dev404',
  leetcode: 'https://leetcode.com/u/har1hara11/',
  college: 'P.S.R. Engineering College',
  degree: 'B.Tech Information Technology',
  period: '2023 – 2027',
};

export const SKILL_GROUPS = [
  {
    category: 'Frontend',
    level: 'Core Focus',
    description: 'Building responsive, accessible, and interactive user interfaces.',
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React', 'Vite', 'Responsive Design'],
  },
  {
    category: 'UI/UX Design',
    level: 'Practical Experience',
    description: 'Designing clean layouts, wireframes, and user-centered flows.',
    items: ['Figma', 'Wireframing', 'Prototyping', 'Canva', 'Visual Hierarchy'],
  },
  {
    category: 'CMS & No-Code',
    level: 'Project Proven',
    description: 'Customizing and deploying production-ready business websites.',
    items: ['WordPress CMS', 'Elementor', 'Starter Templates', 'SureForms', 'FluentSMTP'],
  },
  {
    category: 'Database & Backend',
    level: 'Foundational',
    description: 'Structuring relational schemas and integrating RESTful APIs.',
    items: ['MySQL', 'SQL', 'Django', 'REST APIs', 'Spring Boot (Academic)'],
  },
  {
    category: 'Programming',
    level: 'Academic & Internship',
    description: 'Object-oriented programming and problem-solving fundamentals.',
    items: ['Java (Internship)', 'Python', 'Git & GitHub'],
  },
  {
    category: 'AI & Productivity',
    level: 'Applied',
    description: 'Leveraging modern AI tools for development and NLP workflows.',
    items: ['ChatGPT', 'Claude', 'Gemini', 'Prompt Engineering', 'Ollama / Llama 3'],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'book-rental',
    title: 'PageLoft — Book Rental & Bookstore System',
    category: 'Full-Stack Web Application',
    accent: '#dc2626',
    summary:
      'A full-stack online bookstore and book rental management platform built with Spring Boot 3, MySQL, and React (Vite). Supports book discovery, 7/14/30-day rentals with refundable security deposits, UPI Deep Link / QR payment initiation, and an admin verification dashboard.',
    tech: ['React 18', 'Vite 5', 'Spring Boot 3', 'Java 17+', 'MySQL 8', 'JWT Auth', 'UPI Deep Link'],
    github: 'https://github.com/Hariharan-dev404/bookrental_project.git',
    live: null,
    highlights: [
      'JWT authentication with username/email login, OTP password reset, and ADMIN/USER role-based access.',
      '10-genre catalog with title/author search, stock tracking, BUY and RENT (7/14/30 days) workflows.',
      'UPI Deep Link & dynamic QR code generation; payments stay PENDING until manually verified by admin.',
      'Admin dashboard for book CRUD, user management, payment verification, tracking IDs, and deposit refunds.',
    ],
    workflow: [
      { step: '01', title: 'Auth & RBAC', detail: 'JWT login, registration, and OTP password reset.' },
      { step: '02', title: 'Catalog & Search', detail: 'Filter across 10 genres with live stock status.' },
      { step: '03', title: 'Rent or Buy', detail: 'Choose 7, 14, or 30-day rental with security deposit.' },
      { step: '04', title: 'UPI Payment', detail: 'Generates upi://pay deep link & QR; admin verifies proof.' },
      { step: '05', title: 'Admin & Returns', detail: 'Track deliveries, confirm returns, and refund deposits.' },
    ],
    architecture: 'React 18 + Axios ↔ Spring Boot 3 REST API (Spring Security + JJWT) ↔ MySQL 8 (Spring Data JPA) + Spring Mail SMTP',
  },
  {
    id: 'mindmate',
    title: 'MindMate AI — Mental Wellness Companion',
    category: 'AI & Full-Stack Application',
    accent: '#b91c1c',
    summary:
      'An offline-first, privacy-focused AI mental wellness companion powered by Django, local Ollama (Llama 3), TextBlob sentiment analysis, Scikit-learn K-Means behavioral clustering, and Three.js 3D humanoid avatars.',
    tech: ['Django 6', 'Python', 'Ollama (Llama 3)', 'Three.js', 'TextBlob', 'Scikit-learn', 'MySQL / SQLite'],
    github: 'https://github.com/Hariharan-dev404',
    live: null,
    highlights: [
      'Real-time NDJSON streaming from local Ollama LLM with dynamic persona injection and vector memory.',
      'Dual-tier TextBlob sentiment scoring & crisis keyword detection with localized emergency helplines.',
      'Unsupervised K-Means clustering (k=3) across 8 interaction metrics to surface non-diagnostic wellness trends.',
      '20 rigged Three.js GLB humanoid avatars with procedural skeletal animation and SVG fallback.',
    ],
    workflow: [
      { step: '01', title: '3D Companion', detail: 'Select from 20 rigged GLB avatars & persona modes.' },
      { step: '02', title: 'Local LLM Stream', detail: 'NDJSON token streaming via local Ollama on port 11434.' },
      { step: '03', title: 'Sentiment & Safety', detail: 'TextBlob polarity + 4-day negative streak crisis protocol.' },
      { step: '04', title: 'K-Means Insights', detail: '8-feature behavioral clustering for tailored exercises.' },
    ],
    architecture: 'Vanilla JS + Three.js WebGL ↔ Django 6 StreamingHttpResponse ↔ Local Ollama (11434) + TextBlob + Scikit-learn',
  },
  {
    id: 'ember-spice',
    title: 'Ember Spice — Restaurant Website',
    category: 'WordPress Website Design & Development',
    accent: '#991b1b',
    summary:
      'A responsive restaurant website designed and built with WordPress, Elementor, and Starter Templates, featuring online table bookings, manual approval, table allocation, and automated email notifications.',
    tech: ['WordPress CMS', 'Elementor', 'Starter Templates', 'SureForms', 'FluentSMTP', 'HTML & CSS'],
    github: null,
    live: 'https://emberspice.page.gd/',
    staticLive: 'https://emberspice.vercel.app/',
    highlights: [
      'Designed responsive Homepage, About Us, and Reservations pages using Elementor and custom CSS.',
      'Implemented online table booking workflow with manual admin approval, table allocation, and cancellations.',
      'Integrated FluentSMTP for automated booking status email notifications.',
      'Deployed both live WordPress site and an alternative static export on Vercel.',
    ],
    workflow: [
      { step: '01', title: 'Structure & Theme', detail: 'Planned navigation and Starter Templates foundation.' },
      { step: '02', title: 'Elementor Pages', detail: 'Built Homepage, About Us, and Reservations layouts.' },
      { step: '03', title: 'Booking & SMTP', detail: 'Configured SureForms + FluentSMTP email alerts.' },
      { step: '04', title: 'Dual Deployment', detail: 'Published live WordPress site + Vercel static mirror.' },
    ],
    architecture: 'WordPress CMS + Elementor + SureForms + FluentSMTP → Live Host & Vercel Static Export',
  },
];

export const OTHER_PROJECTS = [
  {
    title: 'Leave Management System',
    category: 'Web Application',
    description:
      'Academic web application for managing student/employee leave requests, approval workflows, and leave balance tracking.',
    tech: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
  },
  {
    title: 'Subject Progress Tracker',
    category: 'Productivity Tool',
    description:
      'Clean academic tracker to monitor syllabus completion, unit-wise progress, and exam preparation milestones.',
    tech: ['React', 'JavaScript', 'CSS'],
  },
];

export const CERTIFICATES = [
  {
    title: 'Internship Training: Java Programming',
    issuer: 'WebWalk Infosys, Madurai',
    date: '28 May 2025 – 13 Jun 2025',
    skills: ['Java Programming', 'OOP'],
    image: webwalkCert,
  },
  {
    title: 'Internship Training: Machine Learning using Python',
    issuer: 'Phoenix Softech',
    date: '21 Dec 2024',
    credentialId: 'No. PS/Internship/Machine Learning/ 413/2024',
    skills: ['Python', 'Machine Learning'],
    image: phoenixCert,
  },
  {
    title: 'WordPress Essential Training',
    issuer: 'LinkedIn Learning',
    date: 'Nov 13, 2026',
    credentialId: 'af3074685b48904d042923664deb547da1d99626b8f26bee7c0fdffe01c543d4',
    skills: ['WordPress', 'WordPress Development', 'Back-End Web Development'],
  },
  {
    title: 'Introduction to Web Design and Development',
    issuer: 'LinkedIn Learning',
    date: 'Jul 02, 2026',
    credentialId: 'fa4d95b98aef7ee4e2b3b8ce7998875c0076fb28f378049a840ac8a65c2e337a',
    skills: ['Web Development', 'Web Design', 'HTML'],
  },
  {
    title: 'Figma for UX Design',
    issuer: 'LinkedIn Learning',
    date: 'Jun 10, 2026',
    credentialId: '35287d07d322f50bd4e8cccf5da49d5e2b615d5b22c87740a25950992d6b67d8',
    skills: ['Figma (Software)', 'User Experience Design (UED)'],
  },
  {
    title: 'Generative AI for Sales with Microsoft 365 Copilot',
    issuer: 'LinkedIn Learning & Microsoft',
    date: 'Jun 03, 2026',
    credentialId: 'cf24d37aab2b7d0a4668834aa0e0b8470a3001788e9a4fb5a5e2fcb343488735',
    skills: ['Microsoft 365', 'AI for Business', 'Microsoft Copilot'],
  },
  {
    title: 'MySQL Essential Training',
    issuer: 'LinkedIn Learning',
    date: 'May 21, 2026',
    credentialId: 'dff44605bbad20edc7eaa9d6d905c08270017a6295294f0339b8f2ae81622466',
    skills: ['MySQL'],
  },
];
