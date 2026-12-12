export const OFFICIAL_TENDER_REF = '2220/BATCH.160/2023/FAO' as const;
export const OFFICIAL_TENDER_DISPLAY = 'TENDER / NO 2220/ BATCH.160/2023/FAO' as const;
export const OFFICIAL_OFFICE_NAME = 'F.A.O. Zonal Office Nairobi – Kenya' as const;
export const OFFICIAL_SPONSOR_LINE = 'An NGO Sponsored F.A.O. Zonal Office Nairobi – Kenya' as const;
export const OFFICIAL_PORTAL_URL = 'https://www.trustfundproject.com' as const;
export const OFFICIAL_CONTACT_EMAIL = 'info@trustfundproject.com' as const;
export const OFFICIAL_PHONE = '+254785219636' as const;
export const OFFICIAL_PO_BOX = 'P.O.BOX 8016 NAIROBI-KENYA' as const;
export const BOOTSTRAP_ADMIN_EMAIL = 'jeremiaalex198@gmail.com' as const;

export const EAC_COUNTRIES = [
  'Kenya',
  'Tanzania',
  'Uganda',
  'Rwanda',
  'Burundi',
  'South Sudan',
  'DR Congo',
] as const;
export type EacCountry = (typeof EAC_COUNTRIES)[number];

export const SECTOR_CATEGORIES = [
  'Civil Works',
  'Water Infrastructure',
  'Agricultural Logistics',
  'Rural Roads',
  'Public Facilities',
] as const;
export type SectorCategory = (typeof SECTOR_CATEGORIES)[number];

export const PROJECT_STATUSES = ['Active Works', 'Procurement', 'Completed'] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const SUBMISSION_TRACKS = ['Project Director', 'Construction Bid'] as const;
export type SubmissionTrack = (typeof SUBMISSION_TRACKS)[number];

export const SUBMISSION_STATUSES = [
  'Submitted',
  'Under Review',
  'Shortlisted',
  'Archived',
] as const;
export type SubmissionStatus = (typeof SUBMISSION_STATUSES)[number];

export const SCHEMA_LIMITS = {
  project: {
    codeMin: 3,
    codeMax: 32,
    codePattern: /^[A-Z0-9-]+$/,
    titleMin: 4,
    titleMax: 140,
    locationMin: 2,
    locationMax: 100,
    contractorMin: 2,
    contractorMax: 120,
    targetDateMin: 4,
    targetDateMax: 32,
    summaryMin: 10,
    summaryMax: 1200,
    maxBudgetUsd: 500_000_000,
  },
  submission: {
    refMin: 8,
    refMax: 32,
    refPattern: /^TFP-2220-[A-Z0-9]+$/,
    nameMin: 2,
    nameMax: 120,
    orgMin: 2,
    orgMax: 140,
    emailMin: 5,
    emailMax: 160,
    emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phoneMin: 6,
    phoneMax: 40,
    countryMin: 2,
    countryMax: 80,
    maxExperience: 70,
    maxAmountUsd: 500_000_000,
    qualificationsMin: 10,
    qualificationsMax: 1500,
    executiveMin: 20,
    executiveMax: 3000,
    reviewerNotesMax: 1500,
  },
} as const;

export interface ConstructionProject {
  id: string;
  code: string;
  title: string;
  country: EacCountry;
  location: string;
  sectorCategory: SectorCategory;
  status: ProjectStatus;
  allocatedBudgetUsd: number;
  disbursedUsd: number;
  completionPercent: number;
  contractorName: string;
  targetCompletionDate: string;
  summary: string;
  updatedByUid: string;
  createdAtIso: string;
  updatedAtIso: string;
  isBaselinePreview?: boolean;
}

export interface ProjectDraftInput {
  code: string;
  title: string;
  country: EacCountry;
  location: string;
  sectorCategory: SectorCategory;
  status: ProjectStatus;
  allocatedBudgetUsd: number;
  disbursedUsd: number;
  completionPercent: number;
  contractorName: string;
  targetCompletionDate: string;
  summary: string;
}

export interface TenderSubmission {
  id: string;
  referenceNumber: string;
  tenderRef: typeof OFFICIAL_TENDER_REF;
  track: SubmissionTrack;
  applicantName: string;
  organization: string;
  email: string;
  phone: string;
  country: string;
  yearsExperience: number;
  proposedRemunerationOrBidUsd: number;
  qualificationsSummary: string;
  executiveSummary: string;
  status: SubmissionStatus;
  reviewerNotes: string;
  submittedByUid: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface SubmissionDraftInput {
  track: SubmissionTrack;
  applicantName: string;
  organization: string;
  email: string;
  phone: string;
  country: string;
  yearsExperience: number;
  proposedRemunerationOrBidUsd: number;
  qualificationsSummary: string;
  executiveSummary: string;
}

export interface SubmissionReceipt {
  referenceNumber: string;
  submissionId: string;
  tenderRef: typeof OFFICIAL_TENDER_REF;
  track: SubmissionTrack;
  status: SubmissionStatus;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface AdminUserRecord {
  uid: string;
  email: string;
  role: 'director' | 'officer';
  grantedByUid: string;
  createdAtIso: string;
}

export type PortalView = 'overview' | 'projects' | 'workspace';
