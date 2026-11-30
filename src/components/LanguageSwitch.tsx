import type { Language } from '../types';

interface LanguageSwitchProps {
  language: Language;
  onToggle: (next: Language) => void;
  className?: string;
}

export function LanguageSwitch({ language, onToggle, className = '' }: LanguageSwitchProps) {
  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 ${className}`.trim()}
    >
      <button
        type="button"
        aria-pressed={language === 'my'}
        onClick={() => onToggle('my')}
        className={`h-7 px-2.5 rounded-md text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
          language === 'my'
            ? 'bg-white dark:bg-[#131B24] text-teal-700 dark:text-teal-300 shadow-xs'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
        }`}
      >
        မြန်မာ
      </button>
      <button
        type="button"
        aria-pressed={language === 'en'}
        onClick={() => onToggle('en')}
        className={`h-7 px-2.5 rounded-md text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
          language === 'en'
            ? 'bg-white dark:bg-[#131B24] text-teal-700 dark:text-teal-300 shadow-xs'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
        }`}
      >
        EN
      </button>
    </div>
  );
}
