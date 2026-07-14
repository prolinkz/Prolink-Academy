export interface Course {
  id: string;
  title: string;
  category: string;
  mentor: string;
  price: string;
  duration: string;
  rating: number;
  students: number;
  level: string;
  image: string;
  description: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  course: string;
  comment: string;
  rating: number;
  avatar: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  avatar: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export const CATEGORIES = [
  "All",
  "Programming",
  "Web Development",
  "WordPress",
  "Graphic Design",
  "Digital Marketing",
  "Artificial Intelligence",
  "Freelancing",
  "Office Automation"
];

export const COURSES: Course[] = [
  {
    id: "cs-1",
    title: "Full Stack JavaScript Developer",
    category: "Web Development",
    mentor: "Engr. Farhan Qureshi",
    price: "$199",
    duration: "16 Weeks",
    rating: 4.9,
    students: 1240,
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=600&auto=format&fit=crop&q=80",
    description: "Master React, Node.js, Express, and MongoDB. Build production-ready websites and deploy to cloud environments.",
    highlights: ["React 19 & NextJS", "Node/Express backend", "Rest APIs & WebSockets", "Durable Database deployment"]
  },
  {
    id: "ai-1",
    title: "Applied AI & Prompt Engineering Masterclass",
    category: "Artificial Intelligence",
    mentor: "Dr. Kamran Ahmed",
    price: "$249",
    duration: "12 Weeks",
    rating: 5.0,
    students: 850,
    level: "All Levels",
    image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=600&auto=format&fit=crop&q=80",
    description: "Harness LLMs, build custom AI agents, fine-tune models, and integrate Gemini API into real-world applications.",
    highlights: ["Gemini 3.5 SDK integration", "AI Agent workflows", "Vector Databases", "Prompt structures"]
  },
  {
    id: "pg-1",
    title: "Python Programming & Data Structures",
    category: "Programming",
    mentor: "Miss Amara Khan",
    price: "$149",
    duration: "10 Weeks",
    rating: 4.8,
    students: 1450,
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80",
    description: "Learn fundamental logic, algorithms, object-oriented concepts, and step into AI and analytics with Python.",
    highlights: ["Core OOP logic", "Data structure algorithms", "Pandas & Numpy intro", "Automation scripts"]
  },
  {
    id: "gd-1",
    title: "UI/UX & Modern Graphic Design",
    category: "Graphic Design",
    mentor: "Sarmad Ali",
    price: "$129",
    duration: "8 Weeks",
    rating: 4.7,
    students: 980,
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1561070791-26c113006238?w=600&auto=format&fit=crop&q=80",
    description: "Design pixel-perfect interfaces. Master Figma, Adobe Illustrator, and visual branding theories for career success.",
    highlights: ["Wireframing & Prototyping", "Design systems", "Vector Illustration", "Logo & branding layout"]
  },
  {
    id: "dm-1",
    title: "Digital Marketing & SEO Mastery",
    category: "Digital Marketing",
    mentor: "Miss Zainab Malik",
    price: "$119",
    duration: "8 Weeks",
    rating: 4.8,
    students: 1100,
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80",
    description: "Increase traffic and brand awareness. Master Google Ads, Meta Ads, Search Engine Optimization, and Google Analytics.",
    highlights: ["SEO ranking factors", "Paid campaign budgeting", "Copywriting for conversion", "Audience retargeting"]
  },
  {
    id: "wp-1",
    title: "WordPress Web Design & Freelancing",
    category: "WordPress",
    mentor: "Asad Mahmood",
    price: "$99",
    duration: "6 Weeks",
    rating: 4.8,
    students: 720,
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80",
    description: "Build premium websites with Elementor, WooCommerce, and secure custom layouts without writing complex code.",
    highlights: ["WooCommerce e-commerce", "Hosting & Domain setup", "Theme customization", "Speed optimization"]
  },
  {
    id: "fr-1",
    title: "Fiverr & Upwork Freelancing Success",
    category: "Freelancing",
    mentor: "Engr. Farhan Qureshi",
    price: "$89",
    duration: "4 Weeks",
    rating: 4.9,
    students: 1560,
    level: "Advanced",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80",
    description: "Learn to write winning proposals, communicate with clients professionally, build high-ranking gigs, and make a sustainable living.",
    highlights: ["Proposal copywriting", "Gig search SEO", "Client communication", "Contracts & invoicing"]
  },
  {
    id: "oa-1",
    title: "Advanced Office Automation & Admin Skills",
    category: "Office Automation",
    mentor: "Miss Sadia Munir",
    price: "$79",
    duration: "6 Weeks",
    rating: 4.6,
    students: 650,
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&auto=format&fit=crop&q=80",
    description: "Master Microsoft Office 365, advanced Excel formulas, presentation designs, and general administrative workflow tools.",
    highlights: ["Excel pivots & macros", "Word templates", "PowerPoint slide design", "Email etiquette tools"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Muhammad Bilal",
    role: "Full Stack Engineer",
    course: "Full Stack JavaScript Developer",
    comment: "Prolink Academy changed my life. I was a self-taught beginner, and the hands-on labs and mentor support from Sir Farhan helped me land my first software house role in Lahore!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "t2",
    name: "Ayesha Siddiqui",
    role: "Digital Marketer",
    course: "Digital Marketing & SEO Mastery",
    comment: "The digital marketing course is incredibly practical. We worked with real budgets on Facebook and Google Ads. Highly recommended for business owners and students looking to upgrade their skills.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "t3",
    name: "Hamza Abbasi",
    role: "Freelance Designer",
    course: "UI/UX & Modern Graphic Design",
    comment: "Unmatched teaching quality. Learning visual hierarchy and design systems in Figma gave me immediate confidence on Upwork. Now I'm consistently earning over $1,500/month!",
    rating: 4,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "m1",
    name: "Engr. Farhan Qureshi",
    role: "Founder & Lead Technical Mentor",
    specialty: "Full-Stack Software Architecture & Freelancing",
    experience: "12+ Years Industry Experience",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80"
  },
  {
    id: "m2",
    name: "Dr. Kamran Ahmed",
    role: "Head of Artificial Intelligence",
    specialty: "AI, Machine Learning & Deep Prompting",
    experience: "8+ Years in R&D and LLM Engineering",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80"
  },
  {
    id: "m3",
    name: "Miss Zainab Malik",
    role: "Senior Digital Growth Strategist",
    specialty: "Inbound Marketing, SEO & Ads Campaigns",
    experience: "6+ Years as Agency Consultant",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80"
  },
  {
    id: "m4",
    name: "Miss Amara Khan",
    role: "Lead Programming Instructor",
    specialty: "Python, Data Structures & Automation",
    experience: "5+ Years Academic & Industry Dev",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80"
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: "2018",
    title: "Academy Foundation",
    description: "Prolink Academy started with a mission to bridge the gap between academic education and industry requirements in computer science."
  },
  {
    year: "2020",
    title: "Digital Expansion",
    description: "Launched modern graphics and WordPress freelancing tracks, empowering students to work globally from Pakistan."
  },
  {
    year: "2022",
    title: "State-of-the-Art Labs",
    description: "Upgraded our physical campuses with high-speed development labs and smart projection learning setups."
  },
  {
    year: "2024",
    title: "Next-Gen AI Core",
    description: "Introduced cutting-edge artificial intelligence, data engineering, and real-time AI assistance modules into our standard curriculums."
  },
  {
    year: "2026",
    title: "Smart Educational Hub",
    description: "Reaching over 15,000+ certified graduates with robust global employment statistics and career mentorship tracks."
  }
];
