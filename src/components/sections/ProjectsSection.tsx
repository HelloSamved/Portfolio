"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import SectionHeader from "@/components/ui/SectionHeader";
import Chip from "@/components/ui/Chip";
import Button from "@/components/ui/Button";
import { projects, type ProjectCategory, type Project } from "@/data/projects";

const FILTER_OPTIONS: { value: ProjectCategory | "all"; label: string }[] = [
  { value: "all", label: "All Systems" },
  { value: "fullstack", label: "Full Stack" },
  { value: "ai-workflow", label: "AI Workflow" },
  { value: "rag", label: "RAG / DocIntel" },
  { value: "data-analytics", label: "Analytics" },
  { value: "quant-finance", label: "Quant / Finance" },
  { value: "frontend", label: "Frontend" },
  { value: "experimental", label: "Experimental" },
];

const QUANT_FINANCE_EMPTY_TEXT =
  "Currently exploring quantitative finance, financial analytics, and statistical modeling through small research projects, data analysis workflows, and market-data experiments.Currently exploring quantitative finance, financial analytics, and statistical modeling through small research projects, data analysis workflows, and market-data experiments.";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`border bg-surface transition-colors duration-200 ${
        expanded ? "border-primary/60" : "border-outline hover:border-primary/30"
      }`}
    >
      {/* Card Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-6 text-left"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <Chip label={project.categoryLabel} variant="primary" />
              {project.featured && (
                <span className="font-mono text-xs text-primary">[ FEATURED ]</span>
              )}
            </div>
            <h3 className="font-mono text-xl font-bold text-text mb-2">
              {project.title}
            </h3>
            <p className="font-sans text-text-muted text-sm leading-relaxed">
              {project.tagline}
            </p>
          </div>
          <div className="shrink-0 text-text-muted">
            {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </div>
        </div>

        {/* Tech Stack Preview */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.stack.slice(0, 5).map((tech) => (
            <Chip key={tech} label={tech} variant="muted" />
          ))}
          {project.stack.length > 5 && (
            <span className="font-mono text-xs text-text-dim self-center">
              +{project.stack.length - 5} more
            </span>
          )}
        </div>
      </button>

      {/* Expanded Content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-outline">
              {/* Case Study Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                {/* Problem */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-primary font-mono text-xs">01</span>
                    <span className="font-mono text-xs text-text-dim uppercase tracking-wider">
                      Problem
                    </span>
                  </div>
                  <p className="font-sans text-sm text-text-muted leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                {/* System */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-primary font-mono text-xs">02</span>
                    <span className="font-mono text-xs text-text-dim uppercase tracking-wider">
                      System Built
                    </span>
                  </div>
                  <p className="font-sans text-sm text-text-muted leading-relaxed">
                    {project.system}
                  </p>
                </div>

                {/* Workflow */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-primary font-mono text-xs">03</span>
                    <span className="font-mono text-xs text-text-dim uppercase tracking-wider">
                      Workflow Logic
                    </span>
                  </div>
                  <p className="font-mono text-xs text-text-muted leading-relaxed bg-surface-container p-3 border border-outline">
                    {project.workflow}
                  </p>
                </div>

                {/* Outcome */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-primary font-mono text-xs">04</span>
                    <span className="font-mono text-xs text-text-dim uppercase tracking-wider">
                      Outcome
                    </span>
                  </div>
                  <p className="font-sans text-sm text-text-muted leading-relaxed">
                    {project.outcome}
                  </p>
                </div>
              </div>

              {/* Full Stack */}
              <div className="mt-6">
                <span className="font-mono text-xs text-text-dim uppercase tracking-wider block mb-2">
                  Technical Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Chip key={tech} label={tech} />
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-3 mt-6 pt-4 border-t border-outline">
                {project.github && (
                  <Button
                    variant="secondary"
                    size="sm"
                    href={project.github}
                    icon={<GithubIcon size={14} />}
                  >
                    Source Code
                  </Button>
                )}
                {project.live && (
                  <Button
                    variant="primary"
                    size="sm"
                    href={project.live}
                    icon={<ExternalLink size={14} />}
                  >
                    Live Demo
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | "all">("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24">
      <SectionHeader
        label="projects"
        title="System Registry"
        description="Production systems, workflows, and case studies. Each project represents a system built to solve a real operational challenge."
      />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setActiveFilter(opt.value)}
            className={`font-mono text-xs px-3 py-1.5 border transition-all duration-200 ${
              activeFilter === opt.value
                ? "bg-primary text-on-primary border-primary"
                : "bg-transparent text-text-muted border-outline hover:border-primary/50 hover:text-text"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Project count */}
      <div className="mb-6">
        <span className="font-mono text-xs text-text-dim">
          {filteredProjects.length} system{filteredProjects.length !== 1 ? "s" : ""} found
        </span>
      </div>

      {/* Project Cards */}
      <div className="space-y-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            {filteredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
            {activeFilter === "quant-finance" && filteredProjects.length === 0 && (
              <div className="border border-outline bg-surface p-6">
                <p className="font-sans text-sm text-text-muted leading-relaxed">
                  {QUANT_FINANCE_EMPTY_TEXT}
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
