import React, { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { PortalView } from '../types/portal';
import { Language, LANGUAGE_OPTIONS, PortalTranslations } from '../i18n/translations';
import { TfpEmblem } from './InstitutionalAssets';

interface TopBarProps {
  activeView: PortalView;
  onNavigate: (view: PortalView) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  t: PortalTranslations;
}

export function TopBar({
  activeView,
  onNavigate,
  language,
  onChangeLanguage,
  t,
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PortalView; label: string }[] = [
    { id: 'overview', label: t.nav.overview },
    { id: 'projects', label: t.nav.projects },
    { id: 'workspace', label: t.nav.workspace },
  ];

  const handleSelect = (view: PortalView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 dark:bg-[#1A1917]/95 backdrop-blur-sm border-b border-stone-200 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Wordmark + Official Logo */}
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-stone-900 dark:text-stone-50 whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#92400E] dark:focus-visible:outline-amber-400"
        >
          <TfpEmblem className="w-8 h-8 shrink-0" />
          <span>{t.brandName}</span>
        </button>

        {/* Zone 2: Single-line text navigation links */}
        <nav
          aria-label="Primary portal navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#92400E] dark:focus-visible:outline-amber-400 ${
                  isActive
                    ? 'border-[#92400E] dark:border-amber-400 text-stone-950 dark:text-white font-semibold'
                    : 'border-transparent text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white hover:border-stone-300 dark:hover:border-stone-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language switcher + 1 primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-[#151412] text-stone-700 dark:text-stone-200">
            <Globe className="w-3.5 h-3.5 text-[#92400E] dark:text-amber-400 shrink-0" />
            <select
              aria-label={t.footer.languageAria}
              value={language}
              onChange={(e) => onChangeLanguage(e.target.value as Language)}
              className="bg-transparent text-xs font-medium text-stone-800 dark:text-stone-100 focus:outline-none cursor-pointer"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option
                  key={opt.code}
                  value={opt.code}
                  className="bg-white dark:bg-[#1A1917] text-stone-900 dark:text-stone-100"
                >
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => handleSelect('projects')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#1C1917] hover:bg-stone-800 dark:bg-amber-600 dark:hover:bg-amber-500 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#92400E]"
          >
            {t.nav.viewLedger}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1A1917] px-6 py-4 space-y-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`block w-full text-left py-2.5 text-sm font-medium border-b border-stone-100 dark:border-stone-800 last:border-b-0 ${
                activeView === item.id
                  ? 'text-[#92400E] dark:text-amber-400 font-semibold'
                  : 'text-stone-700 dark:text-stone-300'
              }`}
            >
              {item.label}
            </button>
          ))}

          <div
            role="group"
            aria-label={t.footer.languageAria}
            className="grid grid-cols-3 gap-1.5 pt-1"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLanguage(opt.code)}
                className={`py-2 text-xs font-medium border transition-colors ${
                  language === opt.code
                    ? 'border-[#92400E] dark:border-amber-400 bg-amber-50/70 dark:bg-amber-950/35 text-[#92400E] dark:text-amber-300 font-semibold'
                    : 'border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleSelect('projects')}
            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#1C1917] hover:bg-stone-800 dark:bg-amber-600 dark:hover:bg-amber-500"
          >
            {t.nav.viewLedger}
          </button>
        </div>
      )}
    </header>
  );
}
