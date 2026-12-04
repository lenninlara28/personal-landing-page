"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Link,
  Mail,
  Briefcase,
  PlayCircle,
  MessageCircle,
  Code2,
  Cpu,
  Layers,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import Image from "next/image";
import profilePic from "../../public/images/profile.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { useTranslation } from "react-i18next";
import type { Translation } from "@/i18n/locales/es";

export default function Portfolio() {
  const { t } = useTranslation();
  const about = t("about") as unknown as Translation["about"];
  const skills = t("skills.items") as unknown as string[];
  const experience = t(
    "experience.jobs",
  ) as unknown as Translation["experience"]["jobs"];
  const projects = t(
    "projects.items",
  ) as unknown as Translation["projects"]["items"];
  const aboutIcons = [
    <Code2 key="code" className="text-indigo-600 dark:text-indigo-400" />,
    <Layers key="layers" className="text-cyan-600 dark:text-cyan-400" />,
    <Cpu key="cpu" className="text-purple-600 dark:text-purple-400" />,
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-indigo-500/30">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-black/5 dark:border-white/5 py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-linear-to-br from-indigo-500 to-cyan-500 flex items-center justify-center font-bold text-indigo-50 shadow-lg shadow-indigo-500/20">
            L
          </div>
          <span className="font-bold tracking-tight text-foreground hidden sm:block">
            Lennin Lara
          </span>
        </div>

        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
            <a
              href="#about"
              className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
            >
              {t("nav.about")}
            </a>
            <a
              href="#skills"
              className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
            >
              {t("nav.skills")}
            </a>
            <a
              href="#experience"
              className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
            >
              {t("nav.experience")}
            </a>
            <a
              href="#projects"
              className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
            >
              {t("nav.projects")}
            </a>
            <a
              href="#contact"
              className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
            >
              {t("nav.contact")}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto space-y-32">
        {/* Hero Section */}
        <section className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
          <motion.div
            className="flex-1 space-y-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeIn}
          >
            <div className="space-y-4">
              <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-semibold tracking-wider uppercase">
                {t("hero.badge")}
              </span>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-tight text-foreground">
                {t("hero.titlePre")}
                <span className="text-gradient">
                  {t("hero.titleHighlight")}
                </span>
              </h1>
              <p className="text-slate-600 dark:text-slate-400 text-lg lg:text-xl leading-relaxed max-w-2xl">
                {t("hero.desc")}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all shadow-lg shadow-indigo-600/20 flex items-center gap-2"
              >
                {t("hero.cta")} <ChevronRight size={18} />
              </a>
              <div className="flex gap-3">
                {[
                  {
                    icon: <Mail size={20} />,
                    label: "Email",
                    href: "mailto:lenninlara28@gmail.com",
                  },
                  {
                    icon: <MessageCircle size={20} />,
                    label: "WhatsApp",
                    href: "https://wa.me/573015699747",
                  },
                  {
                    icon: <Link size={20} />,
                    label: "LinkedIn",
                    href: "https://www.linkedin.com/in/lennin-lara-0b205228b/",
                  },
                  {
                    icon: <Globe size={20} />,
                    label: "GitHub",
                    href: "https://github.com/lenninlara28",
                  },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="px-3 py-3 rounded-xl glass hover:border-indigo-500/50 transition-all text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white flex items-center gap-2 text-sm font-medium"
                  >
                    {social.icon}
                    <span className="hidden lg:inline">{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="flex-1 flex justify-center md:justify-end"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            variants={fadeIn}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-linear-to-br from-indigo-500 to-cyan-500 rounded-full blur-2xl opacity-20 animate-pulse" />
              <div className="relative z-10 w-full h-full rounded-full overflow-hidden glass p-2 border-2 border-indigo-500/20">
                <div className="w-full h-full rounded-full overflow-hidden relative">
                  <Image
                    src={profilePic}
                    alt="Lennin Lara"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Stats / Highlight */}
        <section id="about" className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {about.map((item, i) => (
            <motion.div
              key={i}
              className="p-8 rounded-3xl glass space-y-4 hover:border-white/20 transition-all"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              variants={fadeIn}
            >
              <div className="p-3 rounded-2xl bg-white/5 w-fit">
                {aboutIcons[i]}
              </div>
              <h3 className="text-xl font-bold text-foreground">
                {item.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </section>

        {/* Skills Section */}
        <section id="skills" className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground">
              {t("skills.titlePre")}
              <span className="text-gradient">
                {t("skills.titleHighlight")}
              </span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              {t("skills.desc")}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill, i) => (
              <motion.span
                key={i}
                className="px-6 py-3 rounded-2xl glass text-sm font-medium hover:text-indigo-400 transition-colors"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i % 5}
                variants={fadeIn}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground">
              {t("experience.titlePre")}
              <span className="text-gradient">
                {t("experience.titleHighlight")}
              </span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              {t("experience.desc")}
            </p>
          </div>
          <div className="space-y-6">
            {experience.map((job, i) => (
              <motion.div
                key={job.company}
                className="p-8 rounded-3xl glass space-y-4"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeIn}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 mt-1">
                      <Briefcase size={18} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        {job.url ? (
                          <a
                            href={job.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors inline-flex items-center gap-2"
                          >
                            {job.company} <ExternalLink size={16} />
                          </a>
                        ) : (
                          job.company
                        )}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {job.role}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 whitespace-nowrap">
                    {job.period}
                  </span>
                </div>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {job.points.map((point, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground">
              {t("projects.titlePre")}
              <span className="text-gradient">
                {t("projects.titleHighlight")}
              </span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              {t("projects.desc")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((proj, i) => (
              <motion.div
                key={i}
                className="p-8 rounded-3xl glass border border-indigo-500/20 hover:border-indigo-500/40 transition-all flex flex-col justify-between space-y-6 group"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i % 2}
                variants={fadeIn}
              >
                <div className="space-y-4">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                    {proj.context}
                  </span>
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                    {proj.name}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                    {proj.desc}
                  </p>
                  {proj.url && (
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      {t("projects.visit")} <ExternalLink size={14} />
                    </a>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-black/5 dark:border-white/5">
                  {proj.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Talks Section */}
        <section id="talks" className="space-y-8">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground">
            {t("talks.titlePre")}
            <span className="text-gradient">{t("talks.titleHighlight")}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="https://www.youtube.com/watch?v=YxB9ZMBwaY0&t=768s"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-3xl glass border border-indigo-500/20 hover:border-indigo-500/40 transition-all space-y-3 md:col-span-1"
            >
              <PlayCircle className="text-indigo-600 dark:text-indigo-400" />
              <h3 className="font-bold text-foreground">
                {t("talks.blockchainTalk")}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                2026 · {t("talks.watch")}
              </p>
            </a>
            <div className="p-6 rounded-3xl glass space-y-3">
              <h3 className="font-bold text-foreground">
                Blockchain Summit Latam Colombia
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">2024</p>
            </div>
            <div className="p-6 rounded-3xl glass space-y-3">
              <h3 className="font-bold text-foreground">AWS Summit Bogotá</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">2022</p>
            </div>
          </div>
        </section>

        {/* Footer / CTA */}
        <section
          id="contact"
          className="relative p-12 lg:p-24 rounded-[40px] overflow-hidden bg-linear-to-br from-indigo-600/20 to-cyan-600/20 border border-white/10 text-center space-y-8"
        >
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground">
            {t("contact.titlePre")} <br />
            <span className="text-gradient">{t("contact.titleHighlight")}</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-xl mx-auto">
            {t("contact.desc")}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="mailto:lenninlara28@gmail.com"
              className="px-8 py-4 rounded-2xl bg-white text-black font-bold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
            >
              <Mail size={20} /> {t("contact.email")}
            </a>
            <a
              href="https://wa.me/573015699747"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-2xl bg-[#25D366] text-white font-bold hover:bg-[#20ba5a] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-green-500/20"
            >
              <MessageCircle size={20} /> WhatsApp
            </a>
            <a
              href="https://github.com/lenninlara28"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-2xl glass font-bold hover:border-white/40 transition-colors"
            >
              {t("contact.github")}
            </a>
            <a
              href="https://www.linkedin.com/in/lennin-lara-0b205228b/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-2xl glass font-bold hover:border-white/40 transition-colors"
            >
              LinkedIn
            </a>
          </div>
          <div className="pt-12 border-t border-white/5 text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Lennin Lara. {t("contact.footer")}
          </div>
        </section>
      </main>
    </div>
  );
}
