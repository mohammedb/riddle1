'use client';

import { useLocale } from '@/lib/i18n/LocaleContext';

export function LanguageToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="fixed top-6 right-6 z-50">
      <div className="flex items-center gap-2 bg-riddle-bg border-2 border-riddle-border rounded-lg p-1 shadow-riddle-md">
        <button
          onClick={() => setLocale('no')}
          className={`px-4 py-2 rounded-md font-bold text-sm transition-all duration-200 ${
            locale === 'no'
              ? 'bg-riddle-primary text-riddle-bg shadow-riddle-sm'
              : 'text-riddle-text-muted hover:text-riddle-text hover:bg-riddle-bg-alt'
          }`}
          aria-label="Switch to Norwegian"
        >
          NO
        </button>
        <button
          onClick={() => setLocale('en')}
          className={`px-4 py-2 rounded-md font-bold text-sm transition-all duration-200 ${
            locale === 'en'
              ? 'bg-riddle-primary text-riddle-bg shadow-riddle-sm'
              : 'text-riddle-text-muted hover:text-riddle-text hover:bg-riddle-bg-alt'
          }`}
          aria-label="Switch to English"
        >
          EN
        </button>
      </div>
    </div>
  );
}
