// Single source of truth for all portfolio content.
// Every claim here is verified against the resume, the GitHub repositories,
// or details provided directly by Aditya. Do not add unverified metrics.

export const profile = {
  name: 'Aditya Yerokar',
  initials: 'AY.',
  role: 'Software Engineer',
  location: 'India',
  email: 'yerokaraditya@gmail.com',
  resume: '/Aditya_Yerokar_FloQast_Resume.pdf',
  resumeFileName: 'Aditya_Yerokar_Resume.pdf',
  links: {
    github: 'https://github.com/Aadi-0712',
    linkedin: 'https://www.linkedin.com/in/adityayerokar/',
  },
  photo: {
    // Cropped from /assets/profile.jpg (above the camera watermark), 4:5.
    webp: '/assets/profile-portrait-900.webp',
    webpSmall: '/assets/profile-portrait-540.webp',
    jpg: '/assets/profile-portrait-900.jpg',
    alt: 'Aditya Yerokar in a navy blazer, smiling, leaning on a balcony railing.',
  },
  coreStack: ['Java', 'Kotlin', 'React', 'Node.js', 'Python', 'Firebase'],
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const education = [
  {
    degree: 'B.Tech — Computer Science and Business Systems',
    institution: "KIT's College of Engineering, Kolhapur",
    note: 'Affiliated with Shivaji University',
    period: '2023 — 2026',
    score: 'CGPA 8.3 / 10',
  },
  {
    degree: 'Diploma — Computer Engineering',
    institution: 'Government Polytechnic, Amravati',
    period: '2020 — 2023',
    score: '84.68%',
  },
];

export const projects = [
  {
    id: 'ai-document-assistant',
    number: '01',
    name: 'AI Document Assistant — Production RAG System',
    summary:
      'A document question-answering system that grounds answers in source documents using hybrid retrieval and reranking.',
    contribution:
      'Designed a hybrid retrieval pipeline — FAISS and BM25 candidates fused and reranked by a cross-encoder — served through FastAPI to a React interface.',
    category: 'AI Engineering / Retrieval-Augmented Generation',
    year: '2026',
    problem:
      'Answers from documents are only as good as the passages retrieved to support them.',
    description:
      'A production-oriented document question-answering system that combines semantic retrieval, keyword search, hybrid ranking and cross-encoder reranking to ground answers in the source documents.',
    stack: ['Python', 'LangChain', 'FAISS', 'BM25', 'Cross-Encoder', 'FastAPI', 'React'],
    highlights: [
      'Hybrid retrieval architecture',
      'FAISS dense vector search',
      'BM25 keyword retrieval',
      'Cross-encoder reranking',
      'Document processing pipeline',
      'FastAPI backend · React interface',
    ],
    visual: 'retrieval',
    featured: true,
    links: {},
    caseStudy: {
      problem:
        'Dense embeddings capture meaning but can miss exact terms such as names, codes and identifiers. Keyword search catches those terms but misses paraphrases. Relying on either one alone leaves gaps in what gets retrieved, and those gaps become weak answers.',
      approach:
        'Documents are processed into chunks and indexed twice: as vectors in FAISS and as tokens for BM25. A query runs against both retrievers, the candidate lists are merged into a hybrid ranking, and a cross-encoder rescores the merged candidates before they are passed on to answer generation.',
      architecture: [
        ['Ingest', 'Document processing and chunking'],
        ['Index', 'FAISS vector index + BM25 keyword index'],
        ['Retrieve', 'Parallel dense and sparse retrieval'],
        ['Fuse', 'Hybrid ranking of both candidate sets'],
        ['Rerank', 'Cross-encoder scores query–passage pairs'],
        ['Serve', 'FastAPI endpoints consumed by a React UI'],
      ],
      decisions: [
        'Two complementary retrievers instead of one, so lexical and semantic matches are both represented in the candidate set.',
        'Cross-encoder reranking applied after fusion: it reads the query and passage together, which is more precise but more expensive, so it runs only on the shortlisted candidates.',
        'LangChain to orchestrate the retrieval and generation steps; FastAPI to expose the pipeline as an API separate from the React front end.',
      ],
    },
  },
  {
    id: 'lbo',
    number: '02',
    name: 'LocalLink — Local Business Online',
    summary:
      'An Android marketplace that connects customers with admin-verified local service providers.',
    contribution:
      'Built a three-role app (customer, provider, admin) with provider verification and real-time booking updates via Firestore listeners, structured in clean-architecture layers with Hilt.',
    category: 'Mobile Engineering / Full-Stack Application',
    year: '2026',
    problem:
      'Finding a trustworthy local plumber, electrician or tutor usually depends on word of mouth.',
    description:
      'A local service marketplace that connects customers with admin-verified service providers through a mobile-first Android application.',
    stack: ['Kotlin', 'Jetpack Compose', 'Hilt', 'Firebase Auth', 'Firestore', 'Cloud Storage', 'FCM'],
    highlights: [
      'Customer, provider and admin roles',
      'Provider verification and approval',
      'Booking lifecycle management',
      'Real-time Firestore listeners',
      'Ratings, reviews and search',
      'Push notifications via FCM',
    ],
    visual: 'lbo',
    links: {
      github: 'https://github.com/Aadi-0712/LBO',
    },
    caseStudy: {
      problem:
        'Local service discovery is fragmented and trust is hard to establish. Customers need a way to find providers who have actually been checked, and providers need a simple way to receive and manage work.',
      approach:
        'A single Android app serves three roles. Providers set up a profile and upload documents; an admin reviews and approves them before they appear to customers. Customers search by category, book a provider, and leave a rating and review after the job.',
      architecture: [
        ['Presentation', 'Jetpack Compose screens + ViewModels per role'],
        ['Domain', 'Repository interfaces (auth, bookings, providers, reviews…)'],
        ['Data', 'Firebase-backed repository implementations'],
        ['DI', 'Hilt modules wiring repositories into ViewModels'],
        ['Backend', 'Firebase Auth, Firestore, Cloud Storage, Cloud Messaging'],
      ],
      decisions: [
        'Separated domain interfaces from Firebase implementations so screens depend on abstractions, wired together with Hilt.',
        'Booking and provider lists observe Firestore with snapshot listeners wrapped in Kotlin callbackFlow, so status changes appear without manual refresh.',
        'Approval is modelled as state on the provider record; only approved providers are queried for customers, while admins see the pending queue.',
        'Email/password and Google sign-in through Firebase Auth, with a role stored on the user document to route each user to the right experience.',
      ],
      features: [
        'Customer home, category browsing, search and provider detail',
        'Booking requests with status updates for customers and providers',
        'Provider profile setup with document upload to Cloud Storage',
        'Admin dashboard: provider approvals, categories, all bookings, community posts',
        'Ratings and reviews; top-rated providers',
        'Community feed and FCM push notifications',
      ],
    },
  },
  {
    id: 'wegpains',
    number: '03',
    name: 'weGPAins — Academic Mobile App',
    summary:
      'A Flutter app giving 500+ students and faculty at Government Polytechnic, Amravati one place for academic resources and campus services.',
    contribution:
      'Built OTP login, semester-wise resources, ClassHub and QR campus navigation on Firebase; awarded a consolation prize at a regional-level project competition.',
    category: 'Mobile Application Development',
    year: '2023',
    problem:
      'Course material, tools and campus information at Government Polytechnic, Amravati were scattered across many places.',
    description:
      'A cross-platform academic app that gives students and faculty one place for resources, virtual tools, class collaboration and campus navigation. Built for a community of 500+ students and faculty.',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Firestore', 'Cloud Storage'],
    highlights: [
      'OTP-based authentication',
      'E-library and semester-wise resources',
      'ClassHub for assignments and notes',
      'QR-based campus navigation',
      'AI chatbot integration',
      'Consolation prize, regional project competition (Jun 2023)',
    ],
    visual: 'image',
    image: {
      src: '/assets/wegpains.jpg',
      alt: 'Four screens of the weGPAins app: onboarding, home dashboard with virtual learning tools, subject resources, and the About GPA page.',
      width: 1920,
      height: 1080,
    },
    links: {
      github: 'https://github.com/Aadi-0712/weGPAins-The-Educational-App',
      download: 'https://github.com/Aadi-0712/weGPAins-The-Educational-App/releases/download/v1.0.0/app-debug.apk',
    },
    caseStudy: {
      problem:
        'Students had to look in many separate places for curriculum PDFs, question papers, lab tools and official links, and new students had trouble finding their way around campus.',
      approach:
        'A Flutter app backed by Firebase, with role-based access for students and faculty. It brings semester-wise content for every branch, virtual tools, class collaboration and a QR-based location finder into one app.',
      features: [
        'Secure OTP login with role-based access for students and faculty',
        'Explore: curriculum, eBooks, question papers, practical formats per semester',
        'ClassHub: create or join classes, share assignments, notes and announcements',
        'Virtual tools, quick links to college portals, e-library and chatbot',
        'QR Location Navigator for departments and offices',
        'Dark mode and language switch',
      ],
    },
  },
  {
    id: 'volunteer-matching',
    number: '04',
    name: 'Volunteer Matching Application',
    summary:
      'A Flask platform that recommends the most relevant volunteers for each NGO activity.',
    contribution:
      'Implemented a TF-IDF and cosine-similarity recommender that surfaces the top five volunteer matches on the NGO dashboard for each activity.',
    category: 'Full-Stack Development / Machine Learning',
    year: '2025',
    problem:
      'NGOs struggle to find the right volunteers for specific activities among many sign-ups.',
    description:
      'A Flask platform where NGOs publish activities and volunteers build profiles. For each activity, a content-based recommender ranks volunteers and surfaces the five most relevant on the NGO dashboard.',
    stack: ['Python', 'Flask', 'SQLAlchemy', 'Pandas', 'Scikit-learn', 'Bootstrap'],
    highlights: [
      'NGO and volunteer roles',
      'Activity creation and editing',
      'TF-IDF + cosine-similarity matching',
      'Top-five recommendations per activity',
      'Filtering by skills, availability and experience',
    ],
    visual: 'matching',
    links: {
      github: 'https://github.com/Aadi-0712/Volunteer_Matching_Application',
    },
    caseStudy: {
      problem:
        'An NGO posting an activity needs to know which registered volunteers fit it, based on skills, availability and location, without reading every profile by hand.',
      approach:
        'Volunteer attributes (skills, availability, location) are combined into a text profile, as are the activity requirements. Both are vectorised with TF-IDF and compared with cosine similarity; the top five scores are returned for each activity.',
      architecture: [
        ['Web', 'Flask routes + Jinja templates styled with Bootstrap'],
        ['Auth', 'Flask-Login sessions with NGO and volunteer roles'],
        ['Data', 'SQLAlchemy models: users, volunteer profiles, NGO activities'],
        ['ML', 'Pandas + scikit-learn TfidfVectorizer and cosine similarity'],
      ],
    },
  },
  {
    id: 'internverse',
    number: '05',
    name: 'InternVerse — Internship Management System',
    summary:
      'A web app where admins publish internships and students apply and track their submissions.',
    contribution:
      'Built an Express and MongoDB REST API with student/admin roles and JWT-based login, plus React dashboards for each role.',
    category: 'Full-Stack Development',
    year: '2025',
    problem:
      'Tracking internship postings and student applications through spreadsheets and email is error-prone.',
    description:
      'An internship management system with separate student and admin dashboards: admins publish internships and review submissions; students apply and track their applications.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT'],
    highlights: [
      'Student and admin roles',
      'JWT-based login',
      'Internship publishing',
      'Application submission and status updates',
      'REST API with Express + Mongoose',
    ],
    visual: 'api',
    links: {
      github: 'https://github.com/Aadi-0712/Intership-Tracker',
    },
    caseStudy: {
      architecture: [
        ['Client', 'React with student and admin dashboards'],
        ['API', 'Express routes under /api/auth, /api/student, /api/admin'],
        ['Data', 'MongoDB via Mongoose: User, Internship, Submission'],
        ['Auth', 'Role stored per user; JWT issued on login'],
      ],
    },
  },
];

export const experience = [
  {
    company: 'weIntern Pvt. Ltd.',
    role: 'Android Development Intern',
    period: 'Jan 2025 — Jun 2025',
    points: [
      'Developed Android applications, including a real-time news app built on public news APIs.',
      'Worked on an internship management system and a full-stack e-commerce application.',
      'Integrated application features and debugged issues across projects.',
    ],
    tags: ['Android', 'Java', 'REST APIs', 'Full-Stack'],
  },
  {
    company: 'Compilers Technologies Pvt. Ltd.',
    role: 'Intern — Software and Web Development',
    period: 'Jul 2022 — Sep 2022',
    points: [
      'Built an Airline Management System for flights, bookings and passenger records.',
      'Implemented Java and JDBC integration with a MySQL database.',
      'Developed interfaces with HTML and CSS; configured Apache Tomcat for deployment.',
      'Debugged and deployed the application.',
    ],
    tags: ['Java', 'JDBC', 'MySQL', 'Apache Tomcat'],
  },
];

export const skills = [
  { group: 'Programming Languages', items: ['Java', 'C++', 'JavaScript', 'Python'] },
  { group: 'Frontend Development', items: ['React', 'HTML', 'CSS'] },
  { group: 'Backend Development', items: ['Node.js', 'Express.js', 'Flask', 'FastAPI', 'Spring Boot'], notes: { 'Spring Boot': 'learning' } },
  { group: 'Mobile Development', items: ['Kotlin', 'Android', 'Jetpack Compose', 'Flutter', 'Dart'] },
  { group: 'Databases', items: ['MongoDB', 'Firebase', 'Firestore', 'SQLite', 'MySQL'] },
  { group: 'AI / Machine Learning', items: ['LangChain', 'FAISS', 'BM25', 'RAG', 'Scikit-learn'] },
  { group: 'Developer Tools', items: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Android Studio'] },
];

export const certifications = [
  {
    issuer: 'Infosys Springboard',
    title: 'Programming Using Java',
    year: '2025',
  },
  {
    issuer: 'JPMorgan Chase & Co. · Forage',
    title: 'Software Engineering Virtual Experience',
    link: { href: 'https://github.com/Aadi-0712/forage-midas', label: 'Program repository' },
  },
];

export const recognition = [
  {
    title: 'Consolation Prize — Regional-Level Project Competition',
    detail: 'For weGPAins, an academic assistance platform.',
    year: '2023',
  },
  { title: 'LeetCode — 100 Days Badge', detail: '200+ problems solved.', year: '2025' },
  { title: 'HackerRank — 4★ in Java', detail: 'Problem-solving skills certification.', year: '' },
];
