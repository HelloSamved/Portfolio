export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "ai-automation",
    title: "AI & Automation",
    icon: "Brain",
    skills: [
      "Machine Learning",
      "LLM Integration",
      "RAG Systems",
      "LangChain",
      "OpenAI API",
      "AI Agents",
      "Workflow Automation",
      "Document Intelligence",
      "NLP",
      "Prompt Engineering",
    ],
  },
  {
    id: "fullstack",
    title: "Full Stack Engineering",
    icon: "Code2",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "HTML/CSS",
      "Tailwind CSS",
      "Authentication",
      "Responsive Design",
    ],
  },
  {
    id: "analytics",
    title: "Analytics & Data",
    icon: "BarChart3",
    skills: [
      "Python",
      "Pandas",
      "SQL",
      "Excel",
      "Data Visualization",
      "Data Cleaning",
      "Statistical Analysis",
      "Business Intelligence",
      "Jupyter Notebooks",
      "Matplotlib",
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure & Tools",
    icon: "Server",
    skills: [
      "Git",
      "GitHub",
      "Vercel",
      "Postman",
      "VS Code",
      "Figma",
      "CI/CD",
      "Cloud Deployment",
      "Docker",
      "Linux",
    ],
  },
];
