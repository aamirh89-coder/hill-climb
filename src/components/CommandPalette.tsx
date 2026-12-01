import { useState, useEffect } from 'react';
import {
  Search,
  ArrowRight,
  Code2,
  Briefcase,
  Layers,
  Sparkles,
  FileText,
  Mail,
  Moon,
  Sun,
  X,
  ExternalLink,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  theme: 'dark' | 'light';
}

interface CommandItem {
  id: string;
  label: string;
  category: 'Navigation' | 'Actions';
  icon: typeof Search;
  action: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onToggleTheme,
  onOpenResume,
  theme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open
          const evt = new CustomEvent('open-command-palette');
          window.dispatchEvent(evt);
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navigateTo = (hash: string) => {
    onClose();
    const elem = document.querySelector(hash);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const commands: CommandItem[] = [
    {
      id: 'nav-projects',
      label: 'Jump to: Featured Projects & Case Studies',
      category: 'Navigation',
      icon: Code2,
      action: () => navigateTo('#projects'),
    },
    {
      id: 'nav-skills',
      label: 'Jump to: Technical Arsenal & Skills',
      category: 'Navigation',
      icon: Layers,
      action: () => navigateTo('#skills'),
    },
    {
      id: 'nav-about',
      label: 'Jump to: About Me & Interactive Terminal',
      category: 'Navigation',
      icon: Search,
      action: () => navigateTo('#about'),
    },
    {
      id: 'nav-experience',
      label: 'Jump to: Professional Career Experience',
      category: 'Navigation',
      icon: Briefcase,
      action: () => navigateTo('#experience'),
    },
    {
      id: 'nav-services',
      label: 'Jump to: Specialized Engineering Services',
      category: 'Navigation',
      icon: Sparkles,
      action: () => navigateTo('#services'),
    },
    {
      id: 'nav-contact',
      label: 'Jump to: Direct Contact & Inquiry Form',
      category: 'Navigation',
      icon: Mail,
      action: () => navigateTo('#contact'),
    },
    {
      id: 'act-resume',
      label: 'Action: View & Print Full Curriculum Vitae',
      category: 'Actions',
      icon: FileText,
      action: () => {
        onClose();
        onOpenResume();
      },
    },
    {
      id: 'act-theme',
      label: `Action: Switch to ${theme === 'dark' ? 'Light Mode' : 'Dark Mode'}`,
      category: 'Actions',
      icon: theme === 'dark' ? Sun : Moon,
      action: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      id: 'act-email',
      label: `Action: Copy Email (${PERSONAL_INFO.email})`,
      category: 'Actions',
      icon: Mail,
      action: () => {
        navigator.clipboard.writeText(PERSONAL_INFO.email);
        onClose();
      },
    },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.toLowerCase().trim())
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#0f1422] border border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden animate-fadeIn text-slate-900 dark:text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-100 dark:border-white/10 gap-3">
          <Search className="w-5 h-5 text-indigo-500 flex-shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to section..."
            className="w-full bg-transparent text-sm focus:outline-none placeholder:text-slate-400 text-slate-900 dark:text-white"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filteredCommands.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-400 font-mono">
              No matching commands or sections found.
            </div>
          ) : (
            filteredCommands.map((cmd) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={cmd.action}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs font-medium hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 group-hover:text-indigo-500">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span>{cmd.label}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-indigo-500" />
                </button>
              );
            })
          )}
        </div>

        {/* Quick Hint Footer */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>Navigate with mouse or keyboard</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
