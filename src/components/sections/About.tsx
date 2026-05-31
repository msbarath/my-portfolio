"use client";

import { motion } from "framer-motion";
import { GraduationCap, Target, BookOpen, MapPin, Calendar, Award } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

const timelineItems = [
  {
    year: "2024",
    title: "Started B.E Computer Science Engineering",
    description: "Enrolled at Sri Eshwar College of Engineering, Coimbatore",
    icon: GraduationCap,
    color: "#00E5FF",
  },
  {
    year: "2024",
    title: "Began Web Development Journey",
    description: "Started learning HTML, CSS, JavaScript and modern frameworks",
    icon: BookOpen,
    color: "#3B82F6",
  },
  {
    year: "2025",
    title: "Built First Full-Stack Projects",
    description: "Developed FitIntel PWA and FilmLedger MERN application",
    icon: Target,
    color: "#8B5CF6",
  },

];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 blur-[100px] bg-primary pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="About Me"
          title="Crafting the"
          highlight="Future"
          subtitle="A passionate developer on a mission to build impactful digital experiences"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Content */}
          <div className="space-y-6">
            <Reveal delay={0.1}>
              <div className="glass rounded-2xl p-6 border border-white/5 hover:border-primary/20 transition-all duration-300">
                <p className="text-muted leading-relaxed text-base">
                  Computer Science student at Sri Eshwar College of Engineering
                  with a strong interest in modern web development and software
                  engineering. Passionate about building scalable digital
                  products and continuously improving through hands-on projects,
                  problem solving, and exploration of emerging technologies.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="glass rounded-2xl p-6 border border-white/5 hover:border-primary/20 transition-all duration-300">
                <p className="text-muted leading-relaxed text-base">
                  Focused on becoming a Full Stack Engineer with expertise in
                  cloud technologies, backend systems, and modern frontend
                  frameworks. Currently exploring AWS, cloud computing, and
                  scalable architectures to build production-grade applications.
                </p>
              </div>
            </Reveal>

            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  icon: GraduationCap,
                  label: "Degree",
                  value: "B.E CSE",
                  color: "#00E5FF",
                },
                {
                  icon: Award,
                  label: "CGPA",
                  value: "7.76",
                  color: "#F59E0B",
                },
                {
                  icon: Calendar,
                  label: "Graduation",
                  value: "2028",
                  color: "#8B5CF6",
                },
              ].map((item, i) => (
                <Reveal key={item.label} delay={0.3 + i * 0.1}>
                  <motion.div
                    whileHover={{ scale: 1.03, y: -4 }}
                    className="glass rounded-xl p-4 border border-white/5 hover:border-white/10 transition-all duration-300 text-center"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3"
                      style={{ background: `${item.color}15` }}
                    >
                      <item.icon
                        className="w-5 h-5"
                        style={{ color: item.color }}
                      />
                    </div>
                    <div className="text-xs text-muted mb-1">{item.label}</div>
                    <div className="font-bold text-white">{item.value}</div>
                  </motion.div>
                </Reveal>
              ))}
            </div>

            {/* Education Card */}
            <Reveal delay={0.5}>
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="glass rounded-2xl p-6 border border-primary/10 hover:border-primary/30 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-5 blur-2xl bg-primary" />
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-primary font-mono uppercase tracking-widest mb-1">
                      Education
                    </div>
                    <h3 className="font-bold text-white text-base mb-1">
                      B.E Computer Science Engineering
                    </h3>
                    <p className="text-muted text-sm mb-2">
                      Sri Eshwar College Of Engineering
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-mono">
                        2024 – 2028
                      </span>
                      <span className="px-2 py-1 rounded-md bg-yellow-500/10 text-yellow-400 text-xs font-mono">
                        CGPA: 7.76
                      </span>
                      <span className="px-2 py-1 rounded-md bg-white/5 text-muted text-xs font-mono flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> Coimbatore
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          </div>

          {/* Right - Timeline */}
          <div>
            <Reveal delay={0.2}>
              <h3 className="text-lg font-semibold text-white mb-8 flex items-center gap-2">
                <span className="w-1 h-6 rounded-full bg-gradient-to-b from-primary to-accent" />
                Learning Journey
              </h3>
            </Reveal>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-accent/30 to-transparent" />

              <div className="space-y-8">
                {timelineItems.map((item, i) => (
                  <Reveal key={i} delay={0.3 + i * 0.15}>
                    <motion.div
                      whileHover={{ x: 4 }}
                      className="flex gap-6 relative"
                    >
                      {/* Icon */}
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2"
                        style={{
                          background: `${item.color}15`,
                          borderColor: `${item.color}40`,
                        }}
                      >
                        <item.icon
                          className="w-4 h-4"
                          style={{ color: item.color }}
                        />
                      </div>

                      {/* Content */}
                      <div className="glass rounded-xl p-4 flex-1 border border-white/5 hover:border-white/10 transition-all duration-300">
                        <div
                          className="text-xs font-mono mb-1"
                          style={{ color: item.color }}
                        >
                          {item.year}
                        </div>
                        <h4 className="font-semibold text-white text-sm mb-1">
                          {item.title}
                        </h4>
                        <p className="text-muted text-xs leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
