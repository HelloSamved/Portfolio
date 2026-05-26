"use client";

import { GraduationCap, Award, MapPin, Calendar } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Chip from "@/components/ui/Chip";
import TerminalLine from "@/components/ui/TerminalLine";
import { education, certifications } from "@/data/experience";

export default function AboutSection() {
  return (
    <section id="about" className="py-24">
      <SectionHeader
        label="about"
        title="System Architecture"
        description="The engineering mindset behind the systems."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bio */}
        <Card hover={false}>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-primary font-mono text-sm">$</span>
            <span className="font-mono text-sm text-primary">cat about.md</span>
          </div>
          <div className="space-y-4 text-text-muted font-sans leading-relaxed">
            <p>
              I&apos;m a developer and data analytics enthusiast pursuing a BS-MS dual degree at
              IISER Kolkata, with deep interests in mathematics, quantitative finance,
              and AI-driven systems.
            </p>
            <p>
              I work on analytics projects, backend systems, and automation tools with a
              growing interest in quantitative finance and data-driven decision making.
            </p>
            <p>
              I approach every problem as a systems problem — identifying inputs, outputs,
              constraints, and optimal workflows. Whether it&apos;s building a RAG document
              intelligence engine or a quantitative backtesting framework, the goal is
              always the same: create reliable, scalable infrastructure that works.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-outline">
            <TerminalLine prefix=">">
              Passionate about solving real-world problems through technology and data-driven thinking.
            </TerminalLine>
          </div>
        </Card>

        {/* Education & Certifications */}
        <div className="space-y-6">
          {/* Education */}
          <Card hover={false}>
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap size={18} className="text-primary" />
              <span className="font-mono text-sm font-bold text-text">Education</span>
            </div>
            <div className="mb-3">
              <h3 className="font-mono text-base font-semibold text-text">
                {education.institution}
              </h3>
              <p className="font-mono text-sm text-primary mt-1">
                {education.degree}
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-2">
                <span className="flex items-center gap-1.5 font-mono text-xs text-text-muted">
                  <Calendar size={12} />
                  {education.period}
                </span>
                <span className="flex items-center gap-1.5 font-mono text-xs text-text-muted">
                  <MapPin size={12} />
                  {education.location}
                </span>
              </div>
            </div>
            <div className="space-y-1.5 mt-4">
              {education.highlights.map((h, i) => (
                <TerminalLine key={i} prefix="$">
                  {h}
                </TerminalLine>
              ))}
            </div>
          </Card>

          {/* Certifications */}
          <Card hover={false}>
            <div className="flex items-center gap-2 mb-4">
              <Award size={18} className="text-primary" />
              <span className="font-mono text-sm font-bold text-text">Certifications</span>
            </div>
            <div className="space-y-3">
              {certifications.map((cert, i) => (
                <div key={i} className="flex items-start justify-between gap-4 py-2 border-b border-outline last:border-0">
                  <div>
                    <p className="font-mono text-sm text-text">{cert.title}</p>
                    <p className="font-mono text-xs text-text-muted mt-0.5">
                      {cert.issuer}
                    </p>
                  </div>
                  <Chip label={cert.category} variant="muted" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
