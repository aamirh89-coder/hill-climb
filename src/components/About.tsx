import { useState } from 'react';
import {
  Code2,
  Terminal,
  ShieldCheck,
  Cpu,
  Layers,
  Sparkles,
  Award,
  Zap,
  CheckCircle,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const TERMINAL_COMMANDS: Record<string, string[]> = {
  bio: [
    '// WHO AM I',
    'Name: Alex Thorne',
    'Role: Senior Full-Stack Developer & Solutions Architect',
    'Experience: 10+ Years in Enterprise Web & Distributed Systems',
    'Location: San Francisco, CA (Remote)',
    'Specialty: High-throughput React/Next.js frontends & cloud microservices',
  ],
  stack: [
    '// CORE TECH STACK',
    'Frontend: React 19, Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion',
    'Backend: Node.js, Go (Golang), Python, GraphQL, REST, WebSockets, gRPC',
    'Cloud & Infra: AWS, GCP, Docker, Kubernetes, Terraform, ArgoCD, Datadog',
    'Databases: PostgreSQL, Redis, MongoDB, Prisma, Drizzle ORM',
  ],
  highlights: [
    '// KEY ACHIEVEMENTS',
    '• Migrated monolith to microservices saving $320k/yr in infrastructure.',
    '• Built trading terminal executing $120M+ daily volume with sub-4ms ticks.',
    '• Designed design system powering 40+ cross-functional enterprise squads.',
    '• Maintained 99.99% uptime SLA across 48+ mission-critical production apps.',
  ],
  philosophy: [
    '// ENGINEERING PHILOSOPHY',
    '1. Architecture First: Measure twice, build once, isolate failure domains.',
    '2. Relentless Speed: Sub-second interaction times and 60FPS render loops.',
    '3. Human Craft: Accessible, intuitive, and clean typography for every user.',
  ],
};

export function About() {
  const [activeTab, setActiveTab] = useState<'bio' | 'stack' | 'highlights' | 'philosophy'>('bio');
  const [copiedConsole, setCopiedConsole] = useState(false);

  const handleCopyConsole = () => {
    const text = TERMINAL_COMMANDS[activeTab].join('\n');
    navigator.clipboard.writeText(text);
    setCopiedConsole(true);
    setTimeout(() => setCopiedConsole(false), 2000);
  };

  return (
    <section
      id="about"
      aria-label="About Me"
      className="py-24 sm:py-32 relative overflow-hidden bg-slate-50/50 dark:bg-slate-950/40 border-t border-slate-200/80 dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>01. Engineering Background</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900 dark:text-white tracking-tight">
            Architecting Resilient Platforms with Passion & Precision
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mt-4 text-base sm:text-lg">
            A decade of synthesizing robust distributed backends with modern, accessible, and blindingly fast frontend experiences.
          </p>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Narrative Bio & Pillars */}
          <div className="lg:col-span-6 space-y-6">
            <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed text-base">
              <p>
                My engineering journey began over a decade ago when the web transitioned from static sites to dynamic Single-Page Applications. Since then, I have operated at the bleeding edge of the ecosystem—guiding architectures from initial prototypes to multi-region platforms serving millions of concurrent global users.
              </p>
              <p>
                I believe that exceptional software requires balance: a system cannot merely look polished if its data layer is fragile, nor can an ultra-optimized backend succeed if its user experience is sluggish and disorienting. I bridge that divide daily.
              </p>
            </div>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10 shadow-sm">
                <div className="w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-1">
                  Speed & Core Web Vitals
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Deep optimization of bundle sizes, SSR/ISR pipelines, and render loops for instantaneous loading.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10 shadow-sm">
                <div className="w-9 h-9 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-3">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-1">
                  Resilient Architecture
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Fault-tolerant microservices, circuit breakers, and zero-downtime deployment pipelines.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10 shadow-sm">
                <div className="w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-3">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-1">
                  Design Systems at Scale
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Accessible (WCAG AAA), headless component libraries adopted by dozens of cross-functional teams.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10 shadow-sm">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-1">
                  Technical Leadership
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Mentoring engineers, setting code quality standards, and steering technical strategy.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Terminal / Telemetry Console */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-slate-900 dark:bg-[#0c101c] border border-slate-800 dark:border-white/10 shadow-2xl overflow-hidden">
              {/* Window Title Bar */}
              <div className="px-4 py-3 bg-slate-800/80 dark:bg-slate-900/90 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="font-mono text-xs text-slate-400 ml-2">
                    alex-thorne-system :: arch-node-01
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyConsole}
                  className="font-mono text-[11px] text-slate-400 hover:text-white px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 transition-colors"
                >
                  {copiedConsole ? '✓ Copied' : 'Copy Output'}
                </button>
              </div>

              {/* Terminal Interactive Command Tabs */}
              <div className="px-4 py-2 bg-slate-950/60 flex items-center gap-1.5 border-b border-white/5 overflow-x-auto text-xs font-mono">
                {(['bio', 'stack', 'highlights', 'philosophy'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1 rounded-md transition-colors ${
                      activeTab === tab
                        ? 'bg-indigo-600 text-white font-medium'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                    }`}
                  >
                    $ cat {tab}.md
                  </button>
                ))}
              </div>

              {/* Terminal Content Body */}
              <div className="p-6 font-mono text-xs sm:text-sm text-slate-300 leading-relaxed min-h-[300px] flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="text-cyan-400 font-semibold flex items-center gap-2">
                    <span>guest@thorne-node:~$</span>
                    <span className="text-slate-200">cat {activeTab}.md</span>
                  </div>

                  <div className="pt-2 space-y-1.5">
                    {TERMINAL_COMMANDS[activeTab].map((line, idx) => (
                      <div
                        key={idx}
                        className={
                          line.startsWith('//')
                            ? 'text-indigo-400 font-bold'
                            : line.startsWith('•')
                            ? 'text-slate-200 pl-2'
                            : 'text-slate-300'
                        }
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Prompt Cursor Footer */}
                <div className="pt-6 mt-4 border-t border-white/5 text-slate-500 flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">● status: operational</span>
                    <span>|</span>
                    <span>arch: x86_64-linux</span>
                  </div>
                  <div className="animate-pulse text-cyan-400 font-bold">_</div>
                </div>
              </div>
            </div>

            {/* Quick Stats Grid under Terminal */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="p-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/5 text-center">
                <div className="font-display font-bold text-xl text-indigo-600 dark:text-indigo-400">100%</div>
                <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">Code Quality SLA</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/5 text-center">
                <div className="font-display font-bold text-xl text-purple-600 dark:text-purple-400">Zero</div>
                <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">Critical Outages</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/5 text-center">
                <div className="font-display font-bold text-xl text-cyan-600 dark:text-cyan-400">&lt; 50ms</div>
                <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">Median API Latency</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
