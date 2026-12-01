import { GraduationCap, Award, ExternalLink, ShieldCheck, CheckCircle2, Calendar, MapPin } from 'lucide-react';
import { EDUCATION, CERTIFICATIONS } from '../data/portfolioData';

export function EducationCertifications() {
  return (
    <section
      id="education"
      aria-label="Education and Certifications"
      className="py-24 sm:py-32 relative overflow-hidden bg-slate-50/40 dark:bg-slate-950/40 border-t border-slate-200/80 dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>05. Credentials & Academics</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900 dark:text-white tracking-tight">
            Academic Foundation & Industry Certifications
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mt-4 text-base sm:text-lg">
            Continuous technical rigor backed by formal computer science training and verified cloud architecture credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Formal Education */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 font-display font-bold text-xl text-slate-900 dark:text-white pb-3 border-b border-slate-200 dark:border-white/10">
              <GraduationCap className="w-5 h-5 text-indigo-500" />
              <span>Higher Education</span>
            </div>

            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200/90 dark:border-white/10 shadow-sm space-y-4"
              >
                <div>
                  <div className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-semibold mb-1">
                    {edu.degree}
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                    {edu.institution}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 font-mono mt-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.period}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                {edu.honors && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/40 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                    <Award className="w-3.5 h-3.5" />
                    <span>{edu.honors}</span>
                  </div>
                )}

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-100 dark:border-white/5">
                  {edu.description}
                </p>
              </div>
            ))}

            {/* Academic focus bullet card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-900/10 to-purple-900/10 border border-indigo-500/20 text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-2">
              <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                <span>Foundational Coursework</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                Advanced Data Structures & Algorithms, Distributed Systems, Compiler Design, Database Management Systems, Cryptography, and UI/UX Ergonomics.
              </p>
            </div>
          </div>

          {/* Right: Industry Certifications */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 font-display font-bold text-xl text-slate-900 dark:text-white pb-3 border-b border-slate-200 dark:border-white/10">
              <Award className="w-5 h-5 text-purple-500" />
              <span>Verified Professional Certifications</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200/90 dark:border-white/10 shadow-sm flex flex-col justify-between hover:border-indigo-500/30 transition-all duration-200 group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-sm">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full font-semibold">
                        Verified Active
                      </span>
                    </div>

                    <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                      {cert.name}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-400 truncate max-w-[140px]" title={cert.credentialId}>
                      ID: {cert.credentialId}
                    </span>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 font-semibold"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
