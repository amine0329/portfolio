import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, CheckCircle2, Github, ExternalLink } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';
import { sound } from '../utils/sound';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onInquire,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141414]/65 p-4 backdrop-blur-sm sm:p-6 dark:bg-black/75"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-[#141414]/10 bg-[#F7F5F0] text-[#141414] shadow-2xl dark:border-white/12 dark:bg-[#15181E] dark:text-[#F5F5F7]"
          >
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              aria-label="Close project case study"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#141414] shadow-md transition hover:scale-105 hover:bg-[#FF5A36] hover:text-white dark:bg-[#15181E]/90 dark:text-[#F5F5F7]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="h-56 w-full overflow-hidden sm:h-68">
              <ProjectArtwork project={project} />
            </div>

            <div className="p-6 sm:p-10">
              <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-[#666666] dark:text-[#A0A6B2]">
                <span className="rounded-full bg-[#141414] px-3 py-1 text-[#F7F5F0] dark:bg-white dark:text-[#141414]">
                  {project.index}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 font-semibold text-emerald-700 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {project.status}
                </span>
                <span>{project.category}</span>
                <span>·</span>
                <span>{project.year}</span>
              </div>

              <h3
                id="modal-project-title"
                className="font-display text-2xl font-bold tracking-tight sm:text-4xl"
              >
                {project.title}
              </h3>

              <div className="mt-6 grid gap-4 rounded-2xl border border-[#141414]/10 bg-white/70 p-4 sm:grid-cols-2 dark:border-white/10 dark:bg-white/5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#666666] dark:text-[#A0A6B2]">
                    Scope
                  </p>
                  <p className="mt-1 text-sm font-semibold">{project.client}</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#666666] dark:text-[#A0A6B2]">
                    Role
                  </p>
                  <p className="mt-1 text-sm font-semibold">{project.role}</p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#666666] dark:text-[#A0A6B2]">
                  Overview
                </h4>
                <p className="mt-2 leading-relaxed text-[#141414]/85 dark:text-[#F5F5F7]/85">
                  {project.overview}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#666666] dark:text-[#A0A6B2]">
                  Key Technical Highlights
                </h4>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-[#141414]/10 bg-white px-3.5 py-2.5 text-sm font-medium dark:border-white/10 dark:bg-white/5"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A36]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#666666] dark:text-[#A0A6B2]">
                  Tech Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#141414]/12 bg-white px-3.5 py-1.5 font-mono text-xs font-medium dark:border-white/12 dark:bg-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#141414]/10 pt-6 dark:border-white/10">
                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sound.playClick()}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff6d4d]"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sound.playClick()}
                      className="inline-flex items-center gap-2 rounded-full border border-[#141414]/20 bg-white px-5 py-3 text-sm font-semibold text-[#141414] transition hover:border-[#141414] dark:border-white/15 dark:bg-white/5 dark:text-[#F5F5F7] dark:hover:border-white/40"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      onInquire(project.title);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#141414] px-5 py-3 text-sm font-semibold text-[#F7F5F0] transition hover:bg-[#FF5A36] dark:bg-white dark:text-[#141414] dark:hover:bg-[#FF5A36] dark:hover:text-white"
                  >
                    <span>Discuss</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    onClose();
                  }}
                  className="cursor-pointer rounded-full border border-[#141414]/15 px-5 py-2.5 text-sm font-medium transition hover:bg-[#141414]/5 dark:border-white/15 dark:hover:bg-white/10"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
