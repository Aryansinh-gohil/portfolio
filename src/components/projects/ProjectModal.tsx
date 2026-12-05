import { useEffect } from 'react';
import { Calendar, CheckCircle2, ExternalLink, Github, Layers, Pin, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProjectItem } from '../../types/portfolio';
import { TechBadge } from '../common/TechBadge';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2 min-w-0">
                {project.pinned && <Pin className="w-4 h-4 text-[#1D9BF0] shrink-0" />}
                <h2 id="project-modal-title" className="text-[17px] font-bold truncate">
                  {project.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="p-1.5 rounded-full hover:bg-[var(--bg-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
              <div className="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <img
                  src={project.thumbnailUrl}
                  alt={`${project.name} preview`}
                  loading="lazy"
                  className="w-full h-auto max-h-64 object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[13px]">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#1D9BF0]/40 bg-[#1D9BF0]/10 text-[#1D9BF0] font-semibold">
                  <Layers className="w-3.5 h-3.5" />
                  {project.category}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#00BA7C]/40 bg-[#00BA7C]/10 text-[#00BA7C] font-semibold">
                  {project.status}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                  <Calendar className="w-3.5 h-3.5" />
                  {project.developmentDate}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-[15px] font-bold">Overview</h3>
                <p className="text-[15px] leading-relaxed text-[var(--text-primary)]">
                  {project.detailedOverview}
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-[15px] font-bold">Key Features</h3>
                <ul className="space-y-2">
                  {project.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-[14px] text-[var(--text-primary)]">
                      <CheckCircle2 className="w-4 h-4 text-[#1D9BF0] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.architectureHighlights && project.architectureHighlights.length > 0 && (
                <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-2">
                  <h3 className="text-[14px] font-bold">Architecture Notes</h3>
                  <ul className="space-y-1.5">
                    {project.architectureHighlights.map((note, idx) => (
                      <li key={idx} className="text-[13px] font-mono text-[var(--text-secondary)]">
                        • {note}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2.5">
                <h3 className="text-[15px] font-bold">Technology Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <TechBadge key={tech} name={tech} />
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-end gap-3 px-5 sm:px-6 py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[14px] font-semibold border border-[var(--border-strong)] hover:bg-[var(--bg-hover)] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repository</span>
              </a>
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[14px] font-bold bg-[#1D9BF0] hover:bg-[#1A8CD8] text-white transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
