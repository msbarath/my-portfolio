"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Code2 } from "lucide-react";
import { siteConfig, navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Code2 className="w-4 h-4 text-background" />
              </div>
              <span className="font-bold text-white">
                <span className="text-primary">B</span>arath<span className="text-primary">.</span>
              </span>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              CS Student building modern digital experiences with passion and precision.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-muted mb-4">Navigation</h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => {
                    if (link.href === "#") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
                    document.getElementById(link.href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-left text-sm text-muted hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-muted mb-4">Connect</h4>
            <div className="space-y-2">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 text-sm text-muted hover:text-white transition-colors duration-200"
              >
                <Mail className="w-3.5 h-3.5 text-primary" />
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted hover:text-white transition-colors duration-200"
              >
                <Linkedin className="w-3.5 h-3.5 text-secondary" />
                LinkedIn Profile
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted hover:text-white transition-colors duration-200"
              >
                <Github className="w-3.5 h-3.5 text-accent" />
                GitHub Profile
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted text-xs">
            © 2026 Barath Kumar M S
          </p>
          <div className="flex items-center gap-3">
            {[
              { icon: Github, href: siteConfig.github, label: "GitHub", color: "#ffffff" },
              { icon: Linkedin, href: siteConfig.linkedin, label: "LinkedIn", color: "#0A66C2" },
              { icon: Mail, href: `mailto:${siteConfig.email}`, label: "Email", color: "#00E5FF" },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                whileHover={{ scale: 1.15, y: -2 }}
                className="p-2 rounded-lg glass border border-white/10 text-muted hover:text-white hover:border-white/20 transition-all duration-200"
                aria-label={social.label}
              >
                <social.icon className="w-3.5 h-3.5" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
