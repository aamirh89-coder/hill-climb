import { useState, useMemo } from 'react';
import { Layers, Search, Star, Sparkles, Check, ChevronRight } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

type FilterCategory = 'All' | 'Frontend' | 'Backend' | 'Cloud & DevOps' | 'Databases & Tools';

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: FilterCategory[] = [
    'All',
    'Frontend',
    'Backend',
    'Cloud & DevOps',
    'Databases & Tools',
  ];

  const filteredCategories = useMemo(() => {
    return SKILL_CATEGORIES.map((cat) => {
      const matchesCategory = selectedCategory === 'All' || cat.category === selectedCategory;
      if (!matchesCategory) return null;

      const filteredSkills = cat.skills.filter((skill) =>
        skill.name.toLowerCase().includes(searchQuery.toLowerCase().trim())
      );

      if (filteredSkills.length === 0) return null;

      return {
        ...cat,
        skills: filteredSkills,
      };
    }).filter(Boolean);
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="skills"
      aria-label="Skills and Technologies"
      className="py-24 sm:py-32 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>02. Technical Arsenal</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900 dark:text-white tracking-tight">
            Mastery Across Modern Web & Cloud Stacks
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mt-4 text-base sm:text-lg">
            Battle-tested technologies refined through 10+ years of high-concurrency production deployments.
          </p>
        </div>

        {/* Filter Tabs & Search Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200 dark:border-white/10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900/90 rounded-2xl border border-slate-200/80 dark:border-white/5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                id={`skill-filter-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Quick Search Field */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              id="skill-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search technologies (e.g. Next, Go)..."
              className="w-full pl-9 pr-4 py-2 rounded-xl text-xs sm:text-sm bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCategories.map((group) => {
            if (!group) return null;
            return (
              <div
                key={group.title}
                className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/10 shadow-sm backdrop-blur-sm flex flex-col justify-between hover:border-indigo-500/30 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100 dark:border-white/5">
                    <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                      <span>{group.title}</span>
                    </h3>
                    <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {group.skills.length} skills
                    </span>
                  </div>

                  {/* Skills List with Animated Progress Bars */}
                  <div className="space-y-4">
                    {group.skills.map((skill) => (
                      <div key={skill.name} className="group/item">
                        <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                          <div className="flex items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
                            {skill.highlight && (
                              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 flex-shrink-0" />
                            )}
                            <span className="group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors">
                              {skill.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-xs font-mono">
                            <span className="text-slate-400 dark:text-slate-500">{skill.experience}</span>
                            <span className="text-slate-700 dark:text-slate-300 font-semibold">{skill.level}%</span>
                          </div>
                        </div>

                        {/* Progress Meter */}
                        <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-500 dark:to-cyan-400 transition-all duration-700 ease-out"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sub-tag row */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs text-slate-500 font-mono">
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    Key Focus
                  </span>
                  <span>Evaluated in CI/CD environments</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlight Banner on Architecture */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-indigo-950/40 via-purple-950/30 to-slate-950/40 border border-indigo-500/20 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="font-display font-bold text-base text-slate-900 dark:text-white">
                Looking for a custom tech stack or proprietary migration?
              </div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                I have migrated systems across Go, Node, Python, and Rust with zero data loss.
              </div>
            </div>
          </div>
          <a
            href="#contact"
            className="whitespace-nowrap px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors shadow-md shadow-indigo-600/20"
          >
            Discuss Technical Requirements
          </a>
        </div>
      </div>
    </section>
  );
}
