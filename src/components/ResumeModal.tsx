import { useEffect } from 'react';
import { X, Printer, Download, Mail, Phone, MapPin, Globe, CheckCircle2, Award, Briefcase, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, EDUCATION, CERTIFICATIONS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0c101c] border border-slate-200 dark:border-white/10 shadow-2xl text-slate-900 dark:text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Controls Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-white/95 dark:bg-[#0c101c]/95 backdrop-blur-md border-b border-slate-100 dark:border-white/10 print:hidden">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 uppercase">
              Curriculum Vitae
            </span>
            <span className="text-xs text-slate-400 font-mono hidden sm:inline">
              Alex Thorne — Principal Solutions Architect
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Close CV Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Document */}
        <div className="p-8 sm:p-12 space-y-8 print:p-0 print:text-black">
          {/* Header */}
          <div className="border-b border-slate-200 dark:border-white/10 pb-6">
            <h1 id="resume-modal-title" className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-base sm:text-lg font-medium text-indigo-600 dark:text-indigo-400 mt-1">
              {PERSONAL_INFO.title}
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-500 dark:text-slate-400 mt-4">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" />
                {PERSONAL_INFO.email}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" />
                {PERSONAL_INFO.phone}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {PERSONAL_INFO.location}
              </span>
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-slate-400 font-bold mb-2">
              Executive Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Seasoned software architect and senior full-stack developer with 10+ years driving technical design, cloud migrations, and high-concurrency user interfaces. Proven track record optimizing systems to 99.99% reliability SLAs, leading distributed engineering organizations, and bridging complex data pipelines with fluid, accessible web frontends.
            </p>
          </div>

          {/* Experience */}
          <div className="space-y-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-slate-400 font-bold flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-indigo-500" />
              <span>Professional Experience</span>
            </h2>

            <div className="space-y-6">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div>
                      <strong className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                        {exp.role}
                      </strong>
                      <span className="text-indigo-600 dark:text-indigo-400 text-xs sm:text-sm font-medium ml-2">
                        @ {exp.company}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-slate-400">{exp.period}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{exp.description}</p>
                  <ul className="space-y-1 pl-1">
                    {exp.achievements.map((ach, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <span className="text-indigo-500 font-bold">•</span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-white/10">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-slate-400 font-bold flex items-center gap-2 mb-3">
                <GraduationCap className="w-4 h-4 text-indigo-500" />
                <span>Education</span>
              </h2>
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="text-xs space-y-1">
                  <div className="font-bold text-slate-900 dark:text-white">{edu.degree}</div>
                  <div className="text-indigo-600 dark:text-indigo-400 font-medium">{edu.institution}</div>
                  <div className="text-slate-500 font-mono">{edu.period} • {edu.honors}</div>
                </div>
              ))}
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-slate-400 font-bold flex items-center gap-2 mb-3">
                <Award className="w-4 h-4 text-purple-500" />
                <span>Verified Certifications</span>
              </h2>
              <ul className="space-y-2 text-xs">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.id} className="text-slate-700 dark:text-slate-300">
                    <div className="font-semibold text-slate-900 dark:text-white">{cert.name}</div>
                    <div className="text-slate-500 font-mono text-[11px]">{cert.issuer} ({cert.issueDate})</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
