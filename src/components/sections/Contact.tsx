"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { siteConfig } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    color: "#00E5FF",
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone}`,
    color: "#3B82F6",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Coimbatore, Tamil Nadu",
    href: null,
    color: "#8B5CF6",
  },
];

const socialLinks = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: siteConfig.linkedin,
    color: "#0A66C2",
  },
  {
    icon: Github,
    label: "GitHub",
    href: siteConfig.github,
    color: "#ffffff",
  },
];

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim() || form.name.trim().length < 2) errors.name = "Name must be at least 2 characters";
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = "Enter a valid email address";
  if (!form.subject.trim() || form.subject.trim().length < 3) errors.subject = "Subject must be at least 3 characters";
  if (!form.message.trim() || form.message.trim().length < 10) errors.message = "Message must be at least 10 characters";
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const inputClass = (field: keyof FormErrors) =>
    cn(
      "w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-muted text-sm transition-all duration-200 outline-none focus:ring-2 focus:ring-primary/30",
      errors[field]
        ? "border-red-500/50 focus:border-red-500"
        : "border-white/10 focus:border-primary/50 hover:border-white/20"
    );

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-5 blur-[100px] bg-primary pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 blur-[100px] bg-accent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Contact"
          title="Let's"
          highlight="Connect"
          subtitle="Have a project in mind or want to discuss opportunities? I'd love to hear from you."
        />

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left - Info */}
          <div className="lg:col-span-2 space-y-6">
            <Reveal delay={0.1}>
              <div className="glass rounded-2xl p-6 border border-white/5">
                <h3 className="font-semibold text-white mb-2">Get in Touch</h3>
                <p className="text-muted text-sm leading-relaxed">
                  I'm currently open to frontend and full-stack internship opportunities. Whether you have a question or just want to say hi, my inbox is always open.
                </p>
              </div>
            </Reveal>

            <div className="space-y-3">
              {contactInfo.map((info, i) => (
                <Reveal key={info.label} delay={0.2 + i * 0.1}>
                  <motion.div whileHover={{ x: 4 }}>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="flex items-center gap-4 p-4 rounded-xl glass border border-white/5 hover:border-white/10 transition-all duration-300 group"
                      >
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                          style={{ background: `${info.color}15`, color: info.color }}
                        >
                          <info.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs text-muted">{info.label}</div>
                          <div className="text-white text-sm font-medium">{info.value}</div>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 p-4 rounded-xl glass border border-white/5">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ background: `${info.color}15`, color: info.color }}
                        >
                          <info.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs text-muted">{info.label}</div>
                          <div className="text-white text-sm font-medium">{info.value}</div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.5}>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -3 }}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl glass border border-white/10 hover:border-white/20 text-muted hover:text-white transition-all duration-300 text-sm"
                    style={{ "--hover-color": social.color } as React.CSSProperties}
                  >
                    <social.icon className="w-4 h-4" style={{ color: social.color }} />
                    {social.label}
                  </motion.a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right - Form */}
          <div className="lg:col-span-3">
            <Reveal delay={0.2}>
              <div className="glass rounded-2xl p-8 border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-5 blur-3xl bg-primary pointer-events-none" />

                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex flex-col items-center justify-center py-16 text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-4">
                        <CheckCircle2 className="w-8 h-8 text-green-400" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                      <p className="text-muted text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                      noValidate
                    >
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-medium text-muted mb-2">
                            Your Name <span className="text-red-400">*</span>
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your Name"
                            className={inputClass("name")}
                            autoComplete="name"
                          />
                          {errors.name && (
                            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" /> {errors.name}
                            </p>
                          )}
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-muted mb-2">
                            Email Address <span className="text-red-400">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Your Email Address"
                            className={inputClass("email")}
                            autoComplete="email"
                          />
                          {errors.email && (
                            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" /> {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-muted mb-2">
                          Subject <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          placeholder="Internship Opportunity / Project Collaboration"
                          className={inputClass("subject")}
                        />
                        {errors.subject && (
                          <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.subject}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-muted mb-2">
                          Message <span className="text-red-400">*</span>
                        </label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Tell me about your project or opportunity..."
                          rows={5}
                          className={cn(inputClass("message"), "resize-none")}
                        />
                        {errors.message && (
                          <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.message}
                          </p>
                        )}
                      </div>

                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                    >
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      Something went wrong. Please try again or email me directly.
                    </motion.div>
                  )}
                  <MagneticButton
                        type="submit"
                        variant="primary"
                        size="lg"
                        disabled={status === "loading"}
                        className="w-full justify-center"
                      >
                        {status === "loading" ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Send Message
                          </>
                        )}
                      </MagneticButton>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
