"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
}

export default function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className="mb-12"
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="text-primary font-mono text-sm tracking-wider">$</span>
        <span className="text-primary font-mono text-sm tracking-wider uppercase">
          {label}
        </span>
        <div className="h-px flex-1 bg-outline" />
      </div>
      <h2 className="font-mono text-3xl md:text-4xl font-bold text-text mb-3">
        {title}
      </h2>
      {description && (
        <p className="text-text-muted font-sans text-lg max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
