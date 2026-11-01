"use client";

import { useEffect } from "react";
import { Navbar } from "@/components/ui/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { ProjectPlayground } from "@/components/ui/ProjectPlayground";
import { Patents } from "@/components/sections/Patents";
import { Achievements } from "@/components/sections/Achievements";
import { InteractiveJourneyMap } from "@/components/ui/InteractiveJourneyMap";
import { Experience } from "@/components/sections/Experience";
import { GitHubActivityIntegration } from "@/components/ui/GitHubActivityIntegration";
import { LiveDataDashboard } from "@/components/ui/LiveDataDashboard";
import { TerminalSection } from "@/components/sections/TerminalSection";
import { DynamicResumeSection } from "@/components/ui/DynamicResumeSection";
import { Footer } from "@/components/ui/Footer";

export default function Home() {
  useEffect(() => {
    // Reset scroll to top on initial page load
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="flex min-h-screen flex-col w-full bg-black">
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <ProjectPlayground />
      <InteractiveJourneyMap />
      <Patents />
      <Achievements />
      <Experience />
      <GitHubActivityIntegration />
      <LiveDataDashboard />
      <TerminalSection />
      <DynamicResumeSection />
      <Footer />
    </main>
  );
}
