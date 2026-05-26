"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  User,
  FolderGit2,
  Brain,
  BarChart3,
  Cpu,
  BookOpen,
  Mail,
  Download,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { SITE, NAV_ITEMS } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Terminal,
  User,
  FolderGit2,
  Brain,
  BarChart3,
  Cpu,
  BookOpen,
  Mail,
};

interface SidebarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export default function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  const NavContent = () => (
    <div className="flex flex-col h-full">
      {/* Branding */}
      <div className="p-6 border-b border-outline">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-3 h-3 bg-primary" />
          <span className="font-mono text-sm font-bold text-primary tracking-wider">
            PORTFOLIO_OS
          </span>
        </div>
        <div className="mt-4">
          <h1 className="font-mono text-lg font-bold text-text">{SITE.name}</h1>
          <p className="font-mono text-xs text-primary mt-1">{SITE.title}</p>
          <p className="font-mono text-xs text-text-muted mt-0.5">
            {SITE.subtitle}
          </p>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <span className="w-2 h-2 bg-primary animate-pulse" />
          <span className="font-mono text-xs text-text-dim">AVAILABLE FOR WORK</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4">
        <div className="px-3 mb-2">
          <span className="font-mono text-xs text-text-dim uppercase tracking-widest px-3">
            Navigation
          </span>
        </div>
        {NAV_ITEMS.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center gap-3 px-6 py-2.5 font-mono text-sm transition-all duration-150 text-left
                ${
                  isActive
                    ? "bg-primary text-on-primary"
                    : "text-text-muted hover:bg-surface-container-high hover:text-text"
                }
              `}
            >
              {Icon && <Icon size={16} />}
              <span>{item.label}</span>
              {isActive && (
                <span className="ml-auto font-mono text-xs">&lt;-</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-outline">
        <a
          href={SITE.resumeUrl}
          download
          className="flex items-center justify-center gap-2 w-full py-2.5 bg-primary text-on-primary font-mono text-sm font-medium hover:bg-transparent hover:text-primary border border-primary transition-all duration-200 mb-4"
        >
          <Download size={14} />
          Download Resume
        </a>
        <div className="flex items-center gap-3">
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-text-muted hover:text-primary transition-colors font-mono text-xs"
          >
            <GithubIcon size={14} />
            GitHub
          </a>
          <span className="text-outline">|</span>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-text-muted hover:text-primary transition-colors font-mono text-xs"
          >
            <LinkedinIcon size={14} />
            LinkedIn
          </a>
          <span className="text-outline">|</span>
          <a
            href={`mailto:${SITE.email}`}
            className="flex items-center gap-1.5 text-text-muted hover:text-primary transition-colors font-mono text-xs"
          >
            <Mail size={14} />
            Email
          </a>
        </div>
        <div className="mt-4 pt-3 border-t border-outline">
          <p className="font-mono text-xs text-text-dim">
            © 2026 {SITE.name}
          </p>
          <p className="font-mono text-xs text-text-dim mt-0.5">
            Built with Next.js + TypeScript
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex fixed top-0 left-0 w-[280px] h-screen bg-surface border-r border-outline flex-col z-50 overflow-y-auto">
        <NavContent />
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-surface/95 backdrop-blur-sm border-b border-outline z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-primary" />
          <span className="font-mono text-sm font-bold text-primary">PORTFOLIO_OS</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-text p-1"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/80 z-50"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="lg:hidden fixed top-0 left-0 w-[280px] h-screen bg-surface border-r border-outline z-50 overflow-y-auto"
            >
              <NavContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
