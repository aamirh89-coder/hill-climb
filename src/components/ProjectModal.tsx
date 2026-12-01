import { useEffect } from 'react';
import { X, ExternalLink, Github, CheckCircle2, TrendingUp, Cpu, Layers } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0d121f] border border-slate-200 dark:border-white/10 shadow-2xl text-slate-900 dark:text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header with Close Button */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-white/90 dark:bg-[#0d121f]/90 backdrop-blur-md border-b border-slate-100 dark:border-white/10">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold uppercase tracking-wider">
              {project.category}
            </span>
            <span className="text-xs text-slate-400 font-mono hidden sm:inline-block">
              Case Study Deep Dive
            </span>
          </div>
          <button
            type="button"
            id="close-project-modal-btn"
            onClick={onClose}
            aria-label="Close project modal"
            className="p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Main Title & Tagline */}
          <div>
            <h2
              id="project-modal-title"
              className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl tracking-tight text-slate-900 dark:text-white"
            >
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-indigo-600 dark:text-indigo-400 font-medium mt-1">
              {project.tagline}
            </p>
          </div>

          {/* Project Preview Image */}
          <div className="relative aspect-video sm:aspect-[21/9] rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-900">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Key Metrics Strip */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/5">
            {project.metrics.map((m) => (
              <div key={m.label} className="text-center">
                <div className="font-display font-bold text-lg sm:text-2xl text-indigo-600 dark:text-indigo-400">
                  {m.value}
                </div>
                <div className="text-[10px] sm:text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Narrative */}
          <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-indigo-500" />
              Executive Architecture Overview
            </h3>
            <p>{project.longDescription}</p>
          </div>

          {/* Architecture Highlights */}
          <div className="space-y-3">
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-500" />
              Technical Implementation Highlights
            </h3>
            <ul className="grid grid-cols-1 gap-2.5">
              {project.architectureHighlights.map((highlight, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 p-3 rounded-xl bg-slate-50/70 dark:bg-slate-900/40 border border-slate-200/60 dark:border-white/5"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering Challenge Solved */}
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm">
            <div className="font-display font-bold text-amber-700 dark:text-amber-400 mb-1 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Core Engineering Hurdle & Breakthrough
            </div>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {project.challengesSolved}
            </p>
          </div>

          {/* Tech Stack Chips */}
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
              Technologies & Frameworks
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-slate-100 dark:border-white/10">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-500/25 transition-all"
            >
              <span>Launch Live System Demo</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Inspect Source Repository</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
