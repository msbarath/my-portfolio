"use client";

import { motion } from "framer-motion";
import { Code2, Terminal, Star } from "lucide-react";
import { SiGithub, SiLeetcode, SiSkillshare } from "react-icons/si";
import { achievements } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";

const iconMap: Record<string, React.ReactNode> = {
  code: <Code2 className="w-6 h-6" />,
  terminal: <SiLeetcode className="w-6 h-6" />,
  github: <SiGithub className="w-6 h-6" />,
  star: <Star className="w-6 h-6" />,
};

const platformMap: Record<string, string> = {
  code: "SkillRack",
  terminal: "LeetCode",
  github: "GitHub",
  star: "SECE",
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-5 blur-[100px] bg-primary pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-5 blur-[100px] bg-accent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Achievements"
          title="Numbers That"
          highlight="Speak"
          subtitle="Consistent effort reflected in measurable milestones"
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 text-center overflow-hidden"
              >
                {/* Glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${item.color}15, transparent 70%)` }}
                />

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${item.color}15`, color: item.color }}
                >
                  {iconMap[item.icon]}
                </div>

                {/* Platform */}
                <div className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: item.color }}>
                  {platformMap[item.icon]}
                </div>

                {/* Counter */}
                <div className="text-4xl font-bold text-white mb-1 tabular-nums">
                  <Counter end={item.value} suffix={item.suffix} decimal={item.decimal} />
                </div>

                {/* Label */}
                <p className="text-muted text-sm">{item.description}</p>

                {/* Bottom accent */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, transparent, ${item.color}, transparent)` }}
                />
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Coding Profiles */}
        <Reveal delay={0.4}>
          <div className="mt-12 glass rounded-2xl p-8 border border-white/5">
            <h3 className="text-center text-sm font-mono uppercase tracking-widest text-muted mb-6">
              Coding Profiles
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                {
                  name: "SkillRack",
                  icon: <Code2 className="w-4 h-4" />,
                  color: "#00E5FF",
                  href: "https://www.skillrack.com",
                  stat: "1130+ Problems",
                },
                {
                  name: "LeetCode",
                  icon: <SiLeetcode className="w-4 h-4" />,
                  color: "#FFA116",
                  href: "https://leetcode.com",
                  stat: "100+ Problems",
                },
                {
                  name: "GitHub",
                  icon: <SiGithub className="w-4 h-4" />,
                  color: "#ffffff",
                  href: "https://github.com/msbarath",
                  stat: "10+ Repos",
                },
              ].map((profile) => (
                <motion.a
                  key={profile.name}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -3 }}
                  className="flex items-center gap-3 px-5 py-3 rounded-xl glass border border-white/10 hover:border-white/20 transition-all duration-300"
                >
                  <span style={{ color: profile.color }}>{profile.icon}</span>
                  <div>
                    <div className="text-white text-sm font-medium">{profile.name}</div>
                    <div className="text-muted text-xs">{profile.stat}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
