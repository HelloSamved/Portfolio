export interface Education {
  institution: string;
  degree: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  category: string;
}

export interface ResearchInterest {
  id: string;
  title: string;
  description: string;
  icon: string;
  tags: string[];
}

export const education: Education = {
  institution: "Indian Institute of Science Education and Research (IISER) Kolkata",
  degree: "BS-MS Dual Degree Program",
  period: "2025 — 2030",
  location: "Kolkata, India",
  highlights: [
    "Focus on Mathematics, Physics, and Quantitative Analysis",
    "Strong foundation in mathematical modeling and statistical methods",
    "Interdisciplinary research in computational systems",
    "Active interest in quantitative finance and data science",
  ],
};

export const certifications: Certification[] = [
  {
    title: "Data Analytics Virtual Experience Program",
    issuer: "Deloitte",
    category: "Data Analytics",
  },
  {
    title: "Pandas Certification",
    issuer: "Kaggle",
    category: "Data Science",
  },
  {
    title: "Data Visualization",
    issuer: "Kaggle",
    category: "Data Visualization",
  },
  {
    title: "Advanced SQL Certification",
    issuer: "Kaggle",
    category: "Databases",
  },
  {
    title: "Basic SQL Certification",
    issuer: "HackerRank",
    category: "Databases",
  },
];

export const researchInterests: ResearchInterest[] = [
  {
    id: "mathematics",
    title: "Mathematics & Computation",
    description: "Exploring mathematical foundations of algorithms, optimization, and computational complexity. Interest in applying abstract mathematical structures to practical systems.",
    icon: "Sigma",
    tags: ["Linear Algebra", "Optimization", "Probability", "Number Theory"],
  },
  {
    id: "ai-systems",
    title: "AI Systems Architecture",
    description: "Designing multi-agent systems, retrieval-augmented workflows, and autonomous decision systems. Focus on production-grade AI infrastructure.",
    icon: "Brain",
    tags: ["Multi-Agent Systems", "RAG Architecture", "LLM Orchestration", "AI Agents"],
  },
  {
    id: "research-automation",
    title: "Research Automation",
    description: "Building systems that automate literature review, data collection, and synthesis workflows in academic and industrial research contexts.",
    icon: "Search",
    tags: ["Literature Mining", "Auto-Synthesis", "Knowledge Graphs", "Citation Networks"],
  },
  {
    id: "decision-systems",
    title: "Decision Intelligence",
    description: "Constructing decision-support systems that combine data analytics, statistical modeling, and AI to improve operational decision-making.",
    icon: "GitBranch",
    tags: ["Decision Trees", "Bayesian Networks", "Optimization", "Forecasting"],
  },
  {
    id: "workflow-intelligence",
    title: "Workflow Intelligence",
    description: "Designing intelligent automation pipelines that learn, adapt, and optimize complex multi-step operational workflows.",
    icon: "Workflow",
    tags: ["Process Mining", "Automation", "Pipeline Optimization", "ETL Systems"],
  },
];
