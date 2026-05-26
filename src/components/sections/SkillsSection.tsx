"use client";

import { motion } from "framer-motion";
import { Brain, Code2, BarChart3, Server, TrendingUp } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { skillCategories } from "@/data/skills";

const iconMap: Record<string, React.ElementType> = {
  Brain,
  Code2,
  BarChart3,
  Server,
  TrendingUp,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24">
      <SectionHeader
        label="skills"
        title="Technical Stack"
        description="Core competencies organized by domain."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skillCategories.map((category, i) => {
          const Icon = iconMap[category.icon];
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="border border-outline bg-surface p-6 hover:border-primary/40 transition-colors duration-200"
            >
              <div className="flex items-center gap-3 mb-5">
                {Icon && <Icon size={20} className="text-primary" />}
                <h3 className="font-mono text-base font-bold text-text">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-2">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2 group"
                  >
                    <span className="text-primary font-mono text-xs opacity-50 group-hover:opacity-100 transition-opacity">
                      $
                    </span>
                    <span className="font-mono text-sm text-text-muted group-hover:text-text transition-colors">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-3 border-t border-outline">
                <span className="font-mono text-xs text-text-dim">
                  {category.skills.length} technologies
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
