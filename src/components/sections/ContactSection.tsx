"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

export default function ContactSection() {
  const links = [
    {
      icon: Mail,
      label: "Email",
      value: SITE.email,
      href: `mailto:${SITE.email}`,
    },
    {
      icon: GithubIcon,
      label: "GitHub",
      value: "github.com/Hellosamved",
      href: SITE.github,
    },
    {
      icon: LinkedinIcon,
      label: "LinkedIn",
      value: "linkedin.com/in/samved-jain-79bb60387",
      href: SITE.linkedin,
    },
    {
      icon: MapPin,
      label: "Location",
      value: SITE.location,
      href: undefined,
    },
  ];

  return (
    <section id="contact" className="py-24">
      <SectionHeader
        label="contact"
        title="Establish Connection"
        description="Available for collaboration on AI systems, full-stack projects, and quantitative workflows."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border border-outline bg-surface p-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="text-primary font-mono text-sm">$</span>
            <span className="font-mono text-sm text-primary">cat contact.json</span>
          </div>

          <div className="space-y-5">
            {links.map((link) => (
              <div key={link.label} className="flex items-start gap-4 group">
                <link.icon
                  size={18}
                  className="text-primary mt-0.5 shrink-0"
                />
                <div>
                  <p className="font-mono text-xs text-text-dim uppercase tracking-wider mb-0.5">
                    {link.label}
                  </p>
                  {link.href ? (
                    <a
                      href={link.href}
                      target={link.href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="font-mono text-sm text-text hover:text-primary transition-colors flex items-center gap-1"
                    >
                      {link.value}
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ) : (
                    <p className="font-mono text-sm text-text">{link.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="border border-outline bg-surface p-8 flex flex-col justify-between"
        >
          <div>
            <h3 className="font-mono text-2xl font-bold text-text mb-4">
              Let&apos;s build something
              <span className="text-primary"> intelligent</span>.
            </h3>
            <p className="font-sans text-text-muted leading-relaxed mb-6">
              I&apos;m interested in data analytics, quantitative finance, backend
              systems, and practical software projects involving automation and
              research workflows. If you&apos;re working on something interesting,
              feel free to reach out.
            </p>
            <div className="space-y-2 mb-8">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary" />
                <span className="font-mono text-sm text-text-muted">
                  Data Analytics Projects
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary" />
                <span className="font-mono text-sm text-text-muted">
                  Full-Stack Applications
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary" />
                <span className="font-mono text-sm text-text-muted">
                  Quantitative Finance Exploration
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary" />
                <span className="font-mono text-sm text-text-muted">
                  Research & Automation Tools
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="primary"
              size="lg"
              href={`mailto:${SITE.email}`}
              icon={<Mail size={16} />}
            >
              Send Email
            </Button>
            <Button
              variant="secondary"
              size="lg"
              href={SITE.github}
              icon={<GithubIcon size={16} />}
            >
              View GitHub
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Footer line */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-16 pt-8 border-t border-outline text-center"
      >
        <p className="font-mono text-xs text-text-dim">
          Designed & engineered by {SITE.name} · © 2026
        </p>
        <p className="font-mono text-xs text-text-dim mt-1">
          Built with Next.js · TypeScript · Tailwind CSS · Framer Motion
        </p>
      </motion.div>
    </section>
  );
}
