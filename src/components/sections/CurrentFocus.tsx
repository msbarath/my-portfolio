"use client";

import { motion } from "framer-motion";
import { Hammer, BookOpen, Compass, Briefcase } from "lucide-react";
import { currentFocus } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

const focusCategories = [
  {
    key: "building" as keyof typeof currentFocus,
    label: "Currently Building",
    icon: Hammer,
    color: "#00E5FF",
    description: "Active projects in development",
  },
  {
    key: "learning" as keyof typeof currentFocus,
    label: "Currently Learning",
    icon: BookOpen,
    color: "#3B82F6",
    description: "Skills being actively studied",
  },
  {
    key: "exploring" as keyof typeof currentFocus,
    label: "Currently Exploring",
    icon: Compass,
    color: "#8B5CF6",
    description: "Technologies being researched",
  },
  {
    key: "lookingFor" as keyof typeof currentFocus,
    label: "Looking For",
    icon: Briefcase,
    color: "#F59E0B",
    description: "Open to opportunities",
  },
];

export default function CurrentFocus() {
  return (
    <section id="focus" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full opacity-5 blur-[100px] bg-secondary pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Current Focus"
          title="What I'm"
          highlight="Working On"
          subtitle="My current priorities, learning goals, and opportunities I'm seeking"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {focusCategories.map((cat, i) => {
            const items = currentFocus[cat.key];
            return (
              <Reveal key={cat.key} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="group glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 relative overflow-hidden h-full"
                >
                  {/* Top accent */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5"
                    style={{ background: `linear-gradient(90deg, transparent, ${cat.color}60, transparent)` }}
                  />

                  {/* Glow */}
                  <div
                    className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-2xl pointer-events-none"
                    style={{ background: cat.color }}
                  />

                  {/* Icon */}
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${cat.color}15`, color: cat.color }}
                  >
                    <cat.icon className="w-5 h-5" />
                  </div>

                  {/* Label */}
                  <h3 className="font-semibold text-white text-sm mb-1">{cat.label}</h3>
                  <p className="text-muted text-xs mb-4">{cat.description}</p>

                  {/* Items */}
                  <div className="space-y-2">
                    {items.map((item, j) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 + j * 0.05 }}
                        className="flex items-center gap-2 text-sm"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: cat.color }}
                        />
                        <span className="text-white/80">{item}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Pulse indicator for "Looking For" */}
                  {cat.key === "lookingFor" && (
                    <div className="mt-4 flex items-center gap-2 text-xs font-mono" style={{ color: cat.color }}>
                      <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: cat.color }} />
                      Open to opportunities
                    </div>
                  )}
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
