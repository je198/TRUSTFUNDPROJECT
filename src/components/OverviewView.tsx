import React, { useState } from 'react';
import {
  ArrowRight,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import {
  FIELD_GALLERY,
  FieldGalleryItem,
  PORTAL_IMAGES,
  TENDER_BRIEF,
} from '../data/baselineData';
import { PortalTranslations } from '../i18n/translations';
import { PortalView } from '../types/portal';
import { ResilientImage, TfpEmblem } from './InstitutionalAssets';

interface OverviewViewProps {
  onNavigate: (view: PortalView) => void;
  activeProjectCount: number;
  totalFundUsd: number;
  t: PortalTranslations;
}

export function OverviewView({
  onNavigate,
  activeProjectCount,
  totalFundUsd,
  t,
}: OverviewViewProps) {
  const [lightboxItem, setLightboxItem] = useState<FieldGalleryItem | null>(null);

  const formattedFund = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(totalFundUsd);

  const getLocalizedGallery = (item: FieldGalleryItem) => {
    const localized = t.galleryItems[item.id];
    return localized
      ? {
          kicker: localized.kicker,
          title: localized.title,
          caption: localized.caption,
        }
      : {
          kicker: item.kicker,
          title: item.title,
          caption: item.caption,
        };
  };

  return (
    <div className="bg-[#F5F4F0] dark:bg-[#111110]">
      {/* Print-only official masthead */}
      <div className="hidden print-only border-b-2 border-stone-900 pb-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <TfpEmblem className="w-12 h-12" />
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-stone-600">
                {t.overview.authority.name}
              </p>
              <p className="text-sm font-semibold text-stone-900">
                {t.footer.sponsorAttribution}
              </p>
              <p className="text-xs text-stone-600">
                {TENDER_BRIEF.poBox} · {t.overview.authority.officialPortalLabel}:{' '}
                {TENDER_BRIEF.portalUrl} · {TENDER_BRIEF.contactEmail} · {TENDER_BRIEF.phone}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs font-mono font-semibold text-stone-900">
              Trust Fund Project E.A.C.
            </p>
            <p className="text-xs text-stone-600">{t.overview.printSubtitle}</p>
          </div>
        </div>
      </div>

      {/* Above-the-Fold Institutional Marquee Hero */}
      <section className="bg-white dark:bg-[#1A1917] border-b border-stone-200 dark:border-stone-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Editorial Summary Column */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#92400E] dark:text-amber-400 tracking-wide">
                  <span>{t.overview.sector}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.overview.eacLabel}</span>
                </div>

                <h1 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-stone-950 dark:text-stone-50 [text-wrap:balance]">
                  {t.overview.heroTitle}
                </h1>

                <p className="mt-4 text-sm font-medium text-stone-800 dark:text-amber-300/90 dark:tracking-[0.01em]">
                  {t.footer.sponsorAttribution}
                </p>

                <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-stone-600 dark:text-stone-300 dark:tracking-[0.01em] max-w-xl">
                  {t.overview.heroLead}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center gap-4 no-print">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#92400E] hover:bg-[#78350F] dark:bg-amber-600 dark:hover:bg-amber-500 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>{t.overview.exploreProjects}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('workspace')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-100 bg-white dark:bg-[#23211E] border border-stone-300 dark:border-stone-700 hover:border-stone-500 dark:hover:border-stone-500 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>{t.overview.directorWorkspace}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-3 py-2.5 text-xs font-medium text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Printer className="w-4 h-4" />
                  <span>{t.overview.printOverview}</span>
                </button>
              </div>
            </div>

            {/* Right Architectural Infrastructure Visual */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="relative flex-1 min-h-[280px] lg:min-h-[380px] border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 overflow-hidden">
                <ResilientImage
                  src={PORTAL_IMAGES.heroEstate}
                  alt={t.overview.heroAlt}
                  fallbackTitle={t.overview.heroFallbackTitle}
                  fallbackSubtitle={t.overview.heroFallbackSubtitle}
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-xs font-display italic text-stone-500 dark:text-stone-400">
                {t.overview.heroCaption}
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Operational Utility Strip */}
        <div className="border-t border-stone-200 dark:border-stone-800 bg-[#ECEAE4] dark:bg-[#151412]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-300/70 dark:divide-stone-800">
            <div className="py-4 sm:pr-6">
              <p className="text-[11px] uppercase tracking-widest text-stone-500 dark:text-stone-400">
                {t.overview.strip.directorateLabel}
              </p>
              <p className="mt-1 text-sm font-semibold text-stone-900 dark:text-stone-100">
                {t.overview.strip.directorateValue}
              </p>
            </div>
            <div className="py-4 sm:px-6">
              <p className="text-[11px] uppercase tracking-widest text-stone-500 dark:text-stone-400">
                {t.overview.strip.dutyHoursLabel}
              </p>
              <p className="mt-1 text-sm font-semibold text-stone-900 dark:text-stone-100">
                {t.overview.strip.dutyStation}
              </p>
              <p className="mt-0.5 font-mono text-xs text-stone-700 dark:text-stone-300">
                {TENDER_BRIEF.poBox}
              </p>
              <p className="mt-0.5 font-mono text-xs text-stone-600 dark:text-stone-300">
                {t.overview.strip.businessHoursValue}
              </p>
            </div>
            <div className="py-4 sm:px-6">
              <p className="text-[11px] uppercase tracking-widest text-stone-500 dark:text-stone-400">
                {t.overview.strip.portfolioLabel}
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                {activeProjectCount} {t.overview.strip.regionalWorksSuffix} · {formattedFund}
              </p>
            </div>
            <div className="py-4 sm:pl-6">
              <p className="text-[11px] uppercase tracking-widest text-stone-500 dark:text-stone-400">
                {t.overview.strip.portalLabel}
              </p>
              <p className="mt-1 font-mono text-xs sm:text-sm font-semibold text-[#92400E] dark:text-amber-400 break-all">
                <a
                  href={TENDER_BRIEF.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {TENDER_BRIEF.portalUrl}
                </a>
              </p>
              <p className="mt-0.5 font-mono text-xs text-stone-700 dark:text-stone-300 break-all">
                <a
                  href={`mailto:${TENDER_BRIEF.contactEmail}`}
                  className="hover:text-[#92400E] dark:hover:text-amber-400 hover:underline"
                >
                  {TENDER_BRIEF.contactEmail}
                </a>
              </p>
              <p className="mt-0.5 font-mono text-xs text-stone-700 dark:text-stone-300">
                <a
                  href={`tel:${TENDER_BRIEF.phone}`}
                  className="hover:text-[#92400E] dark:hover:text-amber-400 hover:underline"
                >
                  {TENDER_BRIEF.phone}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Field Works Photographic Record + Issuing Authority Summary */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12 lg:py-16">
        {/* Institutional Authority Strip */}
        <div className="bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 p-6 sm:p-8 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <TfpEmblem className="w-14 h-14 shrink-0" />
              <div>
                <p className="text-[11px] font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
                  {t.overview.authority.eyebrow}
                </p>
                <p className="text-base font-semibold text-stone-950 dark:text-stone-50">
                  {t.overview.authority.name}
                </p>
                <p className="text-xs text-stone-600 dark:text-stone-300 mt-0.5">
                  {t.footer.sponsorAttribution}
                </p>
                <p className="text-xs font-mono text-stone-500 dark:text-stone-400 mt-1">
                  {TENDER_BRIEF.poBox}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm border-t lg:border-t-0 lg:border-l border-stone-200 dark:border-stone-800 pt-5 lg:pt-0 lg:pl-8">
              <div>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {t.overview.authority.sectorMandateLabel}
                </p>
                <p className="mt-1 font-medium text-stone-900 dark:text-stone-100">
                  {t.overview.authority.sectorMandateValue}
                </p>
              </div>
              <div>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {t.overview.authority.businessHoursLabel}
                </p>
                <p className="mt-1 font-mono text-xs text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#92400E] dark:text-amber-400 shrink-0" />
                  <span>{t.overview.strip.businessHoursValue}</span>
                </p>
                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                  {t.overview.authority.weekendClosed}
                </p>
              </div>
              <div>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {t.overview.authority.officialPortalLabel}
                </p>
                <p className="mt-1 font-mono text-xs text-[#92400E] dark:text-amber-400 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 shrink-0" />
                  <a
                    href={TENDER_BRIEF.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline break-all"
                  >
                    {TENDER_BRIEF.portalUrl}
                  </a>
                </p>
                <p className="mt-1 font-mono text-xs text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                  <a
                    href={`mailto:${TENDER_BRIEF.contactEmail}`}
                    className="hover:text-[#92400E] dark:hover:text-amber-400 hover:underline break-all"
                  >
                    {TENDER_BRIEF.contactEmail}
                  </a>
                </p>
                <p className="mt-1 font-mono text-xs text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                  <a
                    href={`tel:${TENDER_BRIEF.phone}`}
                    className="hover:text-[#92400E] dark:hover:text-amber-400 hover:underline"
                  >
                    {TENDER_BRIEF.phone}
                  </a>
                </p>
              </div>
              <div>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {t.overview.authority.jurisdictionLabel}
                </p>
                <p className="mt-1 text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                  <span>{t.overview.authority.jurisdictionValue}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Field Works Photographic Record */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
                {t.overview.gallery.eyebrow}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-stone-950 dark:text-stone-50">
                {t.overview.gallery.heading}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="no-print inline-flex items-center gap-2 text-sm font-semibold text-[#92400E] dark:text-amber-400 hover:text-[#78350F] dark:hover:text-amber-300 whitespace-nowrap shrink-0"
            >
              <span>{t.overview.gallery.viewFullLedger}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FIELD_GALLERY.map((item) => {
              const copy = getLocalizedGallery(item);
              return (
                <figure
                  key={item.id}
                  className="bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 p-4 flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className={`aspect-[4/3] overflow-hidden border border-stone-200 dark:border-stone-800 block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#92400E] ${
                      item.fit === 'contain'
                        ? 'bg-white'
                        : 'bg-stone-100 dark:bg-stone-900'
                    }`}
                  >
                    <ResilientImage
                      src={item.src}
                      alt={copy.title}
                      fallbackTitle={copy.title}
                      fallbackSubtitle={copy.kicker}
                      className={`w-full h-full transition-transform duration-200 hover:scale-[1.02] ${
                        item.fit === 'contain' ? 'object-contain p-2' : 'object-cover'
                      }`}
                    />
                  </button>
                  <figcaption className="mt-3.5 flex-1 flex flex-col justify-between">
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
      </section>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="no-print fixed inset-0 z-50 bg-stone-950/75 flex items-center justify-center p-4 sm:p-6"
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
                      id="gallery-lightbox-title"
                      className="mt-1 font-display text-xl font-semibold text-stone-950 dark:text-stone-50"
                    >
                      {copy.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    aria-label={t.overview.gallery.closePreview}
                    onClick={() => setLightboxItem(null)}
                    className="p-2 text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white border border-stone-200 dark:border-stone-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div
                  className={`mt-4 border border-stone-200 dark:border-stone-800 max-h-[70vh] flex items-center justify-center overflow-hidden ${
                    lightboxItem.fit === 'contain'
                      ? 'bg-white p-4'
                      : 'bg-stone-100 dark:bg-stone-900'
                  }`}
                >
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
