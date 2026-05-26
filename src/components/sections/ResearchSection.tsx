"use client";

import { motion } from "framer-motion";
import {
  Sigma,
  TrendingUp,
  Brain,
  Search,
  GitBranch,
  Workflow,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Chip from "@/components/ui/Chip";
import { researchInterests } from "@/data/experience";

const iconMap: Record<string, React.ElementType> = {
  Sigma,
  TrendingUp,
  Brain,
  Search,
  GitBranch,
  Workflow,
};

export default function ResearchSection() {
  return (
    <section id="research" className="py-24">
      <SectionHeader
        label="research"
        title="Research Log"
        description="Active research interests and exploration areas."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {researchInterests.map((interest, i) => {
          const Icon = iconMap[interest.icon];
          return (
            <motion.div
              key={interest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="border border-outline bg-surface p-6 hover:border-primary/40 transition-colors duration-200 group"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                {Icon && (
                  <Icon
                    size={20}
                    className="text-primary opacity-70 group-hover:opacity-100 transition-opacity"
                  />
                )}
                <div className="font-mono text-xs text-text-dim">research/{interest.id}</div>
              </div>

              <h3 className="font-mono text-base font-bold text-text mb-3">
                {interest.title}
              </h3>

              <p className="font-sans text-sm text-text-muted leading-relaxed mb-4">
                {interest.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {interest.tags.map((tag) => (
                  <Chip key={tag} label={tag} variant="muted" />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
