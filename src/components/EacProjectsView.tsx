import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Search,
  X,
} from 'lucide-react';
import {
  CORRIDOR_GALLERY_IDS,
  FIELD_GALLERY,
  FieldGalleryItem,
  PROJECT_SITE_GALLERY_IDS,
} from '../data/baselineData';
import { PortalTranslations } from '../i18n/translations';
import {
  ConstructionProject,
  EAC_COUNTRIES,
  EacCountry,
  PROJECT_STATUSES,
  PortalView,
  ProjectStatus,
} from '../types/portal';
import {
  formatCurrencyUsd,
  formatDateShort,
  ProjectStatusLabel,
  ResilientImage,
} from './InstitutionalAssets';

interface EacProjectsViewProps {
  projects: ConstructionProject[];
  loading: boolean;
  isUsingBaselinePreview: boolean;
  onNavigate: (view: PortalView) => void;
  t: PortalTranslations;
}

export function EacProjectsView({
  projects,
  loading,
  isUsingBaselinePreview,
  onNavigate,
  t,
}: EacProjectsViewProps) {
  const [statusFilter, setStatusFilter] = useState<'All' | ProjectStatus>('All');
  const [countryFilter, setCountryFilter] = useState<'All' | EacCountry>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [lightboxItem, setLightboxItem] = useState<FieldGalleryItem | null>(null);

  const corridorPhotos = useMemo(
    () =>
      CORRIDOR_GALLERY_IDS.map((id) => FIELD_GALLERY.find((item) => item.id === id)).filter(
        (item): item is FieldGalleryItem => Boolean(item)
      ),
    []
  );

  const getLocalizedGallery = (item: FieldGalleryItem) => {
    const localized = t.galleryItems[item.id];
    return localized ?? { kicker: item.kicker, title: item.title, caption: item.caption };
  };

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      if (statusFilter !== 'All' && p.status !== statusFilter) return false;
      if (countryFilter !== 'All' && p.country !== countryFilter) return false;
      if (!q) return true;
      return (
        p.code.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.contractorName.toLowerCase().includes(q) ||
        p.sectorCategory.toLowerCase().includes(q)
      );
    });
  }, [projects, statusFilter, countryFilter, searchQuery]);

  const metrics = useMemo(() => {
    const totalAllocated = projects.reduce((sum, p) => sum + p.allocatedBudgetUsd, 0);
    const totalDisbursed = projects.reduce((sum, p) => sum + p.disbursedUsd, 0);
    const activeCount = projects.filter((p) => p.status === 'Active Works').length;
    const avgProgress =
      projects.length > 0
        ? Math.round(
            projects.reduce((sum, p) => sum + p.completionPercent, 0) / projects.length
          )
        : 0;
    const utilizationPct =
      totalAllocated > 0 ? Math.round((totalDisbursed / totalAllocated) * 100) : 0;
    return { totalAllocated, totalDisbursed, activeCount, avgProgress, utilizationPct };
  }, [projects]);

  const selectedProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) ?? null,
    [projects, selectedProjectId]
  );

  const handleResetFilters = () => {
    setStatusFilter('All');
    setCountryFilter('All');
    setSearchQuery('');
  };

  return (
    <div className="bg-[#F5F4F0] dark:bg-[#111110] min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#92400E] dark:text-amber-400">
              {t.projects.eyebrow}
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-semibold text-stone-950 dark:text-stone-50 [text-wrap:balance]">
              {t.projects.heading}
            </h1>
            <p className="mt-2 text-sm text-stone-600 dark:text-stone-300 max-w-2xl">
              {t.projects.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            {isUsingBaselinePreview && (
              <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
                {t.projects.baselineBadge}
              </span>
            )}
            <button
              type="button"
              onClick={() => onNavigate('workspace')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-stone-800 dark:text-stone-100 bg-white dark:bg-[#1A1917] border border-stone-300 dark:border-stone-700 hover:border-stone-500 dark:hover:border-stone-500 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.projects.managePortfolio}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 4-Column Tabular KPI Strip */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 divide-y sm:divide-y-0 sm:divide-x divide-stone-200 dark:divide-stone-800">
          <div className="p-6">
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {t.projects.kpis.totalAllocation}
            </p>
            <p className="mt-2 font-mono text-2xl font-semibold text-stone-950 dark:text-stone-50 tabular-nums">
              {formatCurrencyUsd(metrics.totalAllocated)}
            </p>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400 tabular-nums">
              {t.projects.kpis.acrossPackages(projects.length)}
            </p>
          </div>
          <div className="p-6">
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {t.projects.kpis.disbursedToDate}
            </p>
            <p className="mt-2 font-mono text-2xl font-semibold text-[#92400E] dark:text-amber-400 tabular-nums">
              {formatCurrencyUsd(metrics.totalDisbursed)}
            </p>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400 tabular-nums">
              {t.projects.kpis.utilizationRatio(metrics.utilizationPct)}
            </p>
          </div>
          <div className="p-6">
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {t.projects.kpis.activeSites}
            </p>
            <p className="mt-2 font-mono text-2xl font-semibold text-stone-950 dark:text-stone-50 tabular-nums">
              {metrics.activeCount}
            </p>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              {t.projects.kpis.activeSupervision}
            </p>
          </div>
          <div className="p-6">
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {t.projects.kpis.avgCompletion}
            </p>
            <p className="mt-2 font-mono text-2xl font-semibold text-emerald-800 dark:text-emerald-400 tabular-nums">
              {metrics.avgProgress}%
            </p>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              {t.projects.kpis.weightedPortfolio}
            </p>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-6 bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter projects by execution status"
            className="flex items-center gap-1 p-1 bg-stone-100 dark:bg-stone-900 rounded-lg overflow-x-auto"
          >
            {(['All', ...PROJECT_STATUSES] as const).map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white dark:bg-[#292623] text-stone-950 dark:text-white shadow-sm'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                  }`}
                >
                  {status === 'All' ? t.projects.filters.allProjects : t.statuses[status]}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <select
              aria-label={t.projects.filters.allStates}
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value as 'All' | EacCountry)}
              className="px-3 py-2 text-xs font-medium text-stone-800 dark:text-stone-100 bg-white dark:bg-[#151412] border border-stone-300 dark:border-stone-700 focus:outline-none focus:border-[#92400E] dark:focus:border-amber-400"
            >
              <option value="All">{t.projects.filters.allStates}</option>
              {EAC_COUNTRIES.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>

            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.projects.filters.searchPlaceholder}
                className="w-full sm:w-64 pl-9 pr-3 py-2 text-xs text-stone-900 dark:text-stone-100 bg-white dark:bg-[#151412] border border-stone-300 dark:border-stone-700 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:outline-none focus:border-[#92400E] dark:focus:border-amber-400"
              />
            </div>
          </div>
        </div>

        {/* High-Density Tabular Ledger */}
        <div className="mt-6 bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 overflow-hidden">
          {loading ? (
            <div className="divide-y divide-stone-200 dark:divide-stone-800">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div
                  key={idx}
                  className="px-6 py-4 flex items-center justify-between gap-4 animate-pulse"
                >
                  <div className="space-y-2 flex-1">
                    <div className="h-3.5 w-32 bg-stone-200 dark:bg-stone-800" />
                    <div className="h-4 w-72 bg-stone-200 dark:bg-stone-800" />
                  </div>
                  <div className="h-4 w-28 bg-stone-200 dark:bg-stone-800" />
                  <div className="h-4 w-20 bg-stone-200 dark:bg-stone-800" />
                </div>
              ))}
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="p-12 text-center">
              <Building2 className="w-8 h-8 text-stone-400 mx-auto" />
              <h2 className="mt-3 text-base font-semibold text-stone-900 dark:text-stone-100">
                {t.projects.filters.emptyTitle}
              </h2>
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                {t.projects.filters.emptyBody}
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 px-4 py-2 text-xs font-semibold text-white bg-[#92400E] hover:bg-[#78350F] dark:bg-amber-600 dark:hover:bg-amber-500 transition-colors"
              >
                {t.projects.filters.resetFilters}
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-800 bg-[#ECEAE4] dark:bg-[#151412] text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <th className="py-3 px-5 whitespace-nowrap">{t.projects.table.code}</th>
                    <th className="py-3 px-5">{t.projects.table.projectSector}</th>
                    <th className="py-3 px-5 whitespace-nowrap">{t.projects.table.partnerState}</th>
                    <th className="py-3 px-5 whitespace-nowrap">{t.projects.table.status}</th>
                    <th className="py-3 px-5 text-right whitespace-nowrap">
                      {t.projects.table.allocatedUsd}
                    </th>
                    <th className="py-3 px-5 text-right whitespace-nowrap">
                      {t.projects.table.disbursedUsd}
                    </th>
                    <th className="py-3 px-5 text-right whitespace-nowrap">
                      {t.projects.table.progress}
                    </th>
                    <th className="py-3 px-5 whitespace-nowrap">{t.projects.table.handover}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800 text-sm">
                  {filteredProjects.map((project) => {
                    const isSelected = project.id === selectedProjectId;
                    return (
                      <tr
                        key={project.id}
                        onClick={() => setSelectedProjectId(project.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-amber-50/70 dark:bg-amber-950/30'
                            : 'hover:bg-stone-50 dark:hover:bg-stone-800/50'
                        }`}
                      >
                        <td className="py-3.5 px-5 font-mono text-xs font-semibold text-[#92400E] dark:text-amber-400 whitespace-nowrap">
                          {project.code}
                        </td>
                        <td className="py-3.5 px-5 min-w-[240px]">
                          <p className="font-medium text-stone-900 dark:text-stone-100">
                            {project.title}
                          </p>
                          <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                            {project.sectorCategory} · {project.contractorName}
                          </p>
                        </td>
                        <td className="py-3.5 px-5 text-xs text-stone-700 dark:text-stone-300 whitespace-nowrap">
                          {project.country}
                        </td>
                        <td className="py-3.5 px-5 whitespace-nowrap">
                          <ProjectStatusLabel
                            status={project.status}
                            label={t.statuses[project.status]}
                          />
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono text-xs font-medium text-stone-900 dark:text-stone-100 tabular-nums whitespace-nowrap">
                          {formatCurrencyUsd(project.allocatedBudgetUsd)}
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono text-xs text-stone-700 dark:text-stone-300 tabular-nums whitespace-nowrap">
                          {formatCurrencyUsd(project.disbursedUsd)}
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono text-xs font-semibold text-stone-900 dark:text-stone-100 tabular-nums whitespace-nowrap">
                          {project.completionPercent}%
                        </td>
                        <td className="py-3.5 px-5 font-mono text-xs text-stone-600 dark:text-stone-400 whitespace-nowrap">
                          {project.targetCompletionDate}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Civil & Corridor Construction Site Photography */}
        <div className="mt-12 pt-10 border-t border-stone-200 dark:border-stone-800">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#92400E] dark:text-amber-400">
              {t.projects.sitePhotos.eyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold text-stone-950 dark:text-stone-50">
              {t.projects.sitePhotos.heading}
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {corridorPhotos.map((item) => {
              const copy = getLocalizedGallery(item);
              return (
                <figure
                  key={item.id}
                  className="bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 p-3.5 flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="aspect-[4/3] overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#92400E]"
                  >
                    <ResilientImage
                      src={item.src}
                      alt={copy.title}
                      fallbackTitle={copy.title}
                      fallbackSubtitle={copy.kicker}
                      className="w-full h-full object-cover transition-transform duration-200 hover:scale-[1.02]"
                    />
                  </button>
                  <figcaption className="mt-3 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                        {copy.kicker}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-stone-900 dark:text-stone-100">
                        {copy.title}
                      </p>
                    </div>
                    <p className="mt-1.5 text-xs font-display italic text-stone-500 dark:text-stone-400">
                      {item.figure} — {copy.caption}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </div>

      {/* Project Detail & Disbursement Drawer */}
      {selectedProject && (() => {
        const sitePhotoId = PROJECT_SITE_GALLERY_IDS[selectedProject.code];
        const sitePhoto = sitePhotoId
          ? FIELD_GALLERY.find((item) => item.id === sitePhotoId)
          : undefined;
        const siteCopy = sitePhoto ? getLocalizedGallery(sitePhoto) : null;
        return (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
          className="fixed inset-0 z-50 bg-stone-950/65 flex justify-end"
        >
          <div className="bg-white dark:bg-[#1A1917] w-full max-w-xl h-full overflow-y-auto border-l border-stone-200 dark:border-stone-800 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-stone-200 dark:border-stone-800">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#92400E] dark:text-amber-400">
                    {selectedProject.code} · {selectedProject.country}
                  </p>
                  <h2
                    id="project-drawer-title"
                    className="mt-1.5 font-display text-2xl font-semibold text-stone-950 dark:text-stone-50"
                  >
                    {selectedProject.title}
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label={t.projects.drawer.closeLabel}
                  onClick={() => setSelectedProjectId(null)}
                  className="p-2 text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white border border-stone-200 dark:border-stone-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 bg-[#F5F4F0] dark:bg-[#151412] border border-stone-200 dark:border-stone-800 p-5">
                <div>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    {t.projects.drawer.allocatedBudget}
                  </p>
                  <p className="mt-1 font-mono text-lg font-semibold text-stone-950 dark:text-stone-50 tabular-nums">
                    {formatCurrencyUsd(selectedProject.allocatedBudgetUsd)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    {t.projects.drawer.capitalDisbursed}
                  </p>
                  <p className="mt-1 font-mono text-lg font-semibold text-[#92400E] dark:text-amber-400 tabular-nums">
                    {formatCurrencyUsd(selectedProject.disbursedUsd)}
                  </p>
                </div>
                <div className="col-span-2 pt-3 border-t border-stone-200 dark:border-stone-800">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-stone-600 dark:text-stone-300">
                      {t.projects.drawer.physicalCompletion}
                    </span>
                    <span className="font-mono font-semibold text-stone-950 dark:text-stone-50 tabular-nums">
                      {selectedProject.completionPercent}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 bg-stone-200 dark:bg-stone-800 overflow-hidden">
                    <div
                      className="h-full bg-[#92400E] dark:bg-amber-500"
                      style={{ width: `${Math.min(100, selectedProject.completionPercent)}%` }}
                    />
                  </div>
                </div>
              </div>

              <dl className="mt-6 divide-y divide-stone-200 dark:divide-stone-800 text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-stone-500 dark:text-stone-400">
                    {t.projects.drawer.executionStatus}
                  </dt>
                  <dd>
                    <ProjectStatusLabel
                      status={selectedProject.status}
                      label={t.statuses[selectedProject.status]}
                    />
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-stone-500 dark:text-stone-400">
                    {t.projects.drawer.sectorCategory}
                  </dt>
                  <dd className="font-medium text-stone-900 dark:text-stone-100">
                    {selectedProject.sectorCategory}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-stone-500 dark:text-stone-400">
                    {t.projects.drawer.corridorLocality}
                  </dt>
                  <dd className="font-medium text-stone-900 dark:text-stone-100">
                    {selectedProject.location}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-stone-500 dark:text-stone-400">
                    {t.projects.drawer.leadContractor}
                  </dt>
                  <dd className="font-medium text-stone-900 dark:text-stone-100 text-right">
                    {selectedProject.contractorName}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-stone-500 dark:text-stone-400">
                    {t.projects.drawer.targetHandover}
                  </dt>
                  <dd className="font-mono text-xs font-medium text-stone-900 dark:text-stone-100">
                    {selectedProject.targetCompletionDate}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-stone-500 dark:text-stone-400">
                    {t.projects.drawer.lastUpdated}
                  </dt>
                  <dd className="font-mono text-xs text-stone-600 dark:text-stone-400">
                    {formatDateShort(selectedProject.updatedAtIso)}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <p className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  {t.projects.drawer.technicalScope}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  {selectedProject.summary}
                </p>
              </div>

              {sitePhoto && siteCopy && (
                <div className="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
                  <p className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    {t.projects.drawer.siteDocumentation}
                  </p>
                  <div className="mt-2.5 border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 overflow-hidden aspect-[16/9]">
                    <ResilientImage
                      src={sitePhoto.src}
                      alt={siteCopy.title}
                      fallbackTitle={siteCopy.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2 text-xs font-display italic text-stone-500 dark:text-stone-400">
                    {sitePhoto.figure} — {siteCopy.caption}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-8 pt-5 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedProjectId(null);
                  onNavigate('workspace');
                }}
                className="px-4 py-2.5 text-xs font-medium text-stone-800 dark:text-stone-100 bg-white dark:bg-[#23211E] border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
              >
                {t.projects.drawer.updateInWorkspace}
              </button>
            </div>
          </div>
        </div>
        );
      })()}

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-lightbox-title"
          className="fixed inset-0 z-50 bg-stone-950/75 flex items-center justify-center p-4 sm:p-6"
        >
          {(() => {
            const copy = getLocalizedGallery(lightboxItem);
            return (
              <div className="bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 max-w-4xl w-full p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-200 dark:border-stone-800">
                  <div>
                    <p className="text-xs font-mono text-[#92400E] dark:text-amber-400">
                      {lightboxItem.figure} · {copy.kicker}
                    </p>
                    <h3
                      id="project-lightbox-title"
                      className="mt-1 font-display text-xl font-semibold text-stone-950 dark:text-stone-50"
                    >
                      {copy.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    aria-label={t.projects.sitePhotos.closePreview}
                    onClick={() => setLightboxItem(null)}
                    className="p-2 text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white border border-stone-200 dark:border-stone-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="mt-4 border border-stone-200 dark:border-stone-800 max-h-[70vh] flex items-center justify-center overflow-hidden bg-stone-100 dark:bg-stone-900">
                  <ResilientImage
                    src={lightboxItem.src}
                    alt={copy.title}
                    fallbackTitle={copy.title}
                    className="max-h-[65vh] w-auto object-contain"
                  />
                </div>
                <p className="mt-3 text-xs font-display italic text-stone-600 dark:text-stone-300">
                  {copy.caption}
                </p>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
