export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface TechnicalProjectSlot {
  id: string;
  category: "AI & Agents" | "Software & Hardware" | "AI Apps";
  title: string;
  shortDescription: string;
  problemItSolves: string;
  technologies: string[];
  contribution: string;
  githubUrl: string;
  liveDemoUrl?: string;
  isTemplateSlot?: boolean;
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  duration: string;
  description: string;
  responsibilities: string[];
  keyLearning: string;
  isEditablePlaceholder?: boolean;
}

export interface AchievementEntry {
  id: string;
  category:
    | "Venture"
    | "Hackathon"
    | "Competition"
    | "Certification"
    | "Workshop"
    | "Leadership"
    | "Milestone";
  title: string;
  dateOrStage: string;
  summary: string;
  verified: boolean;
  isEditableSlot?: boolean;
}

export interface SocialLinkItem {
  id: string;
  platform: "LinkedIn" | "GitHub" | "Instagram" | "X / Twitter";
  label: string;
  handle: string;
  tag?: string;
  url: string;
  description: string;
}

export const PORTFOLIO_IDENTITY = {
  fullName: "Shaik. Nadeem Ahmed",
  shortName: "Shaik. Nadeem",
  heroLabel: "ENGINEERING STUDENT · FREELANCER · FOUNDER · MOTIVATOR",
  availability: "OPEN TO COLLABORATIONS & FREELANCE BUILDS",
  primaryTagline: "BUILDING IDEAS. ENGINEERING POSSIBILITIES.",
  alternativeTagline:
    "Curious by Nature. Engineer by Choice. Entrepreneur by Mind.",
  heroStatement: "I BUILD IDEAS INTO REALITY.",
  heroParagraph:
    "I'm a third-year engineering student, startup builder, freelancer, and motivator passionate about technology, AI, and building meaningful products. Alongside co-building Nexora, HireCue, and THE AURA CLUB, I help teams ship freelance builds and motivate young builders to execute.",
  currentStatus:
    "Third-year engineering student building Nexora (with AEI), HireCue, and THE AURA CLUB—while taking on freelance product builds and inspiring people through mindset content.",
  education: {
    year: "Third-Year Engineering Student (3rd Year)",
    branch: "Add your engineering branch in src/data/portfolio.ts",
    collegeName: "Add your college name in src/data/portfolio.ts",
  },
  email: "shaiknadeem271226@gmail.com",
  nexoraRole: "Co-founder & Product Builder",
  footerSignature: "Designed & Built with curiosity",
};

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "linkedin",
    platform: "LinkedIn",
    label: "LinkedIn",
    handle: "nadeem-shaik-458981343",
    url: "https://www.linkedin.com/in/nadeem-shaik-458981343?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    description: "Connect professionally, follow engineering & startup updates.",
  },
  {
    id: "github",
    platform: "GitHub",
    label: "GitHub",
    handle: "@Aman-2712",
    url: "https://github.com/Aman-2712",
    description: "Explore repositories, experiments, and code builds.",
  },
  {
    id: "x",
    platform: "X / Twitter",
    label: "X / Twitter",
    handle: "@NadeemAhmed2312",
    url: "https://x.com/NadeemAhmed2312",
    description: "Thoughts on technology, AI, startups, and building in public.",
  },
  {
    id: "ig-personal",
    platform: "Instagram",
    label: "Instagram · Personal",
    handle: "@amxn._sx9m4_",
    tag: "Personal",
    url: "https://www.instagram.com/amxn._sx9m4_?fqnt=ODNuamRxZXR3N3p0",
    description: "Personal life, behind-the-scenes student & builder journey.",
  },
  {
    id: "ig-nexora",
    platform: "Instagram",
    label: "Instagram · Nexora",
    handle: "@buildwith.nexora",
    tag: "Company",
    url: "https://www.instagram.com/buildwith.nexora?cnvx=MW5sZDZzYmFnMHA0Zw==",
    description: "Official Nexora updates, EdTech vision, and product milestones.",
  },
  {
    id: "ig-motivation",
    platform: "Instagram",
    label: "Instagram · THE SIGMA GRIND",
    handle: "@thesigmagrind_",
    tag: "THE SIGMA GRIND",
    url: "https://www.instagram.com/thesigmagrind_?knvt=MWJmdmNmbXRoaTh6Mw==",
    description: "Builder discipline, ambition, and entrepreneurial mindset content.",
  },
];

export const INTEREST_CARDS = [
  {
    id: "software-dev",
    index: "01",
    title: "Software & Web Engineering",
    description:
      "Building responsive web applications and product interfaces using Next.js, React.js, HTML & CSS, TypeScript, and Python.",
    tags: ["Next.js", "React.js", "Python"],
  },
  {
    id: "ai",
    index: "02",
    title: "AI Building & Automation",
    description:
      "Designing AI-powered tools, personalized assistants like MiOs, n8n-style connected workflows, and adaptive technologies.",
    tags: ["AI Builder", "Automation", "Adaptive Tech"],
  },
  {
    id: "entrepreneurship",
    index: "03",
    title: "Entrepreneurship",
    description:
      "Exploring business ideas, validating opportunities, building startups, and understanding product-market fit.",
    tags: ["Startups", "Validation", "PMF"],
  },
  {
    id: "product-building",
    index: "04",
    title: "Product Building",
    description:
      "Turning concepts into practical digital products through research, planning, experimentation, and development.",
    tags: ["Research", "Prototyping", "Shipping"],
  },
  {
    id: "research-innovation",
    index: "05",
    title: "Research & Innovation",
    description:
      "Exploring real-world problems, identifying opportunities, and researching possible technological solutions.",
    tags: ["Discovery", "Systems Thinking", "R&D"],
  },
  {
    id: "leadership-collab",
    index: "06",
    title: "Freelancing & Motivation",
    description:
      "Freelancing to build tailored digital products for clients while creating motivational content (@thesigmagrind_) that pushes builders to stay disciplined.",
    tags: ["Freelance Builds", "Motivation", "Execution"],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "build-frameworks",
    title: "Programming & Web Stack",
    subtitle: "Languages & frameworks I build interfaces and apps with",
    items: ["Next.js", "React.js", "HTML & CSS", "TypeScript", "Python"],
  },
  {
    id: "ai-systems",
    title: "AI Builder & Automation",
    subtitle: "Intelligent workflows, LLM apps & connected node pipelines",
    items: [
      "AI Builder",
      "Workflow Automation (n8n)",
      "Artificial Intelligence",
      "Prompt & Context Design",
    ],
  },
  {
    id: "product-engineering",
    title: "Product & Architecture",
    subtitle: "How I connect code, structure, and ideas into shipped builds",
    items: [
      "Full-Stack Development",
      "Web Technologies",
      "Software Architecture",
      "Product Prototyping",
    ],
  },
];

export const TECHNICAL_PROJECT_SLOTS: TechnicalProjectSlot[] = [
  {
    id: "repo-recruitix",
    category: "AI & Agents",
    title: "RecruitiX-App",
    shortDescription:
      "An AI agent web application developed for companies—combining a TypeScript frontend with a Python backend API and live Vercel deployment.",
    problemItSolves:
      "Helps streamline recruiting workflows and candidate evaluation for companies with AI agent tooling.",
    technologies: ["TypeScript", "Next.js", "Python", "AI Agent"],
    contribution: "Full-stack frontend UI, Python backend API & Vercel deployment.",
    githubUrl: "https://github.com/Aman-2712/RecruitiX-App",
    liveDemoUrl: "https://recruiti-x-app.vercel.app",
    isTemplateSlot: false,
  },
  {
    id: "repo-aquasentinel",
    category: "Software & Hardware",
    title: "Aquasentinel",
    shortDescription:
      "AquaSentinel (V1.0) — A complete software and hardware unified flood intelligence, automated FieldShield, and disaster management system for Visakhapatnam.",
    problemItSolves:
      "Unifies real-time flood monitoring, hardware field sensing, and disaster response coordination.",
    technologies: ["TypeScript", "Software + Hardware", "FieldShield"],
    contribution: "Unified software dashboard & hardware integration system.",
    githubUrl: "https://github.com/Aman-2712/Aquasentinel",
    isTemplateSlot: false,
  },
  {
    id: "repo-medmapai",
    category: "AI & Agents",
    title: "MedMapAi",
    shortDescription:
      "AI-focused medical & resource mapping build maintained on GitHub (@Aman-2712).",
    problemItSolves:
      "Explores intelligent mapping and AI-assisted navigation for healthcare discovery.",
    technologies: ["AI Builder", "GitHub Build"],
    contribution: "Concept, experimentation & repository development.",
    githubUrl: "https://github.com/Aman-2712/MedMapAi",
    isTemplateSlot: false,
  },
  {
    id: "repo-epa",
    category: "AI Apps",
    title: "EPA",
    shortDescription:
      "TypeScript AI application scaffolded and deployed from AI Studio with local run and workflow configuration.",
    problemItSolves:
      "Explores rapid AI application prototyping with structured TypeScript interfaces.",
    technologies: ["TypeScript", "AI Builder", "Web App"],
    contribution: "Frontend prototype setup & AI app implementation.",
    githubUrl: "https://github.com/Aman-2712/EPA",
    isTemplateSlot: false,
  },
  {
    id: "repo-health-resource",
    category: "AI Apps",
    title: "Health-Resource-App",
    shortDescription:
      "TypeScript AI-enabled web application focused on accessible health resources and interactive utility.",
    problemItSolves:
      "Helps users browse and surface health resource information through a clean AI-driven web interface.",
    technologies: ["TypeScript", "AI Builder", "Web App"],
    contribution: "TypeScript interface & AI Studio app development.",
    githubUrl: "https://github.com/Aman-2712/Health-Resource-App",
    isTemplateSlot: false,
  },
];

export const JOURNEY_STAGES = [
  {
    step: "1/",
    title: "Identify a problem",
    detail:
      "Observing real friction around students, teams, companies, and everyday workflows before jumping into solutions.",
  },
  {
    step: "2/",
    title: "Explore all the possible ways to solve it",
    detail:
      "Brainstorming multiple product, software, AI, and operational angles rather than settling on the first idea.",
  },
  {
    step: "3/",
    title: "Explore and solve all the cons of the problem",
    detail:
      "Stress-testing edge cases, bottlenecks, adoption barriers, and drawbacks early so the foundation holds up.",
  },
  {
    step: "4/",
    title: "Describe the tech stack needed",
    detail:
      "Mapping the right technologies—Next.js, React.js, Python, AI Builder, or n8n workflows—tailored cleanly to what the product requires.",
  },
  {
    step: "5/",
    title: "Get a PRD ready for the project",
    detail:
      "Writing a clear Product Requirements Document covering user flows, core features, scope, and MVP milestones.",
  },
  {
    step: "6/",
    title: "Build the solution",
    detail:
      "Engineering the platform end-to-end with clean design, responsive UI, working backends, and practical execution.",
  },
  {
    step: "7/",
    title: "Introduce it to the world",
    detail:
      "Launching publicly across the web and social channels—like Nexora Edu, HireCue, and THE AURA CLUB—so real users can experience it.",
  },
  {
    step: "8/",
    title: "Keep making it better",
    detail:
      "Listening to feedback, polishing details, shipping upgrades, and iterating continuously after launch.",
  },
];

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "exp-nexora",
    organization: "Nexora",
    role: "Co-founder & Product Builder",
    duration: "Ongoing",
    description:
      "Building an emerging EdTech platform focused on helping students, employees, and continuous learners improve through Nexora Edu and AEI (Adaptive Educational Intelligence).",
    responsibilities: [
      "Collaborating on product direction and launch of Nexora Edu (nexoraedu.co.in).",
      "Building the Adaptive Educational Intelligence (AEI) product vision for students and employees.",
      "Coordinating with teammates across ideation, problem discovery, and product design.",
    ],
    keyLearning:
      "Turning a broad learning problem into a focused, usable platform teaches far more than theory alone.",
  },
  {
    id: "exp-auraclub",
    organization: "THE AURA CLUB",
    role: "Founder · Clothing Brand Development",
    duration: "Building",
    description:
      "Developing a minimal lifestyle and clothing brand centered on clean aesthetics, premium everyday T-shirts, original embroidery, and personalized design.",
    responsibilities: [
      "Defining minimal visual identity and product concepts for everyday wear.",
      "Exploring original and personalized embroidery workflows and fabric direction.",
      "Mapping future brand expansion possibilities into gymwear and activewear.",
    ],
    keyLearning:
      "Brand building demands extreme clarity in taste, storytelling, and customer perception.",
  },
];

export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: "ach-nexora-live",
    category: "Venture",
    title: "Launched Nexora Edu Platform (nexoraedu.co.in)",
    dateOrStage: "Live Venture Milestone",
    summary:
      "Co-founded Nexora and shipped Nexora Edu to help students explore streams, courses, colleges, and exams after Class 10.",
    verified: true,
  },
  {
    id: "ach-hirecue",
    category: "Venture",
    title: "Built HireCue — Intelligent AI Resume Screening & Interview Platform",
    dateOrStage: "Product Build",
    summary:
      "Built an intelligent AI hiring platform combining resume screening and structured AI interviews to simplify hiring for companies.",
    verified: true,
  },
  {
    id: "ach-aura-club",
    category: "Milestone",
    title: "Initiated THE AURA CLUB Brand Concept",
    dateOrStage: "Brand Development",
    summary:
      "Started developing a minimal apparel identity centered on original and personalized embroidery.",
    verified: true,
  },
  {
    id: "ach-slot-hackathon",
    category: "Hackathon",
    title: "Hackathon Participation & Sprint Log (Editable Slot)",
    dateOrStage: "Ready for verified entries",
    summary:
      "Add verified hackathon participation, dates, and team project outcomes directly in src/data/portfolio.ts.",
    verified: false,
    isEditableSlot: true,
  },
  {
    id: "ach-slot-cert",
    category: "Certification",
    title: "Certifications & Technical Workshops (Editable Slot)",
    dateOrStage: "Ready for verified entries",
    summary:
      "Add completed certifications, workshops, or technical competitions here as they are earned.",
    verified: false,
    isEditableSlot: true,
  },
];
