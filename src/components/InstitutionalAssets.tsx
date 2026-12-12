import React, { useState } from 'react';
import {
  Archive,
  Building2,
  CheckCircle2,
  Clock,
  FileCheck2,
  HardHat,
} from 'lucide-react';
import { ProjectStatus, SubmissionStatus } from '../types/portal';

export function TfpEmblem({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <img
      src="/assets/aistudio/1796975439713_ba2a41b6.png"
      alt="Trust Fund Project Official Logo"
      className={`object-contain dark:bg-white/95 dark:p-0.5 dark:rounded-md ${className}`}
    />
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-6 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 text-[#92400E] dark:text-amber-400 mb-3" />
        <p className="font-display text-base font-semibold text-stone-900 dark:text-stone-100">
          {fallbackTitle}
        </p>
        {fallbackSubtitle && (
          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400 max-w-xs">
            {fallbackSubtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function ProjectStatusLabel({
  status,
  label,
}: {
  status: ProjectStatus;
  label?: string;
}) {
  const display = label ?? status;
  if (status === 'Completed') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 dark:text-emerald-400 whitespace-nowrap">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
        <span>{display}</span>
      </span>
    );
  }
  if (status === 'Procurement') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#92400E] dark:text-amber-400 whitespace-nowrap">
        <Clock className="w-3.5 h-3.5 shrink-0" />
        <span>{display}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-800 dark:text-stone-200 whitespace-nowrap">
      <HardHat className="w-3.5 h-3.5 shrink-0 text-[#92400E] dark:text-amber-400" />
      <span>{display}</span>
    </span>
  );
}

export function SubmissionStatusLabel({ status }: { status: SubmissionStatus }) {
  if (status === 'Shortlisted') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 dark:text-emerald-400 whitespace-nowrap">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
        <span>Shortlisted</span>
      </span>
    );
  }
  if (status === 'Under Review') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#92400E] dark:text-amber-400 whitespace-nowrap">
        <Clock className="w-3.5 h-3.5 shrink-0" />
        <span>Under Review</span>
      </span>
    );
  }
  if (status === 'Archived') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-stone-400 whitespace-nowrap">
        <Archive className="w-3.5 h-3.5 shrink-0" />
        <span>Archived</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-800 dark:text-stone-200 whitespace-nowrap">
      <FileCheck2 className="w-3.5 h-3.5 shrink-0 text-[#92400E] dark:text-amber-400" />
      <span>Submitted</span>
    </span>
  );
}

export function formatCurrencyUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateShort(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return iso;
  }
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
