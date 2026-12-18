export type ExperienceCategory = "leadership" | "internship" | "simulation";

export interface ExperienceItem {
  id: string;
  period: string;
  organization: string;
  role: string;
  category: ExperienceCategory;
  shortContext: string;
  focusAreas: string[];
  details: string[];
  pdfNote: string;
}

export interface CompanyShowcase {
  id: string;
  name: string;
  role: string;
  period: string;
  website?: string;
  websiteLabel?: string;
  tagline: string;
  description: string;
  pillars: string[];
  emblemType: "spark" | "zentavix";
}

export interface SkillCategory {
  id: string;
  label: string;
  shortLabel: string;
  accent: string;
  description: string;
  skills: string[];
}

export interface ProjectArea {
  id: string;
  index: string;
  title: string;
  domain: string;
  statusLabel: string;
  overview: string;
  problemStatement: string;
  technologies: string[];
  implementationNotes: string;
  githubUrl: string | null;
  liveUrl: string | null;
}

export interface CertificationItem {
  id: string;
  title: string;
  type: "Workshop" | "Certification";
  entryNote?: string;
  issuerPlaceholder: string;
  datePlaceholder: string;
  credentialPlaceholder: string;
  fileUrl: string | null;
}

export interface HighlightItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  tag: string;
}

export const PROFILE = {
  name: "Shalini B",
  monogram: "SB",
  location: "Arakkonam, Tamil Nadu, India",
  positioning: [
    "Tech Entrepreneur",
    "AI & Data Science Educator",
    "Business Leader",
    "Technology Innovator",
  ],
  heroRoles: [
    "Tech Entrepreneur.",
    "AI & Data Science Educator.",
    "Business Leader.",
  ],
  heroHeadline: "Building Technology. Empowering People. Creating Impact.",
  heroSubtitle:
    "I am a technology entrepreneur and AI educator passionate about making technology accessible and building practical digital solutions that solve real-world problems.",
  mission: "Learn continuously. Build practically. Create meaningful impact.",
  philosophy:
    "Making technology accessible through practical education and building digital solutions that solve real problems.",
  portrait: {
    src: "/images/shalini-portrait.png",
    fallbackSrc: "/images/shalini-portrait-original.jpg",
    alt: "Shalini B — Tech Entrepreneur, AI & Data Science Educator, and Business Leader",
  },
  coreInterests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Python",
    "Data Science",
    "Software Development",
    "AI Education",
    "Entrepreneurship",
    "Business Growth",
    "Automation",
    "Digital Innovation",
  ],
  about: {
    headline: "Beyond Technology, Building Possibilities.",
    lead: "Technology matters most when people can understand it, apply it, and use it to move real work forward.",
    paragraphs: [
      "As the Founder & CEO of Tech Spark Academy and Co-Founder & COO of Zentavix Private Limited, I bridge two complementary worlds: practical technology education and technology-driven business execution.",
      "My work centers on Artificial Intelligence, Machine Learning, Python, Data Science, workflow automation, and software development — translating complex technical capabilities into clear learning pathways and useful digital solutions.",
      "I approach entrepreneurship as a lifelong learner and hands-on builder, focused on steady execution, purposeful innovation, and creating meaningful impact across communities and organizations.",
    ],
    pillars: [
      {
        title: "Tech Entrepreneur",
        detail: "Building ventures grounded in real-world utility and sustainable growth.",
      },
      {
        title: "AI & Data Science Educator",
        detail: "Making modern AI, Python, and analytics approachable through hands-on learning.",
      },
      {
        title: "Business Leader",
        detail: "Aligning operations, strategy, and digital innovation for clear execution.",
      },
      {
        title: "Lifelong Learner",
        detail: "Continuously exploring emerging AI workflows, tools, and practical systems.",
      },
    ],
  },
  contact: {
    headline: "Let's Build Something Meaningful.",
    subtext:
      "Have an idea, a collaboration opportunity or a technology challenge? Let's connect and explore what's possible.",
    // Update these centralized values directly from the profile PDF when ready.
    email: null as string | null,
    emailPlaceholder: "Add professional email in src/data/profile.ts",
    phone: null as string | null,
    phonePlaceholder: "Add professional phone in src/data/profile.ts",
    linkedinUrl: null as string | null,
    linkedinPlaceholder: "Add LinkedIn profile URL in src/data/profile.ts",
    websiteUrl: "https://www.techsparkacademy.in",
    websiteLabel: "www.techsparkacademy.in",
    locationLabel: "Arakkonam, Tamil Nadu, India",
  },
} as const;

export const NAV_ITEMS = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "journey", label: "JOURNEY" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "companies", label: "COMPANIES" },
  { id: "expertise", label: "EXPERTISE" },
  { id: "projects", label: "PROJECTS" },
  { id: "certifications", label: "CERTIFICATIONS" },
  { id: "contact", label: "CONTACT" },
] as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "zentavix",
    period: "2026 – Present",
    organization: "ZENTAVIX PRIVATE LIMITED",
    role: "Co-Founder & COO",
    category: "leadership",
    shortContext:
      "Operational leadership for a technology-driven business focused on software development, digital solutions, and business innovation.",
    focusAreas: [
      "Operations & Execution",
      "Business Development",
      "Digital Innovation",
      "Automation",
    ],
    details: [
      "Co-leading organizational operations, delivery planning, and business direction as Co-Founder & COO.",
      "Advancing technology-driven software development, automation workflows, and practical business solutions.",
    ],
    pdfNote:
      "Detailed responsibilities from the four-page profile PDF can be added inside src/data/profile.ts under the 'zentavix' entry.",
  },
  {
    id: "tech-spark-academy",
    period: "2025 – Present",
    organization: "TECH SPARK ACADEMY",
    role: "Founder & CEO",
    category: "leadership",
    shortContext:
      "Leading a practical technology education initiative dedicated to AI, Data Science, programming, and future-ready skills.",
    focusAreas: [
      "AI Education",
      "Data Science & Python",
      "Workshops",
      "Hands-on Projects",
    ],
    details: [
      "Founded and leading Tech Spark Academy to make Artificial Intelligence, Machine Learning, Python, and Data Science accessible through practical learning.",
      "Shaping hands-on project experiences, workshops, and skill development initiatives focused on real-world application.",
    ],
    pdfNote:
      "Detailed responsibilities and program milestones from the profile PDF can be added inside src/data/profile.ts under 'tech-spark-academy'.",
  },
  {
    id: "rubixe",
    period: "2025",
    organization: "RUBIXE – AI SOLUTIONS COMPANY",
    role: "Data Analyst Intern",
    category: "internship",
    shortContext:
      "Hands-on internship experience centered on data analysis within an AI solutions environment.",
    focusAreas: ["Data Analytics", "Data Processing", "Analytical Reporting"],
    details: [
      "Completed a Data Analyst Internship with Rubixe – AI Solutions Company in 2025.",
      "Applied structured analytical thinking and data processing fundamentals in a professional AI solutions setting.",
    ],
    pdfNote:
      "Exact internship deliverables and bullet points from the profile PDF can be inserted directly here in src/data/profile.ts.",
  },
  {
    id: "here-and-now-ai",
    period: "2025",
    organization: "HERE AND NOW AI",
    role: "AI Intern",
    category: "internship",
    shortContext:
      "Applied Artificial Intelligence internship exploring modern AI concepts and practical implementations.",
    focusAreas: ["Artificial Intelligence", "Applied AI", "LLM Workflows"],
    details: [
      "Completed an AI Internship with Here and Now AI in 2025.",
      "Built practical exposure to Artificial Intelligence workflows and solution exploration.",
    ],
    pdfNote:
      "Exact project tasks and responsibilities from the profile PDF can be added here in src/data/profile.ts.",
  },
  {
    id: "unified-mentor",
    period: "2025",
    organization: "UNIFIED MENTOR PRIVATE LIMITED",
    role: "Data Science Intern",
    category: "internship",
    shortContext:
      "Data Science internship building practical grounding in data-driven problem solving and modeling.",
    focusAreas: ["Data Science", "Python", "Data Analysis"],
    details: [
      "Completed a Data Science Internship with Unified Mentor Private Limited in 2025.",
      "Engaged with foundational Data Science workflows and analytical problem framing.",
    ],
    pdfNote:
      "Exact datasets, methodologies, and responsibilities from the profile PDF can be added here in src/data/profile.ts.",
  },
  {
    id: "forage",
    period: "2025",
    organization: "FORAGE",
    role: "Data Analytics Job Simulation",
    category: "simulation",
    shortContext:
      "Structured virtual job simulation strengthening applied data analytics thinking and business communication.",
    focusAreas: ["Data Analytics", "Business Insights", "Technical Reporting"],
    details: [
      "Completed a Data Analytics Job Simulation via Forage in 2025.",
      "Practiced translating analytical findings into clear, decision-oriented documentation.",
    ],
    pdfNote:
      "Specific simulation program details from the profile PDF can be added here in src/data/profile.ts.",
  },
  {
    id: "codtech",
    period: "2025",
    organization: "CODTECH IT SOLUTION",
    role: "Machine Learning Intern",
    category: "internship",
    shortContext:
      "Machine Learning internship focused on practical ML concepts, experimentation, and technical workflows.",
    focusAreas: ["Machine Learning", "Python", "Model Workflows"],
    details: [
      "Completed a Machine Learning Internship with CODTECH IT Solution in 2025.",
      "Strengthened hands-on familiarity with Machine Learning workflows and implementation discipline.",
    ],
    pdfNote:
      "Exact ML tasks and tools from the profile PDF can be added here in src/data/profile.ts.",
  },
];

export const COMPANIES: CompanyShowcase[] = [
  {
    id: "tech-spark-academy",
    name: "TECH SPARK ACADEMY",
    role: "Founder & CEO",
    period: "2025 – Present",
    website: "https://www.techsparkacademy.in",
    websiteLabel: "techsparkacademy.in",
    tagline: "Practical Technology Education",
    description:
      "A practical technology education initiative focused on AI, Data Science, programming, and future-ready skills — built to help learners bridge foundational theory with real-world application.",
    pillars: [
      "AI education",
      "Machine Learning",
      "Python",
      "Data Science",
      "Hands-on projects",
      "Workshops",
      "Skill development",
    ],
    emblemType: "spark",
  },
  {
    id: "zentavix",
    name: "ZENTAVIX PRIVATE LIMITED",
    role: "Co-Founder & COO",
    period: "2026 – Present",
    tagline: "Software, Automation & Digital Solutions",
    description:
      "A technology-driven business focused on software development, digital solutions, and business innovation — uniting operational discipline with modern engineering and automation.",
    pillars: [
      "Software development",
      "Business solutions",
      "Automation",
      "Digital innovation",
      "Operations",
      "Business development",
    ],
    emblemType: "zentavix",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai",
    label: "Artificial Intelligence",
    shortLabel: "AI & LLMs",
    accent: "#3B82F6",
    description:
      "Modern AI systems, language model workflows, and practical intelligent application design.",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "LangChain",
      "LLM Workflows",
      "Google AI Studio",
    ],
  },
  {
    id: "data",
    label: "Programming & Data",
    shortLabel: "Data & Python",
    accent: "#38BDF8",
    description:
      "End-to-end Python workflows, analytical exploration, and structured data processing.",
    skills: [
      "Python",
      "Data Science",
      "Data Analytics",
      "Data Processing",
    ],
  },
  {
    id: "automation",
    label: "Automation & Development",
    shortLabel: "Automation",
    accent: "#60A5FA",
    description:
      "Connecting tools, logic, and AI models into repeatable software and automated processes.",
    skills: [
      "n8n",
      "AI Application Development",
      "Software Development",
      "Workflow Automation",
    ],
  },
  {
    id: "presentation",
    label: "Presentation & Documentation",
    shortLabel: "Documentation",
    accent: "#93C5FD",
    description:
      "Communicating technical work clearly through crisp documentation, visuals, and media.",
    skills: [
      "README Documentation",
      "Technical Reports",
      "Project Thumbnails",
      "AI-based Images and Videos",
    ],
  },
];

export const PROJECT_AREAS: ProjectArea[] = [
  {
    id: "business-ai",
    index: "01",
    title: "Business AI Applications",
    domain: "Business",
    statusLabel: "Documented Experience Area",
    overview:
      "Applied AI exploration centered on operational efficiency, intelligent support, and decision-making workflows for business contexts.",
    problemStatement:
      "Case study slot ready — add the verified business problem, scope, and outcome details from your project repository or profile PDF.",
    technologies: ["Artificial Intelligence", "Python", "LLM Workflows", "Data Analytics"],
    implementationNotes:
      "Update implementation architecture, datasets, and validated screenshots in src/data/profile.ts once project assets are supplied.",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "agriculture-ai",
    index: "02",
    title: "Agriculture AI Applications",
    domain: "Agriculture",
    statusLabel: "Documented Experience Area",
    overview:
      "Practical exploration of Artificial Intelligence and data-driven approaches applied to agriculture-focused use cases.",
    problemStatement:
      "Case study slot ready — add the specific agricultural challenge, data source, and verified evaluation criteria when documented.",
    technologies: ["Artificial Intelligence", "Machine Learning", "Python", "Data Processing"],
    implementationNotes:
      "Placeholder prepared for model pipeline notes, visual diagrams, and project screenshots without fabricating metrics.",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "production-management",
    index: "03",
    title: "Production Management AI",
    domain: "Operations",
    statusLabel: "Documented Experience Area",
    overview:
      "Exploring AI-assisted workflows and structured analytics tailored to production planning, monitoring, and operational clarity.",
    problemStatement:
      "Case study slot ready — document the exact production workflow addressed and constraints once finalized.",
    technologies: ["Data Science", "Workflow Automation", "Python", "Technical Reports"],
    implementationNotes:
      "Add verified screenshots, process flow diagrams, and repository URLs directly in src/data/profile.ts.",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "travel-ai",
    index: "04",
    title: "Travel AI Applications",
    domain: "Travel",
    statusLabel: "Documented Experience Area",
    overview:
      "AI application concepts oriented around travel experiences, structured recommendations, and streamlined user workflows.",
    problemStatement:
      "Case study slot ready — add specific travel user problem statements and validated feature sets as documentation is added.",
    technologies: ["AI Application Development", "Google AI Studio", "LangChain"],
    implementationNotes:
      "Ready to link interactive demos, screen recordings, or GitHub source code when published.",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "llm-workflows",
    index: "05",
    title: "LLM Workflows & Chains",
    domain: "Generative AI",
    statusLabel: "Documented Experience Area",
    overview:
      "Designing structured prompt flows, chaining logic, and AI studio prototyping using LangChain and modern language model tooling.",
    problemStatement:
      "Case study slot ready — specify workflow objectives, prompt architecture, and evaluation rubric for individual builds.",
    technologies: ["LangChain", "LLM Workflows", "Google AI Studio", "Python"],
    implementationNotes:
      "Supports future documentation links, README references, and architecture visuals.",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "ai-automation",
    index: "06",
    title: "AI Workflow Automation",
    domain: "Automation",
    statusLabel: "Documented Experience Area",
    overview:
      "Combining n8n automation pipelines with AI capabilities to connect applications, reduce repetitive steps, and streamline execution.",
    problemStatement:
      "Case study slot ready — document specific triggers, connected tools, and operational workflow savings once verified.",
    technologies: ["n8n", "Workflow Automation", "AI Application Development", "README Documentation"],
    implementationNotes:
      "Slot ready for workflow topology screenshots, documentation links, and deployment notes.",
    githubUrl: null,
    liveUrl: null,
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "power-bi-workshop",
    title: "Power BI Workshop",
    type: "Workshop",
    issuerPlaceholder: "Issuer pending — add from certificate file",
    datePlaceholder: "Date pending",
    credentialPlaceholder: "Credential ID not specified",
    fileUrl: null,
  },
  {
    id: "certified-data-analyst-1",
    title: "Certified Data Analyst",
    type: "Certification",
    entryNote: "Profile listing 1",
    issuerPlaceholder: "Issuer pending — add from certificate file",
    datePlaceholder: "Date pending",
    credentialPlaceholder: "Credential ID not specified",
    fileUrl: null,
  },
  {
    id: "ai-for-techies",
    title: "AI for Techies",
    type: "Workshop",
    issuerPlaceholder: "Issuer pending — add from certificate file",
    datePlaceholder: "Date pending",
    credentialPlaceholder: "Credential ID not specified",
    fileUrl: null,
  },
  {
    id: "essentials-ms-excel",
    title: "Essentials of MS Excel",
    type: "Certification",
    issuerPlaceholder: "Issuer pending — add from certificate file",
    datePlaceholder: "Date pending",
    credentialPlaceholder: "Credential ID not specified",
    fileUrl: null,
  },
  {
    id: "certified-data-analyst-2",
    title: "Certified Data Analyst",
    type: "Certification",
    entryNote: "Profile listing 2",
    issuerPlaceholder: "Issuer pending — add from certificate file",
    datePlaceholder: "Date pending",
    credentialPlaceholder: "Credential ID not specified",
    fileUrl: null,
  },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: "entrepreneurial-leadership",
    index: "01",
    title: "Entrepreneurial Leadership",
    summary:
      "Leading Tech Spark Academy as Founder & CEO while co-building Zentavix Private Limited as Co-Founder & COO.",
    tag: "Leadership",
  },
  {
    id: "ai-ds-education",
    index: "02",
    title: "AI & Data Science Education",
    summary:
      "Dedicated to making Artificial Intelligence, Machine Learning, Python, and Data Science accessible through practical learning.",
    tag: "Education",
  },
  {
    id: "business-development",
    index: "03",
    title: "Technology-Driven Business Development",
    summary:
      "Bridging software development, operations, and structured digital solutions with clear business goals.",
    tag: "Strategy",
  },
  {
    id: "practical-ai",
    index: "04",
    title: "Practical AI Application Development",
    summary:
      "Building and exploring grounded AI applications and LLM workflows using modern tools like LangChain and Google AI Studio.",
    tag: "AI Engineering",
  },
  {
    id: "workflow-automation",
    index: "05",
    title: "AI-Powered Workflow Automation",
    summary:
      "Designing connected automation flows with n8n to streamline repetitive tasks and operational processes.",
    tag: "Automation",
  },
  {
    id: "data-analytics",
    index: "06",
    title: "Data Analytics Experience",
    summary:
      "Hands-on exposure across internships and simulations spanning data analysis, Data Science, and Machine Learning.",
    tag: "Analytics",
  },
  {
    id: "cross-domain",
    index: "07",
    title: "Cross-Domain AI Exploration",
    summary:
      "Applying AI thinking across diverse sectors including Business, Agriculture, Production Management, and Travel.",
    tag: "Innovation",
  },
];
