"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Github, ExternalLink, CheckCircle2, Zap } from "lucide-react";
import { projects } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-8deg", "8deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Reveal delay={index * 0.15}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative rounded-2xl cursor-default"
      >
        {/* Gradient border */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"
          style={{ background: `linear-gradient(135deg, ${project.accentColor}40, transparent, ${project.accentColor}20)` }}
        />
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: `linear-gradient(135deg, ${project.accentColor}15, transparent)`, padding: "1px" }}
        />

        <div
          className="relative glass rounded-2xl p-8 border border-white/5 group-hover:border-white/10 transition-all duration-500 overflow-hidden h-full"
          style={{ transform: "translateZ(0)" }}
        >
          {/* Background gradient */}
          <div
            className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-3xl pointer-events-none"
            style={{ background: project.accentColor }}
          />

          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono mb-3 border"
                style={{ color: project.accentColor, borderColor: `${project.accentColor}30`, background: `${project.accentColor}10` }}
              >
                <Zap className="w-3 h-3" />
                {project.featured ? "Featured Project" : "Project"}
              </div>
              <h3 className="text-2xl font-bold text-white group-hover:text-gradient transition-all duration-300">
                {project.title}
              </h3>
            </div>
            <div className="flex gap-2">
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-2.5 rounded-xl glass border border-white/10 text-muted hover:text-white hover:border-white/20 transition-all duration-200"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </motion.a>
              {project.demo && (
                <motion.a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-2.5 rounded-xl glass border border-white/10 text-muted hover:text-white hover:border-white/20 transition-all duration-200"
                  aria-label="Live Demo"
                >
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-muted text-sm leading-relaxed mb-6">{project.description}</p>

          {/* Features */}
          <div className="mb-6">
            <h4 className="text-xs font-mono uppercase tracking-widest text-muted mb-3">Key Features</h4>
            <div className="grid grid-cols-2 gap-2">
              {project.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-xs text-white/70">
                  <CheckCircle2 className="w-3 h-3 flex-shrink-0" style={{ color: project.accentColor }} />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg text-xs font-mono font-medium border transition-all duration-200"
                style={{
                  color: project.accentColor,
                  borderColor: `${project.accentColor}25`,
                  background: `${project.accentColor}08`,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full opacity-5 blur-[100px] bg-secondary pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Projects"
          title="Featured"
          highlight="Work"
          subtitle="Real-world applications built with modern technologies"
        />

        <div className="grid md:grid-cols-2 gap-8" style={{ perspective: "1000px" }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-12 text-center">
            <motion.a
              href="https://github.com/msbarath?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/10 text-muted hover:text-white hover:border-primary/30 glass transition-all duration-300 text-sm font-medium"
            >
              <Github className="w-4 h-4" />
              View All Projects on GitHub
              <ExternalLink className="w-3 h-3" />
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
