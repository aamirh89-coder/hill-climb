import {
  Sparkles,
  Layout,
  CloudRain,
  Palette,
  Gauge,
  Compass,
  Cpu,
  ArrowRight,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

const ICON_MAP: Record<string, typeof Layout> = {
  Layout,
  CloudRain,
  Palette,
  Gauge,
  Compass,
  Cpu,
};

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="services"
      aria-label="Professional Engineering Services"
      className="py-24 sm:py-32 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>06. Specialized Solutions</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900 dark:text-white tracking-tight">
            How I Help High-Growth Teams Succeed
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mt-4 text-base sm:text-lg">
            High-leverage engineering services tailored for venture-backed startups, digital agencies, and enterprise modernization initiatives.
          </p>
        </div>

        {/* Services 3-column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const IconComponent = ICON_MAP[service.iconName] || Layout;
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className="group flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200/90 dark:border-white/10 shadow-sm hover:shadow-xl hover:border-indigo-500/40 transition-all duration-300"
              >
                <div>
                  {/* Icon & Timeline Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
                      <Clock className="w-3 h-3 text-indigo-400" />
                      <span>{service.typicalTimeline}</span>
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  {/* Deliverables */}
                  <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-white/5 mb-6">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                      Key Deliverables:
                    </div>
                    <ul className="space-y-1.5">
                      {service.deliverables.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Inquiry CTA */}
                <div className="pt-4 border-t border-slate-100 dark:border-white/5">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 transition-all duration-200"
                  >
                    <span>Inquire About This Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
