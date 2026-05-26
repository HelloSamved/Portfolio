"use client";

import { useState, useEffect, useCallback } from "react";
import Sidebar from "@/components/Sidebar";
import HomeSection from "@/components/sections/HomeSection";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import AISystemsSection from "@/components/sections/AISystemsSection";
import AnalyticsSection from "@/components/sections/AnalyticsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ResearchSection from "@/components/sections/ResearchSection";
import ContactSection from "@/components/sections/ContactSection";
import { NAV_ITEMS } from "@/lib/constants";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  const handleNavigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((e) => e.isIntersecting);
        if (visibleEntries.length > 0) {
          // Pick the one with the highest intersection ratio
          const mostVisible = visibleEntries.reduce((prev, curr) =>
            curr.intersectionRatio > prev.intersectionRatio ? curr : prev
          );
          setActiveSection(mostVisible.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Content */}
      <main className="flex-1 lg:ml-[280px]">
        <div className="max-w-5xl mx-auto px-6 md:px-10 lg:px-16 pt-14 lg:pt-0">
          <HomeSection onNavigate={handleNavigate} />
          <div className="border-t border-outline" />
          <AboutSection />
          <div className="border-t border-outline" />
          <ProjectsSection />
          <div className="border-t border-outline" />
          <AISystemsSection />
          <div className="border-t border-outline" />
          <AnalyticsSection />
          <div className="border-t border-outline" />
          <SkillsSection />
          <div className="border-t border-outline" />
          <ResearchSection />
          <div className="border-t border-outline" />
          <ContactSection />
        </div>
      </main>
    </div>
  );
}
