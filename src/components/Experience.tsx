import { useState } from 'react';
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp, CheckCircle2, Building2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export function Experience() {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCES[0].id);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="experience"
      aria-label="Professional Experience Timeline"
      className="py-24 sm:py-32 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>04. Career Milestones</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900 dark:text-white tracking-tight">
            10+ Years of Engineering Leadership
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mt-4 text-base sm:text-lg">
            Progression from foundational UI development to principal-level architecture and high-impact distributed systems.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical central/left spine */}
          <div className="absolute left-4 sm:left-8 top-3 bottom-3 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-slate-300 dark:to-slate-800" />

          <div className="space-y-8 sm:space-y-10">
            {EXPERIENCES.map((exp, index) => {
              const isExpanded = expandedId === exp.id;
              return (
                <div
                  key={exp.id}
                  id={`experience-item-${exp.id}`}
                  className="relative pl-12 sm:pl-20 group"
                >
                  {/* Timeline node icon */}
                  <div
                    className={`absolute left-2 sm:left-6 -translate-x-1/2 top-4 w-5 h-5 rounded-full border-4 flex items-center justify-center transition-transform group-hover:scale-110 ${
                      exp.current
                        ? 'border-indigo-600 bg-white dark:bg-slate-950 ring-4 ring-indigo-500/20'
                        : 'border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-900'
                    }`}
                  >
                    {exp.current && (
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-ping" />
                    )}
                  </div>

                  {/* Experience Card */}
                  <div className="rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200/90 dark:border-white/10 shadow-sm p-6 sm:p-8 hover:border-indigo-500/30 transition-all duration-200">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100 dark:border-white/5">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
                            {exp.role}
                          </h3>
                          {exp.current && (
                            <span className="font-mono text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                              Present Role
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-xs sm:text-sm text-indigo-600 dark:text-indigo-400 font-medium mt-1">
                          <span className="flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5" />
                            {exp.company}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400 font-normal">
                            <MapPin className="w-3.5 h-3.5" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      {/* Period Badge */}
                      <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-3 py-1 rounded-lg self-start sm:self-auto">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    {/* Expandable Achievements */}
                    {isExpanded && (
                      <div className="pt-2 mb-4 space-y-2.5">
                        <div className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                          Key Measurable Outcomes:
                        </div>
                        <ul className="space-y-2">
                          {exp.achievements.map((item, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                            >
                              <CheckCircle2 className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Tech Badges & Toggle Button */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-white/5">
                      <div className="flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleExpand(exp.id)}
                        className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center gap-1 self-start sm:self-auto"
                      >
                        <span>{isExpanded ? 'Hide Details' : 'View Achievements'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
