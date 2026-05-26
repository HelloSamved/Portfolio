"use client";

import { motion } from "framer-motion";
import {
  Brain,
  FileSearch,
  Bot,
  Layers,
  Workflow,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Chip from "@/components/ui/Chip";

const aiSystems = [
  {
    icon: FileSearch,
    title: "Document Intelligence",
    description:
      "RAG-based systems for intelligent document processing. Multi-format ingestion, semantic chunking, and contextual retrieval with LLM-powered synthesis.",
    workflow: [
      "Document Upload",
      "Text Extraction",
      "Semantic Chunking",
      "Embedding",
      "Vector Storage",
      "Query Processing",
      "Answer Synthesis",
    ],
    stack: ["LangChain", "OpenAI", "Pinecone", "FastAPI"],
    status: "production",
  },
  {
    icon: Bot,
    title: "AI Assistants & Agents",
    description:
      "Multi-agent systems with tool use, memory, and planning capabilities. Autonomous task execution with structured output generation.",
    workflow: [
      "Intent Classification",
      "Tool Selection",
      "Execution Planning",
      "Action Execution",
      "Result Synthesis",
      "Memory Update",
    ],
    stack: ["LangChain", "OpenAI", "Python", "Redis"],
    status: "active",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description:
      "End-to-end AI-powered automation pipelines. From data ingestion to decision output, fully automated with human-in-the-loop safeguards.",
    workflow: [
      "Trigger Event",
      "Data Ingestion",
      "AI Processing",
      "Decision Logic",
      "Output Generation",
      "Notification",
    ],
    stack: ["Python", "FastAPI", "Celery", "PostgreSQL"],
    status: "production",
  },
  {
    icon: Layers,
    title: "Knowledge Systems",
    description:
      "Structured knowledge base architectures with semantic search, graph relationships, and automated knowledge extraction from unstructured sources.",
    workflow: [
      "Source Ingestion",
      "Entity Extraction",
      "Relationship Mapping",
      "Graph Construction",
      "Semantic Indexing",
      "Query Interface",
    ],
    stack: ["Neo4j", "LangChain", "OpenAI", "React"],
    status: "experimental",
  },
];

const statusColors: Record<string, string> = {
  production: "text-primary",
  active: "text-warning",
  experimental: "text-text-muted",
};

export default function AISystemsSection() {
  return (
    <section id="systems" className="py-24">
      <SectionHeader
        label="ai-systems"
        title="Intelligence Layer"
        description="AI systems, RAG architectures, and intelligent automation workflows."
      />

      <div className="space-y-6">
        {aiSystems.map((system, i) => (
          <motion.div
            key={system.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="border border-outline bg-surface hover:border-primary/40 transition-colors duration-200"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <system.icon size={22} className="text-primary" />
                  <div>
                    <h3 className="font-mono text-lg font-bold text-text">
                      {system.title}
                    </h3>
                    <span
                      className={`font-mono text-xs uppercase tracking-wider ${statusColors[system.status]}`}
                    >
                      [{system.status}]
                    </span>
                  </div>
                </div>
              </div>

              <p className="font-sans text-sm text-text-muted leading-relaxed mb-6">
                {system.description}
              </p>

              {/* Workflow Pipeline */}
              <div className="mb-6">
                <span className="font-mono text-xs text-text-dim uppercase tracking-wider block mb-3">
                  Pipeline Architecture
                </span>
                <div className="flex flex-wrap items-center gap-1">
                  {system.workflow.map((step, si) => (
                    <div key={step} className="flex items-center gap-1">
                      <span className="font-mono text-xs bg-surface-container border border-outline px-2 py-1 text-text-muted">
                        {step}
                      </span>
                      {si < system.workflow.length - 1 && (
                        <ArrowRight size={12} className="text-primary/50 shrink-0" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Stack */}
              <div className="flex flex-wrap gap-2">
                {system.stack.map((tech) => (
                  <Chip key={tech} label={tech} />
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
