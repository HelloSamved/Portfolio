export type ProjectCategory =
  | "fullstack"
  | "frontend"
  | "backend"
  | "saas"
  | "ai-workflow"
  | "rag"
  | "data-analytics"
  | "quant-finance"
  | "experimental";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  tagline: string;
  problem: string;
  system: string;
  workflow: string;
  stack: string[];
  outcome: string;
  github?: string;
  live?: string;
  featured?: boolean;
}

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  fullstack: "Full Stack Applications",
  frontend: "Frontend Interfaces",
  backend: "Backend Systems",
  saas: "SaaS Products",
  "ai-workflow": "AI Workflow Automation",
  rag: "RAG / Document Intelligence",
  "data-analytics": "Data Analytics",
  "quant-finance": "Quantitative / Finance Systems",
  experimental: "Experimental Systems",
};

export const projects: Project[] = [
  {
    id: "drinkedin",
    title: "DrinkedIn",
    category: "fullstack",
    categoryLabel: "Full Stack Application",
    tagline: "A LinkedIn-inspired social networking platform for a more open, practical, and creator-friendly professional space.",
    problem: "The idea for DrinkedIn came after spending a lot of time on LinkedIn searching for internships, jobs, and technical opportunities. Over time, the platform started feeling overcrowded, repetitive, and difficult to use meaningfully for genuine connections and discovery.",
    system: "DrinkedIn focuses on improving how people discover opportunities, share work, and interact around technology, startups, and ideas without the limitations of traditional professional platforms.",
    workflow: "Core product direction -> UI/UX structure -> System architecture -> Scalability planning -> User workflows -> Platform experience",
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "Authentication Systems", "REST APIs", "Real-time Features", "Modern UI/UX Design"],
    outcome: "DrinkedIn is currently under active development, with ongoing work focused on scalability, user workflows, and the overall platform experience.",
  },
  {
    id: "ai-study-planner",
    title: "AI Study Planner",
    category: "ai-workflow",
    categoryLabel: "AI Workflow Automation",
    tagline: "AI-driven study management and productivity optimization system",
    problem: "Students struggle with task prioritization, planning, and productivity tracking. Manual study planning is inefficient and lacks personalized recommendations.",
    system: "AI-powered study planning system with intelligent task management, personalized automation workflows, and cloud deployment. Integrates AI APIs for smart scheduling and recommendation generation.",
    workflow: "Task input → AI priority scoring → Automated schedule generation → Progress tracking → Adaptive re-planning → Performance analytics",
    stack: ["React.js", "Node.js", "AI APIs", "Cloud Deployment", "MongoDB", "Express"],
    outcome: "Built a functional AI productivity tool with personalized planning recommendations and automated workflow generation.",
    github: "https://github.com/Hellosamved",
    featured: true,
  },
  {
    id: "data-analytics-dashboards",
    title: "Data Analytics Dashboard Suite",
    category: "data-analytics",
    categoryLabel: "Data Analytics",
    tagline: "Business intelligence dashboards for data-driven decision making",
    problem: "Organizations need structured analytical frameworks to extract actionable insights from large datasets. Raw data alone doesn't drive decisions.",
    system: "Suite of analytical dashboards built with Python, Pandas, SQL, and Excel for data cleaning, transformation, visualization, and automated reporting. Implements statistical analysis pipelines for trend identification.",
    workflow: "Data ingestion → Cleaning & normalization → Statistical analysis → Visualization pipeline → Insight extraction → Automated reporting",
    stack: ["Python", "Pandas", "SQL", "Excel", "Data Visualization", "Statistical Analysis"],
    outcome: "Created comprehensive business insight dashboards and analytical reports that identified actionable trends from large datasets.",
    github: "https://github.com/Hellosamved",
    featured: true,
  },
  {
    id: "rag-document-engine",
    title: "RAG Document Intelligence Tool",
    category: "rag",
    categoryLabel: "RAG / Document Intelligence",
    tagline: "A lightweight document analysis pipeline for reading, organizing, and extracting insights from reports, research documents, and unstructured datasets.",
    problem: "While working on analytics and research-oriented projects, I often found it difficult to manually navigate long PDFs, reports, and scattered documents to extract relevant information.",
    system: "This project creates a more efficient workflow for searching, understanding, and analyzing large amounts of text data using retrieval-based AI techniques.",
    workflow: "Document upload -> Text extraction and cleaning -> Document chunking -> Embedding generation -> Contextual vector storage -> Query-based retrieval -> Context-aware responses",
    stack: ["Python", "LangChain", "OpenAI APIs", "Vector Embeddings", "Pinecone / Vector Storage", "FastAPI", "React.js", "Retrieval-Augmented Generation (RAG)"],
    outcome: "The core RAG pipeline and document retrieval workflows are complete, including document processing, contextual retrieval, and query-based analysis. The project is currently being improved with better retrieval quality, optimized workflows, and expanded research and analytics support.",
  },
  
  {
    id: "quant-backtester",
    title: "Quantitative Strategy Backtester",
    category: "quant-finance",
    categoryLabel: "Quantitative / Finance Systems",
    tagline: "Financial modeling and algorithmic strategy validation framework",
    problem: "Quantitative trading strategies require rigorous backtesting against historical data before deployment. Manual validation is unreliable.",
    system: "Backtesting framework for quantitative trading strategies with historical data pipelines, statistical validation, risk metrics computation, and performance visualization. Implements multiple strategy paradigms.",
    workflow: "Strategy definition → Historical data ingestion → Signal generation → Portfolio simulation → Risk metrics → Performance attribution → Optimization loop",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "SQL", "Statistical Modeling"],
    outcome: "Built a robust backtesting framework enabling rapid strategy iteration with comprehensive risk and performance analytics.",
    github: "https://github.com/Hellosamved",
  },
  {
    id: "portfolio-os",
    title: "Portfolio OS — This Website",
    category: "frontend",
    categoryLabel: "Frontend Interface",
    tagline: "Terminal-inspired developer portfolio with systems-oriented design",
    problem: "Generic portfolio websites fail to communicate systems-level thinking and technical depth.",
    system: "Next.js portfolio built with a terminal-inspired design system, modular component architecture, and responsive layouts. Implements the Stitch-generated design system with custom Tailwind configuration.",
    workflow: "Design system → Component library → Section assembly → Responsive optimization → Performance tuning → Deployment",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    outcome: "A production-grade portfolio that positions the developer as an AI systems engineer rather than a generic frontend developer.",
    github: "https://github.com/Hellosamved",
    live: "#",
  },
  {
    id: "automated-report-gen",
    title: "Automated Report Generation Pipeline",
    category: "ai-workflow",
    categoryLabel: "AI Workflow Automation",
    tagline: "End-to-end automated reporting system with AI-powered insights",
    problem: "Manual report generation from multiple data sources is time-consuming, error-prone, and lacks consistency.",
    system: "Automated pipeline that ingests data from multiple sources, applies cleaning and analysis, generates AI-powered narrative insights, and outputs formatted reports.",
    workflow: "Multi-source data pull → ETL pipeline → Analysis engine → AI narrative generation → Template rendering → Distribution",
    stack: ["Python", "OpenAI API", "Pandas", "Jinja2", "FastAPI", "PostgreSQL"],
    outcome: "Reduced report generation time from hours to minutes while improving insight quality and consistency.",
    github: "https://github.com/Hellosamved",
  },
  {
    id: "finance-analytics-platform",
    title: "Finance Analytics Platform",
    category: "quant-finance",
    categoryLabel: "Quantitative / Finance Systems",
    tagline: "Real-time financial data analytics and visualization platform",
    problem: "Financial analysts need consolidated, real-time views across multiple data streams for rapid decision-making.",
    system: "Analytics platform with real-time data feeds, statistical computation engine, interactive charting, and alert systems for financial metrics monitoring.",
    workflow: "Market data streams → Real-time processing → Statistical computation → Visualization rendering → Alert evaluation → Decision support",
    stack: ["Python", "React", "D3.js", "WebSocket", "PostgreSQL", "Redis"],
    outcome: "Delivered a real-time analytics dashboard enabling faster and more informed financial decision-making.",
    github: "https://github.com/Hellosamved",
  },
  {
    id: "research-automation-agent",
    title: "Research Automation Agent",
    category: "experimental",
    categoryLabel: "Experimental Systems",
    tagline: "AI agent for automated academic research and literature synthesis",
    problem: "Academic research involves repetitive literature searches, paper reading, and synthesis tasks that can be partially automated.",
    system: "Multi-agent system that automates literature search, paper parsing, key finding extraction, and synthesis report generation using LLMs and structured workflows.",
    workflow: "Research query → Literature search → Paper retrieval → Parsing & extraction → Cross-paper analysis → Synthesis report → Citation management",
    stack: ["Python", "LangChain", "OpenAI", "Semantic Scholar API", "ChromaDB"],
    outcome: "Prototype system that accelerates literature review workflows by automating repetitive research tasks.",
    github: "https://github.com/Hellosamved",
  },
];
