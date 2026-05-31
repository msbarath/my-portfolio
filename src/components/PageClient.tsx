"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";

const Skills = dynamic(() => import("@/components/sections/Skills"), { ssr: false });
const Projects = dynamic(() => import("@/components/sections/Projects"), { ssr: false });
const Achievements = dynamic(() => import("@/components/sections/Achievements"), { ssr: false });
const Certifications = dynamic(() => import("@/components/sections/Certifications"), { ssr: false });
const CurrentFocus = dynamic(() => import("@/components/sections/CurrentFocus"), { ssr: false });
const GitHubSection = dynamic(() => import("@/components/sections/GitHubSection"), { ssr: false });
const Contact = dynamic(() => import("@/components/sections/Contact"), { ssr: false });
const Footer = dynamic(() => import("@/components/sections/Footer"), { ssr: false });
const ParticleField = dynamic(() => import("@/components/ui/ParticleField"), { ssr: false });

export default function PageClient() {
  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      <ParticleField />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Certifications />
      <CurrentFocus />
      <GitHubSection />
      <Contact />
      <Footer />
    </main>
  );
}
