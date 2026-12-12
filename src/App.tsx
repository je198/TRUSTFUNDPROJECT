import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { Moon, Sun } from 'lucide-react';
import { auth } from './firebase';
import { BASELINE_PROJECTS_PREVIEW, TENDER_BRIEF } from './data/baselineData';
import { Language, LANGUAGE_OPTIONS, TRANSLATIONS } from './i18n/translations';
import { checkAdminAccess, fetchProjects } from './services/firestoreService';
import { ConstructionProject, PortalView } from './types/portal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TopBar } from './components/TopBar';
import { OverviewView } from './components/OverviewView';
import { EacProjectsView } from './components/EacProjectsView';
import { DirectorWorkspaceView } from './components/DirectorWorkspaceView';

type ThemeMode = 'dark' | 'light';

function PortalShell() {
  const [activeView, setActiveView] = useState<PortalView>('overview');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('tfp-theme-mode');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('tfp-language');
    return saved === 'sw' || saved === 'fr' ? saved : 'en';
  });

  // Firebase Auth Readiness Gate
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingAdmin, setCheckingAdmin] = useState(false);

  // EAC Construction Portfolio state
  const [firestoreProjects, setFirestoreProjects] = useState<ConstructionProject[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('tfp-theme-mode', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem('tfp-language', language);
  }, [language]);

  const t = TRANSLATIONS[language];

  const loadProjects = useCallback(async () => {
    setProjectsLoading(true);
    try {
      const items = await fetchProjects();
      setFirestoreProjects(items);
    } catch {
      // Keep baseline preview available if offline/unavailable
    } finally {
      setProjectsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      setAuthReady(true);
      if (user) {
        setCheckingAdmin(true);
        const allowed = await checkAdminAccess(user);
        setIsAdmin(allowed);
        setCheckingAdmin(false);
      } else {
        setIsAdmin(false);
        setCheckingAdmin(false);
      }
    });
    return unsubscribe;
  }, []);

  const displayedProjects = useMemo(() => {
    return firestoreProjects.length > 0 ? firestoreProjects : BASELINE_PROJECTS_PREVIEW;
  }, [firestoreProjects]);

  const isUsingBaselinePreview = firestoreProjects.length === 0;

  const totalFundUsd = useMemo(
    () => displayedProjects.reduce((sum, p) => sum + p.allocatedBudgetUsd, 0),
    [displayedProjects]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F4F0] dark:bg-[#111110] text-stone-900 dark:text-stone-100">
      <TopBar
        activeView={activeView}
        onNavigate={setActiveView}
        language={language}
        onChangeLanguage={setLanguage}
        t={t}
      />

      <main className="flex-1">
        {activeView === 'overview' && (
          <OverviewView
            onNavigate={setActiveView}
            activeProjectCount={displayedProjects.length}
            totalFundUsd={totalFundUsd}
            t={t}
          />
        )}

        {activeView === 'projects' && (
          <EacProjectsView
            projects={displayedProjects}
            loading={projectsLoading}
            isUsingBaselinePreview={isUsingBaselinePreview}
            onNavigate={setActiveView}
            t={t}
          />
        )}

        {activeView === 'workspace' && (
          <DirectorWorkspaceView
            authReady={authReady}
            currentUser={currentUser}
            isAdmin={isAdmin}
            checkingAdmin={checkingAdmin}
            projects={displayedProjects}
            isUsingBaselinePreview={isUsingBaselinePreview}
            onRefreshProjects={loadProjects}
            onNavigate={setActiveView}
            t={t}
          />
        )}
      </main>

      <footer className="no-print bg-white dark:bg-[#1A1917] border-t border-stone-200 dark:border-stone-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-stone-500 dark:text-stone-400">
          <div>
            <span className="font-semibold text-stone-800 dark:text-stone-200">
              {t.footer.orgTitle}
            </span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{t.footer.sponsorAttribution}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span className="font-mono">{TENDER_BRIEF.poBox}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap items-center gap-3 font-mono">
              <a
                href={TENDER_BRIEF.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#92400E] dark:hover:text-amber-400 hover:underline"
              >
                {TENDER_BRIEF.portalUrl}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${TENDER_BRIEF.contactEmail}`}
                className="hover:text-[#92400E] dark:hover:text-amber-400 hover:underline"
              >
                {TENDER_BRIEF.contactEmail}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`tel:${TENDER_BRIEF.phone}`}
                className="hover:text-[#92400E] dark:hover:text-amber-400 hover:underline"
              >
                {TENDER_BRIEF.phone}
              </a>
            </div>

            <div
              role="group"
              aria-label={t.footer.languageAria}
              className="inline-flex items-center gap-1 p-1 bg-stone-100 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 rounded-lg"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLanguage(opt.code)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    language === opt.code
                      ? 'bg-white dark:bg-stone-900 text-stone-950 dark:text-white shadow-sm'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label={t.footer.themeAria}
              className="inline-flex items-center gap-1 p-1 bg-stone-100 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 rounded-lg"
            >
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  theme === 'light'
                    ? 'bg-white text-stone-950 shadow-sm'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                }`}
              >
                <Sun className="w-3 h-3" />
                <span>{t.footer.light}</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  theme === 'dark'
                    ? 'bg-white dark:bg-stone-900 text-stone-950 dark:text-white shadow-sm'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                }`}
              >
                <Moon className="w-3 h-3" />
                <span>{t.footer.dark}</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PortalShell />
    </ErrorBoundary>
  );
}
