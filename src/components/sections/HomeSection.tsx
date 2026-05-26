"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, GitBranch, Database, Cpu, Workflow, Activity } from "lucide-react";
import Button from "@/components/ui/Button";
import StatusIndicator from "@/components/ui/StatusIndicator";

interface HomeSectionProps {
  onNavigate: (id: string) => void;
}

export default function HomeSection({ onNavigate }: HomeSectionProps) {
  const systemCards = [
    { icon: Cpu, label: "AI Systems", value: "Active", status: "online" as const },
    { icon: Database, label: "Data Pipelines", value: "Running", status: "active" as const },
    { icon: Workflow, label: "Automation", value: "Deployed", status: "online" as const },
    { icon: GitBranch, label: "Version Control", value: "142 commits", status: "online" as const },
  ];

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center py-20">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Terminal prompt */}
        <div className="flex items-center gap-2 mb-6">
          <span className="w-3 h-3 bg-primary" />
          <span className="font-mono text-sm text-text-dim">
            samved@portfolio-os:~$
          </span>
          <span className="font-mono text-sm text-primary animate-pulse">_</span>
        </div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold text-text leading-tight mb-6"
        >
          Exploring{" "}
          <span className="text-primary">data analytics,</span>
          <br />
          quantitative finance,
          <br />
          and practical software systems.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-text-muted font-sans text-lg md:text-xl max-w-2xl leading-relaxed mb-8"
        >
          AI Systems Developer | Full Stack Engineer | Quantitative Workflow Builder.
          Designing decision systems, data pipelines, and automation infrastructure
          that turn complex problems into operational solutions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-wrap gap-4 mb-16"
        >
          <Button
            variant="primary"
            size="lg"
            onClick={() => onNavigate("projects")}
            icon={<ArrowRight size={16} />}
          >
            View Systems
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => onNavigate("contact")}
          >
            Get In Touch
          </Button>
          <Button
            variant="secondary"
            size="lg"
            href="/Resume.pdf"
            download="Samved-Jain-Resume.pdf"
            icon={<Download size={16} />}
          >
            Download Resume
          </Button>
        </motion.div>

        {/* System Status Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Activity size={14} className="text-primary" />
            <span className="font-mono text-xs text-text-dim uppercase tracking-wider">
              System Status
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {systemCards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1, duration: 0.4 }}
                className="border border-outline bg-surface p-4 hover:border-primary/50 transition-colors duration-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <card.icon size={18} className="text-primary" />
                  <StatusIndicator status={card.status} label={card.value} />
                </div>
                <p className="font-mono text-sm text-text">{card.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Architecture hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="mt-12 border-l-2 border-primary/30 pl-4"
        >
          <p className="font-mono text-xs text-text-dim">
            {"// Focus areas: AI Workflow Automation | Document Intelligence | Quantitative Systems"}
          </p>
          <p className="font-mono text-xs text-text-dim mt-1">
            {"// Stack: Python | TypeScript | React | Next.js | Node.js | LangChain | SQL"}
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
