import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  EXPERIENCE,
  LANGUAGES,
  PROJECTS,
  ProjectItem,
  SERVICES,
  SITE_CONFIG,
  SKILLS,
  STACK_MARQUEE,
  TESTIMONIALS,
} from './data/portfolioData';
import { useTheme } from './context/ThemeContext';
import { InteractiveCharacter } from './components/InteractiveCharacter';
import { ProjectArtwork } from './components/ProjectArtwork';
import { ProjectModal } from './components/ProjectModal';
import { PricingCards } from './components/PricingCards';
import { FaqAccordion } from './components/FaqAccordion';
import { CoffeeRushGame } from './components/CoffeeRushGame';
import { sound } from './utils/sound';

export function App() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const [soundOn, setSoundOn] = useState<boolean>(() => sound.isEnabled());
  const [activeProjectIndex, setActiveProjectIndex] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Contact form state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formTopic, setFormTopic] = useState(SERVICES[0].title);
  const [formMessage, setFormMessage] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toggleSound = () => {
    const next = !soundOn;
    sound.setEnabled(next);
    setSoundOn(next);
  };

  const handleThemeToggle = () => {
    sound.playClick();
    toggleTheme();
  };

  const scrollToSection = (id: string) => {
    sound.playClick();
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectTopicAndScroll = (topic: string) => {
    setFormTopic(topic);
    scrollToSection('contact');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) return;
    sound.playSuccess();
    setToastMessage(`Thanks ${formName.trim()}! Your message about ${formTopic} has been noted.`);
    setFormName('');
    setFormEmail('');
    setFormMessage('');
    window.setTimeout(() => setToastMessage(null), 5000);
  };

  const activeCounter = String(activeProjectIndex + 1).padStart(2, '0');
  const totalCounter = String(PROJECTS.length).padStart(2, '0');

  return (
    <div className="relative min-h-screen bg-[#F7F5F0] text-[#141414] transition-colors duration-300 dark:bg-[#0D0F12] dark:text-[#F5F5F7]">
      <div className="grain-overlay" aria-hidden="true" />

      {/* 1. Sticky Minimal Header */}
      <header className="sticky top-0 z-30 border-b border-[#141414]/10 bg-[#F7F5F0]/85 backdrop-blur-md transition-colors duration-300 dark:border-white/12 dark:bg-[#0D0F12]/85">
        <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between gap-3 px-5 sm:px-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="font-display text-2xl font-bold tracking-tight text-[#141414] transition hover:text-[#FF5A36] dark:text-[#F5F5F7]"
          >
            {SITE_CONFIG.brandName}
            <span className="text-[#FF5A36]">.</span>
          </a>

          {/* Center Pill Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-[#141414]/10 bg-white/80 p-1.5 shadow-sm md:flex dark:border-white/12 dark:bg-[#15181E]/90"
          >
            {[
              { label: 'Home', id: 'home' },
              { label: 'Projects', id: 'projects' },
              { label: 'About me', id: 'about' },
              { label: 'Contact', id: 'contact' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium text-[#141414]/80 transition hover:bg-[#141414] hover:text-[#F7F5F0] dark:text-[#F5F5F7]/80 dark:hover:bg-white dark:hover:text-[#141414]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={handleThemeToggle}
              aria-label={resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#141414]/15 bg-white text-[#141414] transition hover:border-[#FF5A36] hover:text-[#FF5A36] dark:border-white/15 dark:bg-[#15181E] dark:text-[#F5F5F7] dark:hover:border-[#FF5A36]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={resolvedTheme}
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center justify-center"
                >
                  {resolvedTheme === 'dark' ? (
                    <Sun className="h-4 w-4 text-[#FFD166]" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundOn}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-2 font-mono text-[11px] font-semibold tracking-wider transition ${
                soundOn
                  ? 'border-[#FF5A36] bg-[#FF5A36]/10 text-[#FF5A36]'
                  : 'border-[#141414]/15 bg-white text-[#666666] hover:border-[#141414]/30 hover:text-[#141414] dark:border-white/15 dark:bg-[#15181E] dark:text-[#A0A6B2] dark:hover:text-[#F5F5F7]'
              }`}
            >
              {soundOn ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">{soundOn ? 'SOUND ON' : 'SOUND OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full bg-[#141414] px-5 py-2.5 text-sm font-semibold text-[#F7F5F0] transition hover:bg-[#FF5A36] sm:inline-flex dark:bg-white dark:text-[#141414] dark:hover:bg-[#FF5A36] dark:hover:text-white"
            >
              <span>Say hello</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen((v) => !v);
              }}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#141414]/15 bg-white text-[#141414] md:hidden dark:border-white/15 dark:bg-[#15181E] dark:text-[#F5F5F7]"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-[#141414]/10 bg-[#F7F5F0] px-5 py-4 md:hidden dark:border-white/10 dark:bg-[#0D0F12]"
            >
              <div className="flex flex-col gap-2">
                {[
                  { label: 'Home', id: 'home' },
                  { label: 'Projects', id: 'projects' },
                  { label: 'About me', id: 'about' },
                  { label: 'Contact', id: 'contact' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="cursor-pointer rounded-xl px-4 py-2.5 text-left text-base font-medium hover:bg-[#141414]/5 dark:hover:bg-white/5"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* 2. Hero Section with Interactive Character */}
        <section
          id="home"
          className="relative mx-auto max-w-[1360px] px-5 pt-12 pb-16 sm:px-8 sm:pt-20 sm:pb-24"
        >
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#141414]/12 bg-white px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#666666] dark:border-white/12 dark:bg-[#15181E] dark:text-[#A0A6B2]">
                <span className="h-2 w-2 rounded-full bg-[#FF5A36]" />
                {SITE_CONFIG.heroMicroLabel}
              </span>

              <h1 className="mt-6 font-display text-4xl font-bold tracking-[-0.04em] sm:text-6xl lg:text-[76px] lg:leading-[1.0]">
                {SITE_CONFIG.heroHeadline}
                <span className="text-[#FF5A36]">.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#666666] sm:text-xl dark:text-[#A0A6B2]">
                {SITE_CONFIG.heroSubtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => scrollToSection('projects')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141414] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#F7F5F0] transition hover:bg-[#FF5A36] dark:bg-white dark:text-[#141414] dark:hover:bg-[#FF5A36] dark:hover:text-white"
                >
                  <span>PORTFOLIO</span>
                  <ArrowDown className="h-4 w-4" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#141414]/20 bg-white px-7 py-3.5 text-sm font-semibold text-[#141414] transition hover:border-[#141414] dark:border-white/15 dark:bg-[#15181E] dark:text-[#F5F5F7] dark:hover:border-white/40"
                >
                  <span>Say hello</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex justify-center lg:col-span-5"
            >
              <InteractiveCharacter />
            </motion.div>
          </div>

          <div className="mt-14 flex items-center justify-center">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex cursor-pointer flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-[#666666] transition hover:text-[#141414] dark:text-[#A0A6B2] dark:hover:text-[#F5F5F7]"
            >
              <span>SCROLL</span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="h-4 w-4" />
              </motion.span>
            </button>
          </div>
        </section>

        {/* 3. Trusted By / Stack Marquee */}
        <section
          aria-label="Core technology stack"
          className="overflow-hidden border-y border-[#141414]/10 bg-white/60 py-6 dark:border-white/10 dark:bg-[#15181E]/60"
        >
          <div className="animate-marquee items-center">
            {[...STACK_MARQUEE, ...STACK_MARQUEE].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-10 px-6 sm:px-10"
              >
                <span className="font-display text-xl font-bold tracking-tight text-[#141414]/80 transition hover:text-[#FF5A36] sm:text-2xl dark:text-[#F5F5F7]/80 dark:hover:text-[#FF5A36]">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A36]/70" />
              </div>
            ))}
          </div>
        </section>

        {/* 4. Selected Works */}
        <section
          id="projects"
          className="mx-auto max-w-[1360px] px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#141414]/10 pb-6 dark:border-white/10">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#FF5A36]">
                Selected Works
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Featured Projects
              </h2>
            </div>
            <div className="rounded-full border border-[#141414]/15 bg-white px-4 py-2 font-mono text-xs font-semibold dark:border-white/15 dark:bg-[#15181E]">
              {activeCounter} / {totalCounter}
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                onMouseEnter={() => {
                  setActiveProjectIndex(index);
                  sound.playHover();
                }}
                onClick={() => {
                  sound.playClick();
                  setSelectedProject(project);
                }}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-[26px] border border-[#141414]/10 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(20,20,20,0.09)] dark:border-white/12 dark:bg-[#15181E] dark:hover:shadow-[0_24px_50px_rgba(0,0,0,0.45)]"
              >
                <div className="relative h-56 w-full overflow-hidden sm:h-64">
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                    <ProjectArtwork project={project} />
                  </div>

                  {/* Live badge */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 font-mono text-[11px] font-bold text-emerald-300 backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {project.status}
                    </span>
                  </div>

                  {/* Hover badge */}
                  <div className="pointer-events-none absolute top-4 right-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F7F5F0] px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#141414] shadow-md">
                      VIEW PROJECT <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-[#666666] dark:text-[#A0A6B2]">
                      <span>{project.index}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight transition-colors group-hover:text-[#FF5A36]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#666666] dark:text-[#A0A6B2]">
                      {project.summary}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {project.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2 text-xs text-[#141414]/85 sm:text-sm dark:text-[#F5F5F7]/85"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5A36]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#141414]/10 bg-[#F7F5F0] px-3 py-1 font-mono text-[11px] font-medium dark:border-white/10 dark:bg-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#141414]/10 pt-5 dark:border-white/10"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sound.playClick()}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-4 py-2 font-mono text-xs font-bold text-[#F7F5F0] transition hover:bg-[#FF5A36] dark:bg-white dark:text-[#141414] dark:hover:bg-[#FF5A36] dark:hover:text-white"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sound.playClick()}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-[#F7F5F0] px-4 py-2 font-mono text-xs font-bold text-[#141414] transition hover:border-[#141414] dark:border-white/15 dark:bg-white/5 dark:text-[#F5F5F7] dark:hover:border-white/40"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setSelectedProject(PROJECTS[0]);
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#141414]/20 bg-white px-7 py-3.5 text-sm font-semibold text-[#141414] transition hover:bg-[#141414] hover:text-[#F7F5F0] dark:border-white/15 dark:bg-[#15181E] dark:text-[#F5F5F7] dark:hover:bg-white dark:hover:text-[#141414]"
            >
              <span>All projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* 5. Services Section */}
        <section
          id="services"
          className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#141414]/10 pb-6 dark:border-white/10">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#FF5A36]">
                Capabilities
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Services
              </h2>
            </div>
            <div className="rounded-full border border-[#141414]/15 bg-white px-4 py-2 font-mono text-xs font-semibold dark:border-white/15 dark:bg-[#15181E]">
              01 / 05
            </div>
          </div>

          <div className="divide-y divide-[#141414]/10 rounded-[26px] border border-[#141414]/10 bg-white px-5 sm:px-8 dark:divide-white/10 dark:border-white/12 dark:bg-[#15181E]">
            {SERVICES.map((service) => (
              <div
                key={service.index}
                className="group flex flex-col justify-between gap-4 py-6 transition-colors sm:flex-row sm:items-center sm:py-7"
              >
                <div className="flex items-start gap-4 sm:items-center sm:gap-7">
                  <span className="font-mono text-sm font-semibold text-[#FF5A36]">
                    {service.index}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#666666] dark:text-[#A0A6B2]">
                      {service.tags.join(' · ')}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectTopicAndScroll(service.title)}
                  className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-[#141414]/15 bg-[#F7F5F0] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#141414] transition group-hover:border-[#FF5A36] group-hover:bg-[#FF5A36] group-hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-[#F5F5F7]"
                >
                  <span>LET’S TALK</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Mid-section callout banner */}
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[26px] bg-[#161616] p-8 text-[#F7F5F0] sm:flex-row sm:items-center sm:p-10 dark:border dark:border-white/12 dark:bg-[#15181E]">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#FF5A36]">
                Available for internships &amp; collaborations
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Let’s make something fun.
              </h3>
            </div>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              onClick={() => sound.playClick()}
              className="inline-flex items-center gap-2 rounded-full bg-[#F7F5F0] px-6 py-3.5 font-mono text-xs font-bold text-[#141414] transition hover:bg-[#FF5A36] hover:text-white"
            >
              <Mail className="h-4 w-4" />
              <span>{SITE_CONFIG.email}</span>
            </a>
          </div>
        </section>

        {/* 6. Résumé, Skills & Education */}
        <section
          id="about"
          className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mb-12 border-b border-[#141414]/10 pb-6 dark:border-white/10">
            <p className="font-mono text-xs uppercase tracking-widest text-[#FF5A36]">
              Background
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Résumé, Skills &amp; Education
            </h2>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Education & Training Timeline */}
            <div className="space-y-6 lg:col-span-7">
              {EXPERIENCE.map((item) => (
                <div
                  key={item.role}
                  className="rounded-[22px] border border-[#141414]/10 bg-white p-6 sm:p-7 dark:border-white/12 dark:bg-[#15181E]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FF5A36]">
                      {item.period}
                    </span>
                    <span className="font-mono text-xs text-[#666666] dark:text-[#A0A6B2]">
                      {item.institution}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight sm:text-2xl">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#666666] dark:text-[#A0A6B2]">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>

            {/* Skills & Languages */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="rounded-[22px] border border-[#141414]/10 bg-white p-6 sm:p-7 dark:border-white/12 dark:bg-[#15181E]">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#666666] dark:text-[#A0A6B2]">
                  Technical Skills
                </h3>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#141414]/12 bg-[#F7F5F0] px-4 py-2 text-sm font-medium dark:border-white/12 dark:bg-white/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[22px] border border-[#141414]/10 bg-white p-6 sm:p-7 dark:border-white/12 dark:bg-[#15181E]">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#666666] dark:text-[#A0A6B2]">
                  Languages
                </h3>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {LANGUAGES.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full border border-[#141414]/12 bg-[#F7F5F0] px-4 py-2 font-mono text-xs font-semibold dark:border-white/12 dark:bg-white/5"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Testimonials ("Kind words") */}
        <section className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 sm:py-24">
          <div className="mb-12 border-b border-[#141414]/10 pb-6 dark:border-white/10">
            <p className="font-mono text-xs uppercase tracking-widest text-[#FF5A36]">
              Testimonials
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Kind words
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-[24px] border border-[#141414]/10 bg-white p-7 dark:border-white/12 dark:bg-[#15181E]"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#F7F5F0] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#666666] dark:bg-white/5 dark:text-[#A0A6B2]">
                    {t.sampleLabel}
                  </span>
                  <p className="mt-4 text-base leading-relaxed text-[#141414]/85 dark:text-[#F5F5F7]/85">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-7 flex items-center gap-3.5 border-t border-[#141414]/10 pt-5 dark:border-white/10">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#141414] font-mono text-xs font-bold text-[#F7F5F0] dark:bg-[#FF5A36] dark:text-white">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold">{t.name}</p>
                    <p className="text-xs text-[#666666] dark:text-[#A0A6B2]">
                      {t.role} · {t.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Work With Me — Pricing Section */}
        <section
          id="pricing"
          className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#FF5A36]">
              Work With Me
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Flexible plans.
            </h2>
            <p className="mt-3 text-base text-[#666666] dark:text-[#A0A6B2]">
              Available for software engineering internships, creative collaborations,
              and freelance full-stack web projects.
            </p>
          </div>

          <PricingCards
            onSelectPlan={(planName) =>
              handleSelectTopicAndScroll(`${planName} Plan`)
            }
          />
        </section>

        {/* 9. FAQs ("Quick answers") */}
        <section className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 sm:py-24">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-[#FF5A36]">
              FAQs
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Quick answers
            </h2>
          </div>

          <FaqAccordion />
        </section>

        {/* 10. Playable 30-Second Mini-Game: "Coffee Rush" */}
        <section
          id="game"
          className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#FF5A36]">
              Mini-Game Break
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Coffee Rush
            </h2>
            <p className="mt-3 text-base text-[#666666] dark:text-[#A0A6B2]">
              Keep Karim caffeinated before the deadline. Catch the coffee and the
              big ideas — and dodge those last-minute client revisions.
            </p>
          </div>

          <CoffeeRushGame />
        </section>

        {/* 11. Contact & Footer */}
        <section
          id="contact"
          className="mx-auto max-w-[1360px] px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28"
        >
          <div className="grid gap-10 rounded-[28px] border border-[#141414]/10 bg-white p-7 sm:p-12 lg:grid-cols-12 dark:border-white/12 dark:bg-[#15181E]">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#FF5A36]">
                  Contact
                </p>
                <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                  Have something in mind? Let's Connect.
                </h2>
                <p className="mt-4 text-base text-[#666666] dark:text-[#A0A6B2]">
                  I'm open to internship opportunities, creative collaborations, and
                  exciting web projects. Let's build something great together.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-[#141414]/10 pt-6 dark:border-white/10">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  onClick={() => sound.playClick()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#ff6d4d]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Send an Email</span>
                </a>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-[#F7F5F0] px-4 py-2.5 text-xs font-semibold text-[#141414] transition hover:border-[#141414] dark:border-white/15 dark:bg-white/5 dark:text-[#F5F5F7]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-[#F7F5F0] px-4 py-2.5 text-xs font-semibold text-[#141414] transition hover:border-[#141414] dark:border-white/15 dark:bg-white/5 dark:text-[#F5F5F7]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="brief-name"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#666666] dark:text-[#A0A6B2]"
                  >
                    Name
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#141414]/15 bg-[#F7F5F0] px-4 py-3 text-sm outline-none transition focus:border-[#FF5A36] dark:border-white/15 dark:bg-[#0D0F12] dark:text-[#F5F5F7]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="brief-email"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#666666] dark:text-[#A0A6B2]"
                  >
                    Email
                  </label>
                  <input
                    id="brief-email"
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#141414]/15 bg-[#F7F5F0] px-4 py-3 text-sm outline-none transition focus:border-[#FF5A36] dark:border-white/15 dark:bg-[#0D0F12] dark:text-[#F5F5F7]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="brief-topic"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#666666] dark:text-[#A0A6B2]"
                >
                  Topic
                </label>
                <select
                  id="brief-topic"
                  value={formTopic}
                  onChange={(e) => setFormTopic(e.target.value)}
                  className="w-full rounded-xl border border-[#141414]/15 bg-[#F7F5F0] px-4 py-3 text-sm outline-none transition focus:border-[#FF5A36] dark:border-white/15 dark:bg-[#0D0F12] dark:text-[#F5F5F7]"
                >
                  {SERVICES.map((s) => (
                    <option key={s.title} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Internship Opportunity">Internship Opportunity</option>
                  <option value="Per Day Plan">Per Day Plan</option>
                  <option value="Per Month Plan">Per Month Plan</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="brief-message"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#666666] dark:text-[#A0A6B2]"
                >
                  Message
                </label>
                <textarea
                  id="brief-message"
                  rows={4}
                  required
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  placeholder="Share your project idea, internship role, or collaboration goals..."
                  className="w-full resize-none rounded-xl border border-[#141414]/15 bg-[#F7F5F0] px-4 py-3 text-sm outline-none transition focus:border-[#FF5A36] dark:border-white/15 dark:bg-[#0D0F12] dark:text-[#F5F5F7]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141414] px-7 py-3.5 text-sm font-semibold text-[#F7F5F0] transition hover:bg-[#FF5A36] dark:bg-white dark:text-[#141414] dark:hover:bg-[#FF5A36] dark:hover:text-white"
                >
                  <span>Send message</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <AnimatePresence>
                  {toastMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-4 py-2 text-xs font-medium text-[#F7F5F0] dark:bg-white dark:text-[#141414]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#34D399]" />
                      <span>{toastMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#141414]/10 bg-[#F7F5F0] py-10 transition-colors duration-300 dark:border-white/10 dark:bg-[#0D0F12]">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-3 text-sm text-[#666666] dark:text-[#A0A6B2]">
            <span className="font-semibold text-[#141414] dark:text-[#F5F5F7]">
              © 2026 {SITE_CONFIG.fullName} — Full-Stack Web Developer.
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#FF5A36]" />
              {SITE_CONFIG.location}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="cursor-pointer hover:text-[#FF5A36]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="cursor-pointer hover:text-[#FF5A36]"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="cursor-pointer hover:text-[#FF5A36]"
            >
              About me
            </button>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#FF5A36]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#FF5A36]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={(projectTitle) => {
          setSelectedProject(null);
          setFormMessage(`Hi Amine! I'd love to discuss a project similar to ${projectTitle}.`);
          scrollToSection('contact');
        }}
      />
    </div>
  );
}

export default App;
