import React, { useEffect, useState } from 'react';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  AlertCircle,
  CheckCircle2,
  FolderPlus,
  LogOut,
  Pencil,
  ShieldCheck,
  Trash2,
  UserPlus,
} from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import { PortalTranslations } from '../i18n/translations';
import {
  deleteConstructionProject,
  fetchAdmins,
  grantAdminRole,
  saveConstructionProject,
  seedBaselineProjects,
  validateProjectDraft,
} from '../services/firestoreService';
import {
  AdminUserRecord,
  BOOTSTRAP_ADMIN_EMAIL,
  ConstructionProject,
  EAC_COUNTRIES,
  EacCountry,
  PROJECT_STATUSES,
  PortalView,
  ProjectDraftInput,
  ProjectStatus,
  SECTOR_CATEGORIES,
  SectorCategory,
} from '../types/portal';
import {
  formatCurrencyUsd,
  ProjectStatusLabel,
  TfpEmblem,
} from './InstitutionalAssets';

interface DirectorWorkspaceViewProps {
  authReady: boolean;
  currentUser: User | null;
  isAdmin: boolean;
  checkingAdmin: boolean;
  projects: ConstructionProject[];
  isUsingBaselinePreview: boolean;
  onRefreshProjects: () => Promise<void>;
  onNavigate: (view: PortalView) => void;
  t: PortalTranslations;
}

const EMPTY_PROJECT_DRAFT: ProjectDraftInput = {
  code: 'EAC-CON-07',
  title: '',
  country: 'Kenya',
  location: '',
  sectorCategory: 'Civil Works',
  status: 'Procurement',
  allocatedBudgetUsd: 5000000,
  disbursedUsd: 0,
  completionPercent: 0,
  contractorName: '',
  targetCompletionDate: 'Q4 2027',
  summary: '',
};

export function DirectorWorkspaceView({
  authReady,
  currentUser,
  isAdmin,
  checkingAdmin,
  projects,
  isUsingBaselinePreview,
  onRefreshProjects,
  onNavigate,
  t,
}: DirectorWorkspaceViewProps) {
  const [workspaceTab, setWorkspaceTab] = useState<'portfolio' | 'access'>('portfolio');
  const [authError, setAuthError] = useState<string | null>(null);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  // Portfolio editor state
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [projectDraft, setProjectDraft] = useState<ProjectDraftInput>(EMPTY_PROJECT_DRAFT);
  const [projectFormError, setProjectFormError] = useState<string | null>(null);
  const [savingProject, setSavingProject] = useState(false);
  const [seedingBaseline, setSeedingBaseline] = useState(false);

  // Admin registry state
  const [admins, setAdmins] = useState<AdminUserRecord[]>([]);
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminRole, setNewAdminRole] = useState<'director' | 'officer'>('officer');
  const [savingAdmin, setSavingAdmin] = useState(false);

  useEffect(() => {
    if (!authReady || !currentUser || !isAdmin || workspaceTab !== 'access') {
      return;
    }
    fetchAdmins()
      .then(setAdmins)
      .catch(() => {
        // handled quietly if empty
      });
  }, [authReady, currentUser, isAdmin, workspaceTab]);

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google sign-in was cancelled.');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setFeedbackBanner(null);
  };

  const handleOpenNewProject = () => {
    setEditingProjectId(null);
    setProjectDraft(EMPTY_PROJECT_DRAFT);
    setProjectFormError(null);
    setShowProjectForm(true);
  };

  const handleEditProject = (project: ConstructionProject) => {
    setEditingProjectId(project.id);
    setProjectDraft({
      code: project.code,
      title: project.title,
      country: project.country,
      location: project.location,
      sectorCategory: project.sectorCategory,
      status: project.status,
      allocatedBudgetUsd: project.allocatedBudgetUsd,
      disbursedUsd: project.disbursedUsd,
      completionPercent: project.completionPercent,
      contractorName: project.contractorName,
      targetCompletionDate: project.targetCompletionDate,
      summary: project.summary,
    });
    setProjectFormError(null);
    setShowProjectForm(true);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setProjectFormError(null);
    const errMsg = validateProjectDraft(projectDraft);
    if (errMsg) {
      setProjectFormError(errMsg);
      return;
    }
    setSavingProject(true);
    try {
      await saveConstructionProject(projectDraft, editingProjectId ?? undefined);
      await onRefreshProjects();
      setShowProjectForm(false);
      setFeedbackBanner(
        `Saved construction package ${projectDraft.code.toUpperCase()} to EAC ledger.`
      );
    } catch (err) {
      setProjectFormError(err instanceof Error ? err.message : 'Unable to save project.');
    } finally {
      setSavingProject(false);
    }
  };

  const handleDeleteProject = async (project: ConstructionProject) => {
    if (project.isBaselinePreview) return;
    setFeedbackBanner(null);
    try {
      await deleteConstructionProject(project.id);
      await onRefreshProjects();
      setFeedbackBanner(`Removed ${project.code} from the EAC portfolio ledger.`);
    } catch (err) {
      setProjectFormError(err instanceof Error ? err.message : 'Unable to delete project.');
    }
  };

  const handleSeedBaseline = async () => {
    setSeedingBaseline(true);
    setFeedbackBanner(null);
    try {
      await seedBaselineProjects();
      await onRefreshProjects();
      setFeedbackBanner('Published the 6 baseline EAC Construction Sector packages to Firestore.');
    } catch (err) {
      setProjectFormError(err instanceof Error ? err.message : 'Unable to initialize records.');
    } finally {
      setSeedingBaseline(false);
    }
  };

  const handleGrantAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingAdmin(true);
    setFeedbackBanner(null);
    setAuthError(null);
    try {
      await grantAdminRole(newAdminUid, newAdminEmail, newAdminRole);
      const updated = await fetchAdmins();
      setAdmins(updated);
      setNewAdminUid('');
      setNewAdminEmail('');
      setFeedbackBanner('Granted Zonal Office access to staff member.');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to grant access.');
    } finally {
      setSavingAdmin(false);
    }
  };

  const inputClass =
    'mt-1 w-full px-3 py-2 text-sm text-stone-900 dark:text-stone-100 bg-white dark:bg-[#151412] border border-stone-300 dark:border-stone-700 focus:outline-none focus:border-[#92400E] dark:focus:border-amber-400';

  if (!authReady || checkingAdmin) {
    return (
      <div className="bg-[#F5F4F0] dark:bg-[#111110] min-h-[calc(100vh-4rem)] flex items-center justify-center p-6">
        <div className="bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 px-8 py-6 text-sm text-stone-600 dark:text-stone-300">
          {t.workspace.verifying}
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="bg-[#F5F4F0] dark:bg-[#111110] min-h-[calc(100vh-4rem)] flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 p-8 sm:p-10">
          <div className="flex items-center gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
            <TfpEmblem className="w-12 h-12 shrink-0" />
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#92400E] dark:text-amber-400">
                {t.workspace.officeName}
              </p>
              <h1 className="mt-1 font-display text-2xl font-semibold text-stone-950 dark:text-stone-50">
                {t.workspace.signInTitle}
              </h1>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
            {t.workspace.signInBody}
          </p>

          {authError && (
            <div className="mt-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/70 p-3 text-xs text-red-800 dark:text-red-200">
              {authError}
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSignIn}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#92400E] hover:bg-[#78350F] dark:bg-amber-600 dark:hover:bg-amber-500 transition-colors"
            >
              {t.workspace.signInButton}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="px-4 py-2.5 text-sm font-medium text-stone-700 dark:text-stone-200 border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800"
            >
              {t.workspace.returnOverview}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="bg-[#F5F4F0] dark:bg-[#111110] min-h-[calc(100vh-4rem)] flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 p-8">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#92400E] dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h1 className="font-display text-2xl font-semibold text-stone-950 dark:text-stone-50">
                {t.workspace.authRequiredTitle}
              </h1>
              <p className="mt-2 text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                {t.workspace.authRequiredBody(currentUser.email ?? '')}
              </p>
              <div className="mt-4 bg-[#F5F4F0] dark:bg-[#151412] border border-stone-200 dark:border-stone-800 p-3 text-xs font-mono text-stone-700 dark:text-stone-300">
                {t.workspace.userUidLabel}: {currentUser.uid}
              </div>
              <p className="mt-3 text-xs text-stone-500 dark:text-stone-400">
                {t.workspace.authAdminHint(BOOTSTRAP_ADMIN_EMAIL)}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#92400E] hover:bg-[#78350F] dark:bg-amber-600 dark:hover:bg-amber-500"
                >
                  {t.workspace.viewEacProjects}
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="px-4 py-2 text-xs font-medium text-stone-700 dark:text-stone-200 border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800"
                >
                  {t.workspace.signOut}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F4F0] dark:bg-[#111110] min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        {/* Workspace Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#92400E] dark:text-amber-400">
              {t.workspace.officeName} · {t.workspace.authorizedSession}
            </p>
            <h1 className="mt-1 font-display text-3xl font-semibold text-stone-950 dark:text-stone-50">
              {t.workspace.oversightHeading}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="text-xs font-mono text-stone-600 dark:text-stone-300">
              {currentUser.email}
            </span>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-stone-700 dark:text-stone-200 bg-white dark:bg-[#1A1917] border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t.workspace.signOut}</span>
            </button>
          </div>
        </div>

        {/* Workspace Navigation Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1 p-1 bg-[#E7E4DC] dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 rounded-lg overflow-x-auto">
            <button
              type="button"
              onClick={() => setWorkspaceTab('portfolio')}
              className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                workspaceTab === 'portfolio'
                  ? 'bg-white dark:bg-[#292623] text-stone-950 dark:text-white shadow-sm'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }`}
            >
              {t.workspace.tabs.portfolio(projects.length)}
            </button>
            <button
              type="button"
              onClick={() => setWorkspaceTab('access')}
              className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                workspaceTab === 'access'
                  ? 'bg-white dark:bg-[#292623] text-stone-950 dark:text-white shadow-sm'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }`}
            >
              {t.workspace.tabs.access}
            </button>
          </div>
        </div>

        {feedbackBanner && (
          <div className="mt-5 bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/70 px-4 py-3 flex items-center justify-between gap-3 text-xs text-emerald-800 dark:text-emerald-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{feedbackBanner}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedbackBanner(null)}
              className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white"
            >
              {t.workspace.dismiss}
            </button>
          </div>
        )}

        {/* TAB 1: EAC PORTFOLIO MANAGER */}
        {workspaceTab === 'portfolio' && (
          <div className="mt-6 space-y-6">
            <div className="bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-stone-950 dark:text-stone-50">
                  {t.workspace.portfolioSection.heading}
                </h2>
                <p className="text-xs text-stone-600 dark:text-stone-300">
                  {isUsingBaselinePreview
                    ? t.workspace.portfolioSection.baselineNotice
                    : t.workspace.portfolioSection.liveNotice}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {isUsingBaselinePreview && (
                  <button
                    type="button"
                    disabled={seedingBaseline}
                    onClick={handleSeedBaseline}
                    className="px-4 py-2 text-xs font-semibold text-[#92400E] dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/50 disabled:opacity-60"
                  >
                    {seedingBaseline
                      ? t.workspace.portfolioSection.publishingBaseline
                      : t.workspace.portfolioSection.publishBaseline}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleOpenNewProject}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#92400E] hover:bg-[#78350F] dark:bg-amber-600 dark:hover:bg-amber-500"
                >
                  <FolderPlus className="w-4 h-4" />
                  <span>{t.workspace.portfolioSection.addPackage}</span>
                </button>
              </div>
            </div>

            {showProjectForm && (
              <form
                onSubmit={handleSaveProject}
                className="bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 p-6 sm:p-8 space-y-5"
              >
                <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-stone-800">
                  <h3 className="font-display text-xl font-semibold text-stone-950 dark:text-stone-50">
                    {editingProjectId && !editingProjectId.startsWith('baseline-')
                      ? t.workspace.portfolioSection.editPackage(projectDraft.code)
                      : t.workspace.portfolioSection.newPackage}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowProjectForm(false)}
                    className="text-xs text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white"
                  >
                    {t.workspace.portfolioSection.cancel}
                  </button>
                </div>

                {projectFormError && (
                  <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/70 p-3 flex items-start gap-2 text-xs text-red-800 dark:text-red-200">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{projectFormError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                      {t.workspace.portfolioSection.codeLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={projectDraft.code}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({
                          ...prev,
                          code: e.target.value.toUpperCase(),
                        }))
                      }
                      className={`${inputClass} font-mono text-xs`}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                      {t.workspace.portfolioSection.titleLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={projectDraft.title}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({ ...prev, title: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                      {t.workspace.portfolioSection.stateLabel}
                    </label>
                    <select
                      value={projectDraft.country}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({
                          ...prev,
                          country: e.target.value as EacCountry,
                        }))
                      }
                      className={inputClass}
                    >
                      {EAC_COUNTRIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                      {t.workspace.portfolioSection.locationLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={projectDraft.location}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({ ...prev, location: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                      {t.workspace.portfolioSection.sectorLabel}
                    </label>
                    <select
                      value={projectDraft.sectorCategory}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({
                          ...prev,
                          sectorCategory: e.target.value as SectorCategory,
                        }))
                      }
                      className={inputClass}
                    >
                      {SECTOR_CATEGORIES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                      {t.workspace.portfolioSection.statusLabel}
                    </label>
                    <select
                      value={projectDraft.status}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({
                          ...prev,
                          status: e.target.value as ProjectStatus,
                        }))
                      }
                      className={inputClass}
                    >
                      {PROJECT_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {t.statuses[st]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                      {t.workspace.portfolioSection.allocatedLabel}
                    </label>
                    <input
                      type="number"
                      min={0}
                      required
                      value={projectDraft.allocatedBudgetUsd}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({
                          ...prev,
                          allocatedBudgetUsd: Number(e.target.value) || 0,
                        }))
                      }
                      className={`${inputClass} font-mono tabular-nums`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                      {t.workspace.portfolioSection.disbursedLabel}
                    </label>
                    <input
                      type="number"
                      min={0}
                      required
                      value={projectDraft.disbursedUsd}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({
                          ...prev,
                          disbursedUsd: Number(e.target.value) || 0,
                        }))
                      }
                      className={`${inputClass} font-mono tabular-nums`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                      {t.workspace.portfolioSection.completionLabel}
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      required
                      value={projectDraft.completionPercent}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({
                          ...prev,
                          completionPercent: Number(e.target.value) || 0,
                        }))
                      }
                      className={`${inputClass} font-mono tabular-nums`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                      {t.workspace.portfolioSection.contractorLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={projectDraft.contractorName}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({
                          ...prev,
                          contractorName: e.target.value,
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                      {t.workspace.portfolioSection.handoverLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={projectDraft.targetCompletionDate}
                      onChange={(e) =>
                        setProjectDraft((prev) => ({
                          ...prev,
                          targetCompletionDate: e.target.value,
                        }))
                      }
                      className={`${inputClass} font-mono`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                    {t.workspace.portfolioSection.summaryLabel}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={projectDraft.summary}
                    onChange={(e) =>
                      setProjectDraft((prev) => ({ ...prev, summary: e.target.value }))
                    }
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingProject}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#92400E] hover:bg-[#78350F] dark:bg-amber-600 dark:hover:bg-amber-500 disabled:opacity-60"
                >
                  {savingProject
                    ? t.workspace.portfolioSection.savingPackage
                    : t.workspace.portfolioSection.savePackage}
                </button>
              </form>
            )}

            {/* Portfolio Table */}
            <div className="bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-800 bg-[#ECEAE4] dark:bg-[#151412] text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <th className="py-3 px-4">{t.workspace.portfolioSection.tableCode}</th>
                    <th className="py-3 px-4">{t.workspace.portfolioSection.tableTitle}</th>
                    <th className="py-3 px-4">{t.workspace.portfolioSection.tableStatus}</th>
                    <th className="py-3 px-4 text-right">
                      {t.workspace.portfolioSection.tableAllocated}
                    </th>
                    <th className="py-3 px-4 text-right">
                      {t.workspace.portfolioSection.tableProgress}
                    </th>
                    <th className="py-3 px-4 text-right">
                      {t.workspace.portfolioSection.tableActions}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800 text-sm">
                  {projects.map((p) => (
                    <tr key={p.id} className="hover:bg-stone-50 dark:hover:bg-stone-800/40">
                      <td className="py-3 px-4 font-mono text-xs font-semibold text-[#92400E] dark:text-amber-400 whitespace-nowrap">
                        {p.code}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium text-stone-900 dark:text-stone-100">{p.title}</p>
                        <p className="text-xs text-stone-500 dark:text-stone-400">
                          {p.country} · {p.location}
                        </p>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <ProjectStatusLabel status={p.status} label={t.statuses[p.status]} />
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-xs text-stone-900 dark:text-stone-100 tabular-nums whitespace-nowrap">
                        {formatCurrencyUsd(p.allocatedBudgetUsd)}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-xs text-stone-900 dark:text-stone-100 tabular-nums whitespace-nowrap">
                        {p.completionPercent}%
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleEditProject(p)}
                            className="p-1.5 text-stone-600 dark:text-stone-300 hover:text-[#92400E] dark:hover:text-amber-400 border border-stone-200 dark:border-stone-700"
                            aria-label={`Edit ${p.code}`}
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          {!p.isBaselinePreview && (
                            <button
                              type="button"
                              onClick={() => handleDeleteProject(p)}
                              className="p-1.5 text-stone-600 dark:text-stone-300 hover:text-red-700 dark:hover:text-red-400 border border-stone-200 dark:border-stone-700"
                              aria-label={`Delete ${p.code}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: ZONAL OFFICE ACCESS */}
        {workspaceTab === 'access' && (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleGrantAdmin}
              className="lg:col-span-5 bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 p-6 space-y-4"
            >
              <div className="flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-[#92400E] dark:text-amber-400" />
                <h2 className="text-base font-semibold text-stone-950 dark:text-stone-50">
                  {t.workspace.accessSection.heading}
                </h2>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-300">
                {t.workspace.accessSection.subtitle}
              </p>

              {authError && (
                <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/70 p-3 text-xs text-red-800 dark:text-red-200">
                  {authError}
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                  {t.workspace.accessSection.uidLabel}
                </label>
                <input
                  type="text"
                  required
                  value={newAdminUid}
                  onChange={(e) => setNewAdminUid(e.target.value)}
                  placeholder={t.workspace.accessSection.uidPlaceholder}
                  className={`${inputClass} font-mono text-xs`}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                  {t.workspace.accessSection.emailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={newAdminEmail}
                  onChange={(e) => setNewAdminEmail(e.target.value)}
                  placeholder="officer@trustfundproject.com"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                  {t.workspace.accessSection.roleLabel}
                </label>
                <select
                  value={newAdminRole}
                  onChange={(e) =>
                    setNewAdminRole(e.target.value === 'director' ? 'director' : 'officer')
                  }
                  className={inputClass}
                >
                  <option value="officer">{t.workspace.accessSection.roleOfficer}</option>
                  <option value="director">{t.workspace.accessSection.roleDirector}</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={savingAdmin}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#92400E] hover:bg-[#78350F] dark:bg-amber-600 dark:hover:bg-amber-500 disabled:opacity-60"
              >
                {savingAdmin
                  ? t.workspace.accessSection.granting
                  : t.workspace.accessSection.grantAccess}
              </button>
            </form>

            <div className="lg:col-span-7 bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 p-6">
              <h2 className="text-base font-semibold text-stone-950 dark:text-stone-50">
                {t.workspace.accessSection.registryHeading}
              </h2>
              <div className="mt-4 divide-y divide-stone-200 dark:divide-stone-800 border-t border-stone-200 dark:border-stone-800 text-sm">
                <div className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-stone-900 dark:text-stone-100">
                      {BOOTSTRAP_ADMIN_EMAIL}
                    </p>
                    <p className="text-xs font-mono text-stone-500 dark:text-stone-400">
                      {t.workspace.accessSection.primaryDirectorNote}
                    </p>
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#92400E] dark:text-amber-400">
                    {t.workspace.accessSection.directorBadge}
                  </span>
                </div>
                {admins.map((admin) => (
                  <div
                    key={admin.uid}
                    className="py-3 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-medium text-stone-900 dark:text-stone-100">
                        {admin.email}
                      </p>
                      <p className="text-xs font-mono text-stone-500 dark:text-stone-400">
                        UID: {admin.uid}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-stone-700 dark:text-stone-300 capitalize">
                      {admin.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
