"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { SiGit, SiUdemy } from "react-icons/si";
import { certifications } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

const issuerIcons: Record<string, React.ReactNode> = {
  LetsUpgrade: <SiGit className="w-4 h-4" />,
  Udemy: <SiUdemy className="w-4 h-4" />,
  "IIT Bombay Spoken Tutorial": <Award className="w-4 h-4" />,
};

const issuerColors: Record<string, string> = {
  LetsUpgrade: "#F05032",
  Udemy: "#A435F0",
  "IIT Bombay Spoken Tutorial": "#00E5FF",
};

const certColors = ["#F05032", "#007396", "#A435F0", "#00E5FF"];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 blur-[100px] bg-accent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Certifications"
          title="Verified"
          highlight="Learning"
          subtitle="Credentials earned through dedicated study and practice"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, i) => {
            const color = certColors[i];
            const issuerColor = issuerColors[cert.issuer] ?? color;
            return (
              <Reveal key={cert.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 relative overflow-hidden h-full flex flex-col"
                >
                  {/* Top glow */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 opacity-60"
                    style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
                  />

                  {/* Background glow */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-2xl pointer-events-none"
                    style={{ background: color }}
                  />

                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                    style={{ background: `${color}15`, color }}
                  >
                    <Award className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="font-semibold text-white text-sm leading-snug mb-3 flex-1">
                    {cert.title}
                  </h3>

                  {/* Issuer */}
                  <div
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border mt-auto"
                    style={{
                      color: issuerColor,
                      borderColor: `${issuerColor}25`,
                      background: `${issuerColor}08`,
                    }}
                  >
                    {issuerIcons[cert.issuer] ?? <Award className="w-3 h-3" />}
                    {cert.issuer}
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
