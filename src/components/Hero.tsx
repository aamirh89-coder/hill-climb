import { useState, useEffect } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Github,
  Linkedin,
  Twitter,
  FileText,
  Sparkles,
  CheckCircle2,
  Terminal,
  ExternalLink,
} from 'lucide-react';
import { PERSONAL_INFO, HIGHLIGHT_METRICS } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

const ROLES = [
  'Senior Full-Stack Engineer',
  'Distributed Systems Architect',
  'Next.js & React 19 Specialist',
  'Cloud Infrastructure & DevOps Lead',
];

export function Hero({ onOpenResume, onOpenContact }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isHoveringImg, setIsHoveringImg] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      aria-label="Hero Introduction"
      className="relative min-h-[92vh] pt-28 sm:pt-36 pb-16 flex flex-col justify-center overflow-hidden bg-grid-pattern"
    >
      {/* Ambient background light gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-indigo-600/15 dark:bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-600/10 dark:bg-purple-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyan-500/10 dark:bg-cyan-500/05 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline, Bio, Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-mono font-medium mb-6 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for Lead Engineering & Advisory</span>
            </div>

            {/* Main Greeting & Name */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4">
              Hello, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 dark:from-indigo-400 dark:via-purple-300 dark:to-cyan-400">{PERSONAL_INFO.name}</span>
            </h1>

            {/* Animated Dynamic Role Cycler */}
            <div className="h-10 sm:h-12 flex items-center mb-6">
              <span className="font-mono text-lg sm:text-xl md:text-2xl font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                <span className="text-indigo-500 dark:text-indigo-400">&gt;</span>
                <span className="border-b-2 border-indigo-500 pb-0.5 tracking-tight transition-all duration-300">
                  {ROLES[roleIndex]}
                </span>
              </span>
            </div>

            {/* Bio statement */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mb-8 font-normal">
              {PERSONAL_INFO.shortBio}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10 w-full sm:w-auto">
              <a
                href="#projects"
                id="hero-view-work-cta"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore Featured Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                id="hero-contact-cta"
                onClick={onOpenContact}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 bg-white/80 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-white/10 shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Get in Touch</span>
                <ExternalLink className="w-4 h-4 text-indigo-400" />
              </button>

              <button
                type="button"
                id="hero-resume-cta"
                onClick={onOpenResume}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>View CV</span>
              </button>
            </div>

            {/* Social Links & Location Quick Metadata */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400 pt-6 border-t border-slate-200/80 dark:border-white/10 w-full">
              <div className="flex items-center gap-2.5">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/70 hover:text-indigo-600 dark:hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/70 hover:text-indigo-600 dark:hover:text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter X Profile"
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/70 hover:text-indigo-600 dark:hover:text-white transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
              <span className="hidden sm:inline-block text-slate-300 dark:text-slate-700">|</span>
              <span className="font-mono text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                {PERSONAL_INFO.location}
              </span>
            </div>
          </div>

          {/* Right Column: Profile Presentation & Floating Architecture Cards */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div
              className="relative group cursor-pointer"
              onMouseEnter={() => setIsHoveringImg(true)}
              onMouseLeave={() => setIsHoveringImg(false)}
            >
              {/* Outer decorative halo */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 opacity-60 dark:opacity-40 blur-lg group-hover:opacity-80 transition duration-500"></div>

              {/* Portrait Container */}
              <div className="relative w-72 sm:w-80 md:w-96 aspect-[4/5] rounded-2xl overflow-hidden border-2 border-white/20 dark:border-white/15 bg-slate-900 shadow-2xl">
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt="Alex Thorne - Senior Full-Stack Developer & Solutions Architect"
                  loading="eager"
                  className="w-full h-full object-cover object-center filter saturate-[1.08] contrast-[1.03] transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />

                {/* Bottom Card Inside Image Frame */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-slate-900/80 dark:bg-slate-950/85 backdrop-blur-md border border-white/10 text-white">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 font-semibold">
                        System Architect
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      Active Node
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-mono leading-tight">
                    10+ Yrs Enterprise Production Code
                  </p>
                </div>
              </div>

              {/* Floating Floating Badge 1: Next.js + React 19 */}
              <div className="absolute -top-4 -left-6 sm:-left-8 p-3 rounded-xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-white/10 shadow-xl hidden sm:flex items-center gap-2.5 transform transition-transform hover:-translate-y-1">
                <div className="w-8 h-8 rounded-lg bg-indigo-600/10 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-mono font-bold text-xs">
                  ⚡
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Next.js & React 19</div>
                  <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">Full-Stack Architecture</div>
                </div>
              </div>

              {/* Floating Badge 2: 99.99% Uptime SLA */}
              <div className="absolute -bottom-5 -right-4 sm:-right-6 p-3 rounded-xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-white/10 shadow-xl hidden sm:flex items-center gap-2.5 transform transition-transform hover:-translate-y-1">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">99.99% Uptime SLA</div>
                  <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">Fault-Tolerant Clouds</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlight Metrics Ticker / Counters Bar */}
        <div className="mt-16 sm:mt-24 pt-8 border-t border-slate-200/80 dark:border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {HIGHLIGHT_METRICS.map((metric, i) => (
              <div
                key={metric.label}
                className="flex flex-col p-4 rounded-xl bg-slate-50/50 dark:bg-slate-900/30 border border-slate-200/40 dark:border-white/5 hover:border-indigo-500/30 transition-colors"
              >
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight flex items-baseline gap-0.5">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-300">
                    {metric.value}
                  </span>
                  <span className="text-indigo-500 text-2xl font-mono">{metric.suffix}</span>
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 mt-1">
                  {metric.label}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                  {metric.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
