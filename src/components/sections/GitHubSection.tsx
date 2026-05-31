"use client";

import { motion } from "framer-motion";
import { Github, Star, GitFork, ExternalLink, Code2 } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { siteConfig, projects } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

const githubStats = [
  { label: "Repositories", value: "10+", icon: Code2, color: "#00E5FF" },
  { label: "Contributions", value: "Active", icon: GitFork, color: "#3B82F6" },
  { label: "Stars", value: "Growing", icon: Star, color: "#F59E0B" },
];

export default function GitHubSection() {
  return (
    <section id="github" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 blur-[100px] bg-primary pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="GitHub"
          title="Open Source"
          highlight="Activity"
          subtitle="Consistent contributions and public projects on GitHub"
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Stats */}
          <div className="lg:col-span-1 space-y-4">
            {githubStats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.1}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className="glass rounded-xl p-5 border border-white/5 hover:border-white/10 transition-all duration-300 flex items-center gap-4"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${stat.color}15`, color: stat.color }}
                  >
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-white">{stat.value}</div>
                    <div className="text-muted text-sm">{stat.label}</div>
                  </div>
                </motion.div>
              </Reveal>
            ))}

            <Reveal delay={0.3}>
              <motion.a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, y: -2 }}
                className="flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 text-primary font-medium text-sm hover:border-primary/40 transition-all duration-300"
              >
                <SiGithub className="w-4 h-4" />
                View GitHub Profile
                <ExternalLink className="w-3 h-3" />
              </motion.a>
            </Reveal>
          </div>

          {/* GitHub Stats Image */}
          <div className="lg:col-span-2 space-y-4">
            <Reveal delay={0.2}>
              <div className="glass rounded-2xl p-6 border border-white/5 overflow-hidden">
                <div className="flex items-center gap-3 mb-4">
                  <SiGithub className="w-5 h-5 text-white" />
                  <span className="font-semibold text-white">@{siteConfig.githubUsername}</span>
                  <span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 text-xs border border-green-500/20">
                    Active
                  </span>
                </div>
                <div className="rounded-xl overflow-hidden bg-background/50">
                  <img
                    src="/github-stats-1.png"
                    alt="GitHub Stats"
                    className="w-full rounded-xl"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="glass rounded-2xl p-6 border border-white/5 overflow-hidden">
                <h3 className="text-sm font-mono uppercase tracking-widest text-muted mb-4">
                  Pinned Projects
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {projects.map((project) => (
                    <motion.a
                      key={project.id}
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02, y: -2 }}
                      className="p-4 rounded-xl bg-white/3 border border-white/5 hover:border-white/10 transition-all duration-300 group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Code2 className="w-4 h-4 text-primary" />
                          <span className="font-medium text-white text-sm group-hover:text-primary transition-colors">
                            {project.title}
                          </span>
                        </div>
                        <ExternalLink className="w-3 h-3 text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p className="text-muted text-xs leading-relaxed line-clamp-2 mb-3">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {project.tech.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded text-xs font-mono"
                            style={{ color: project.accentColor, background: `${project.accentColor}10` }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
