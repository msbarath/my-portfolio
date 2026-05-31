"use client";

import { motion } from "framer-motion";
import { skills, currentlyLearning } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import {
  SiHtml5, SiCss, SiJavascript, SiC, SiCplusplus,
  SiMongodb, SiMysql, SiGithub,
  SiFigma, SiCanva, SiNextdotjs, SiPython,
} from "react-icons/si";
import { Database, Wrench, Code2, Layers, Sparkles } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  HTML: <SiHtml5 className="w-5 h-5" style={{ color: "#E34F26" }} />,
  CSS: <SiCss className="w-5 h-5" style={{ color: "#1572B6" }} />,
  JavaScript: <SiJavascript className="w-5 h-5" style={{ color: "#F7DF1E" }} />,
  C: <SiC className="w-5 h-5" style={{ color: "#A8B9CC" }} />,
  "C++": <SiCplusplus className="w-5 h-5" style={{ color: "#00599C" }} />,
  Python: <SiPython className="w-5 h-5" style={{ color: "#3776AB" }} />,
  DSA: <Code2 className="w-5 h-5" style={{ color: "#00E5FF" }} />,
  MongoDB: <SiMongodb className="w-5 h-5" style={{ color: "#47A248" }} />,
  Turso: <Database className="w-5 h-5" style={{ color: "#4FF8D2" }} />,
  MySQL: <SiMysql className="w-5 h-5" style={{ color: "#4479A1" }} />,
  GitHub: <SiGithub className="w-5 h-5" style={{ color: "#ffffff" }} />,
  "VS Code": <Code2 className="w-5 h-5" style={{ color: "#007ACC" }} />,
  Figma: <SiFigma className="w-5 h-5" style={{ color: "#F24E1E" }} />,
  CapCut: <Wrench className="w-5 h-5" style={{ color: "#00E5FF" }} />,
  InShot: <Wrench className="w-5 h-5" style={{ color: "#8B5CF6" }} />,
  Canva: <SiCanva className="w-5 h-5" style={{ color: "#00C4CC" }} />,
};

const categoryIcons: Record<string, React.ReactNode> = {
  Frontend: <Layers className="w-4 h-4" />,
  Programming: <Code2 className="w-4 h-4" />,
  Databases: <Database className="w-4 h-4" />,
  Tools: <Wrench className="w-4 h-4" />,
};

const categoryColors: Record<string, string> = {
  Frontend: "#00E5FF",
  Programming: "#3B82F6",
  Databases: "#8B5CF6",
  Tools: "#F59E0B",
};

const learningIcons: Record<string, React.ReactNode> = {
  "Full Stack Development": <SiNextdotjs className="w-4 h-4" />,
  AWS: <Sparkles className="w-4 h-4" />,
  "Cloud Computing": <Sparkles className="w-4 h-4" />,
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-5 blur-[100px] bg-accent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Skills"
          title="Technical"
          highlight="Arsenal"
          subtitle="Technologies and tools I use to build modern digital experiences"
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
          {Object.entries(skills).map(([category, items], catIdx) => {
            const color = categoryColors[category];
            return (
              <Reveal key={category} delay={catIdx * 0.1}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.01 }}
                  className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 h-full"
                  style={{ "--cat-color": color } as React.CSSProperties}
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ background: `${color}15`, color }}
                    >
                      {categoryIcons[category]}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-sm">{category}</h3>
                      <p className="text-muted text-xs">{items.length} skills</p>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="space-y-4">
                    {items.map((skill, i) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: catIdx * 0.1 + i * 0.05 }}
                      >
                        <div className="flex items-center gap-2">
                          {iconMap[skill.name]}
                          <span className="text-sm text-white/80 font-medium">{skill.name}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        {/* Currently Learning */}
        <Reveal delay={0.4}>
          <div className="glass rounded-2xl p-8 border border-primary/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-5 blur-3xl bg-primary pointer-events-none" />
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Currently Learning</h3>
                <p className="text-muted text-xs">Expanding my skill set</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {currentlyLearning.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass border border-primary/20 text-primary text-sm font-medium"
                >
                  {learningIcons[item] ?? <Sparkles className="w-4 h-4" />}
                  {item}
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
