import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { BASELINE_PROJECTS_INPUT } from '../data/baselineData';
import {
  AdminUserRecord,
  BOOTSTRAP_ADMIN_EMAIL,
  ConstructionProject,
  EAC_COUNTRIES,
  OFFICIAL_TENDER_REF,
  PROJECT_STATUSES,
  ProjectDraftInput,
  SCHEMA_LIMITS,
  SECTOR_CATEGORIES,
  SUBMISSION_STATUSES,
  SUBMISSION_TRACKS,
  SubmissionDraftInput,
  SubmissionReceipt,
  SubmissionStatus,
  TenderSubmission,
} from '../types/portal';

function toIsoString(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === 'string') {
    return value;
  }
  return new Date().toISOString();
}

export function generateReceiptReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `TFP-2220-${suffix}`;
}

export function validateProjectDraft(input: ProjectDraftInput): string | null {
  const code = input.code.trim().toUpperCase();
  const title = input.title.trim();
  const location = input.location.trim();
  const contractor = input.contractorName.trim();
  const targetDate = input.targetCompletionDate.trim();
  const summary = input.summary.trim();

  if (
    code.length < SCHEMA_LIMITS.project.codeMin ||
    code.length > SCHEMA_LIMITS.project.codeMax ||
    !SCHEMA_LIMITS.project.codePattern.test(code)
  ) {
    return 'Project code must be 3–32 uppercase letters, digits, or hyphens (e.g., EAC-CON-07).';
  }
  if (title.length < SCHEMA_LIMITS.project.titleMin || title.length > SCHEMA_LIMITS.project.titleMax) {
    return `Project title must be between ${SCHEMA_LIMITS.project.titleMin} and ${SCHEMA_LIMITS.project.titleMax} characters.`;
  }
  if (!EAC_COUNTRIES.includes(input.country)) {
    return 'Select a valid EAC Partner State.';
  }
  if (
    location.length < SCHEMA_LIMITS.project.locationMin ||
    location.length > SCHEMA_LIMITS.project.locationMax
  ) {
    return 'Location must be between 2 and 100 characters.';
  }
  if (!SECTOR_CATEGORIES.includes(input.sectorCategory)) {
    return 'Select a valid construction sector category.';
  }
  if (!PROJECT_STATUSES.includes(input.status)) {
    return 'Select a valid execution status.';
  }
  if (
    !Number.isFinite(input.allocatedBudgetUsd) ||
    input.allocatedBudgetUsd < 0 ||
    input.allocatedBudgetUsd > SCHEMA_LIMITS.project.maxBudgetUsd
  ) {
    return 'Allocated budget must be a valid non-negative USD figure.';
  }
  if (
    !Number.isFinite(input.disbursedUsd) ||
    input.disbursedUsd < 0 ||
    input.disbursedUsd > SCHEMA_LIMITS.project.maxBudgetUsd
  ) {
    return 'Disbursed amount must be a valid non-negative USD figure.';
  }
  if (
    !Number.isFinite(input.completionPercent) ||
    input.completionPercent < 0 ||
    input.completionPercent > 100
  ) {
    return 'Completion percentage must be between 0 and 100.';
  }
  if (
    contractor.length < SCHEMA_LIMITS.project.contractorMin ||
    contractor.length > SCHEMA_LIMITS.project.contractorMax
  ) {
    return 'Contractor / procurement panel name must be between 2 and 120 characters.';
  }
  if (
    targetDate.length < SCHEMA_LIMITS.project.targetDateMin ||
    targetDate.length > SCHEMA_LIMITS.project.targetDateMax
  ) {
    return 'Target completion window must be between 4 and 32 characters.';
  }
  if (
    summary.length < SCHEMA_LIMITS.project.summaryMin ||
    summary.length > SCHEMA_LIMITS.project.summaryMax
  ) {
    return `Technical summary must be between ${SCHEMA_LIMITS.project.summaryMin} and ${SCHEMA_LIMITS.project.summaryMax} characters.`;
  }
  return null;
}

export function validateSubmissionDraft(input: SubmissionDraftInput): string | null {
  const name = input.applicantName.trim();
  const org = input.organization.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const country = input.country.trim();
  const qualifications = input.qualificationsSummary.trim();
  const executive = input.executiveSummary.trim();

  if (!SUBMISSION_TRACKS.includes(input.track)) {
    return 'Select a valid tender submission track.';
  }
  if (name.length < SCHEMA_LIMITS.submission.nameMin || name.length > SCHEMA_LIMITS.submission.nameMax) {
    return 'Applicant / signatory full name must be between 2 and 120 characters.';
  }
  if (org.length < SCHEMA_LIMITS.submission.orgMin || org.length > SCHEMA_LIMITS.submission.orgMax) {
    return 'Organization or firm name must be between 2 and 140 characters.';
  }
  if (
    email.length < SCHEMA_LIMITS.submission.emailMin ||
    email.length > SCHEMA_LIMITS.submission.emailMax ||
    !SCHEMA_LIMITS.submission.emailPattern.test(email)
  ) {
    return 'Enter a valid official email address.';
  }
  if (phone.length < SCHEMA_LIMITS.submission.phoneMin || phone.length > SCHEMA_LIMITS.submission.phoneMax) {
    return 'Enter a valid telephone number (6–40 characters).';
  }
  if (
    country.length < SCHEMA_LIMITS.submission.countryMin ||
    country.length > SCHEMA_LIMITS.submission.countryMax
  ) {
    return 'Country of residence or registration must be between 2 and 80 characters.';
  }
  if (
    !Number.isFinite(input.yearsExperience) ||
    input.yearsExperience < 0 ||
    input.yearsExperience > SCHEMA_LIMITS.submission.maxExperience
  ) {
    return 'Years of senior experience must be between 0 and 70.';
  }
  if (
    !Number.isFinite(input.proposedRemunerationOrBidUsd) ||
    input.proposedRemunerationOrBidUsd < 0 ||
    input.proposedRemunerationOrBidUsd > SCHEMA_LIMITS.submission.maxAmountUsd
  ) {
    return 'Proposed remuneration or bid figure must be a valid non-negative USD amount.';
  }
  if (
    qualifications.length < SCHEMA_LIMITS.submission.qualificationsMin ||
    qualifications.length > SCHEMA_LIMITS.submission.qualificationsMax
  ) {
    return `Qualifications & statutory registration summary must be between ${SCHEMA_LIMITS.submission.qualificationsMin} and ${SCHEMA_LIMITS.submission.qualificationsMax} characters.`;
  }
  if (
    executive.length < SCHEMA_LIMITS.submission.executiveMin ||
    executive.length > SCHEMA_LIMITS.submission.executiveMax
  ) {
    return `Technical methodology / leadership statement must be between ${SCHEMA_LIMITS.submission.executiveMin} and ${SCHEMA_LIMITS.submission.executiveMax} characters.`;
  }
  return null;
}

export async function fetchProjects(): Promise<ConstructionProject[]> {
  const path = 'projects';
  try {
    const q = query(collection(db, path), orderBy('code', 'asc'), limit(50));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        code: String(data.code ?? ''),
        title: String(data.title ?? ''),
        country: data.country,
        location: String(data.location ?? ''),
        sectorCategory: data.sectorCategory,
        status: data.status,
        allocatedBudgetUsd: Number(data.allocatedBudgetUsd ?? 0),
        disbursedUsd: Number(data.disbursedUsd ?? 0),
        completionPercent: Number(data.completionPercent ?? 0),
        contractorName: String(data.contractorName ?? ''),
        targetCompletionDate: String(data.targetCompletionDate ?? ''),
        summary: String(data.summary ?? ''),
        updatedByUid: String(data.updatedByUid ?? ''),
        createdAtIso: toIsoString(data.createdAt),
        updatedAtIso: toIsoString(data.updatedAt),
      } as ConstructionProject;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveConstructionProject(
  input: ProjectDraftInput,
  existingId?: string
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Authentication required to update EAC construction records.');
  }
  const validationError = validateProjectDraft(input);
  if (validationError) {
    throw new Error(validationError);
  }

  const sanitized = {
    code: input.code.trim().toUpperCase().slice(0, SCHEMA_LIMITS.project.codeMax),
    title: input.title.trim().slice(0, SCHEMA_LIMITS.project.titleMax),
    country: input.country,
    location: input.location.trim().slice(0, SCHEMA_LIMITS.project.locationMax),
    sectorCategory: input.sectorCategory,
    status: input.status,
    allocatedBudgetUsd: Math.round(input.allocatedBudgetUsd),
    disbursedUsd: Math.round(input.disbursedUsd),
    completionPercent: Math.round(Math.min(100, Math.max(0, input.completionPercent))),
    contractorName: input.contractorName.trim().slice(0, SCHEMA_LIMITS.project.contractorMax),
    targetCompletionDate: input.targetCompletionDate.trim().slice(0, SCHEMA_LIMITS.project.targetDateMax),
    summary: input.summary.trim().slice(0, SCHEMA_LIMITS.project.summaryMax),
    updatedByUid: uid,
  };

  if (existingId && !existingId.startsWith('baseline-')) {
    const docPath = `projects/${existingId}`;
    try {
      await updateDoc(doc(db, 'projects', existingId), {
        ...sanitized,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, docPath);
    }
    return;
  }

  const newDocRef = doc(collection(db, 'projects'));
  try {
    await setDoc(newDocRef, {
      ...sanitized,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `projects/${newDocRef.id}`);
  }
}

export async function deleteConstructionProject(projectId: string): Promise<void> {
  const docPath = `projects/${projectId}`;
  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

export async function seedBaselineProjects(): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Authentication required to initialize portfolio records.');
  }
  const batch = writeBatch(db);
  for (const item of BASELINE_PROJECTS_INPUT) {
    const projectDocId = item.code.toLowerCase();
    const ref = doc(db, 'projects', projectDocId);
    batch.set(ref, {
      ...item,
      updatedByUid: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'projects/batch-seed');
  }
}

export async function submitTenderApplication(
  input: SubmissionDraftInput
): Promise<SubmissionReceipt> {
  const validationError = validateSubmissionDraft(input);
  if (validationError) {
    throw new Error(validationError);
  }

  const referenceNumber = generateReceiptReference();
  const submissionRef = doc(collection(db, 'submissions'));
  const receiptRef = doc(db, 'submissionReceipts', referenceNumber);
  const currentUser = auth.currentUser;
  const submittedByUid =
    currentUser && currentUser.emailVerified ? currentUser.uid : '';

  const batch = writeBatch(db);

  batch.set(submissionRef, {
    referenceNumber,
    tenderRef: OFFICIAL_TENDER_REF,
    track: input.track,
    applicantName: input.applicantName.trim().slice(0, SCHEMA_LIMITS.submission.nameMax),
    organization: input.organization.trim().slice(0, SCHEMA_LIMITS.submission.orgMax),
    email: input.email.trim().slice(0, SCHEMA_LIMITS.submission.emailMax),
    phone: input.phone.trim().slice(0, SCHEMA_LIMITS.submission.phoneMax),
    country: input.country.trim().slice(0, SCHEMA_LIMITS.submission.countryMax),
    yearsExperience: Math.round(input.yearsExperience),
    proposedRemunerationOrBidUsd: Math.round(input.proposedRemunerationOrBidUsd),
    qualificationsSummary: input.qualificationsSummary
      .trim()
      .slice(0, SCHEMA_LIMITS.submission.qualificationsMax),
    executiveSummary: input.executiveSummary
      .trim()
      .slice(0, SCHEMA_LIMITS.submission.executiveMax),
    status: 'Submitted',
    reviewerNotes: '',
    submittedByUid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  batch.set(receiptRef, {
    referenceNumber,
    submissionId: submissionRef.id,
    tenderRef: OFFICIAL_TENDER_REF,
    track: input.track,
    status: 'Submitted',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `submissions/${submissionRef.id}`);
  }

  const nowIso = new Date().toISOString();
  return {
    referenceNumber,
    submissionId: submissionRef.id,
    tenderRef: OFFICIAL_TENDER_REF,
    track: input.track,
    status: 'Submitted',
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };
}

export async function lookupReceiptByReference(
  referenceCode: string
): Promise<SubmissionReceipt | null> {
  const normalized = referenceCode.trim().toUpperCase();
  if (!SCHEMA_LIMITS.submission.refPattern.test(normalized)) {
    throw new Error('Reference number must match format TFP-2220-XXXXXX.');
  }
  const path = `submissionReceipts/${normalized}`;
  try {
    const snap = await getDoc(doc(db, 'submissionReceipts', normalized));
    if (!snap.exists()) {
      return null;
    }
    const data = snap.data();
    return {
      referenceNumber: String(data.referenceNumber ?? normalized),
      submissionId: String(data.submissionId ?? ''),
      tenderRef: OFFICIAL_TENDER_REF,
      track: data.track,
      status: data.status,
      createdAtIso: toIsoString(data.createdAt),
      updatedAtIso: toIsoString(data.updatedAt),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchMySubmissions(uid: string): Promise<TenderSubmission[]> {
  const path = 'submissions';
  try {
    const q = query(
      collection(db, path),
      where('submittedByUid', '==', uid),
      limit(25)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => mapSubmissionDoc(d.id, d.data()));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export function subscribeAllSubmissions(
  onData: (items: TenderSubmission[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'submissions';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => mapSubmissionDoc(d.id, d.data()));
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export async function updateSubmissionReview(
  submissionId: string,
  referenceNumber: string,
  status: SubmissionStatus,
  reviewerNotes: string
): Promise<void> {
  if (!SUBMISSION_STATUSES.includes(status)) {
    throw new Error('Invalid submission review status.');
  }
  const trimmedNotes = reviewerNotes
    .trim()
    .slice(0, SCHEMA_LIMITS.submission.reviewerNotesMax);

  const batch = writeBatch(db);
  batch.update(doc(db, 'submissions', submissionId), {
    status,
    reviewerNotes: trimmedNotes,
    updatedAt: serverTimestamp(),
  });
  batch.update(doc(db, 'submissionReceipts', referenceNumber), {
    status,
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `submissions/${submissionId}`);
  }
}

export async function checkAdminAccess(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) {
    return false;
  }
  if (user.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()) {
    return true;
  }
  const path = `admins/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function fetchAdmins(): Promise<AdminUserRecord[]> {
  const path = 'admins';
  try {
    const q = query(collection(db, path), limit(25));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        uid: d.id,
        email: String(data.email ?? ''),
        role: data.role === 'director' ? 'director' : 'officer',
        grantedByUid: String(data.grantedByUid ?? ''),
        createdAtIso: toIsoString(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function grantAdminRole(
  targetUid: string,
  email: string,
  role: 'director' | 'officer'
): Promise<void> {
  const currentUid = auth.currentUser?.uid;
  if (!currentUid) {
    throw new Error('Sign in as an authorized Zonal Office director first.');
  }
  const cleanUid = targetUid.trim();
  const cleanEmail = email.trim();
  if (!/^[a-zA-Z0-9_-]{4,128}$/.test(cleanUid)) {
    throw new Error('Enter a valid Firebase user UID.');
  }
  if (!SCHEMA_LIMITS.submission.emailPattern.test(cleanEmail)) {
    throw new Error('Enter a valid staff email address.');
  }
  const path = `admins/${cleanUid}`;
  try {
    await setDoc(doc(db, 'admins', cleanUid), {
      email: cleanEmail,
      role,
      grantedByUid: currentUid,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

function mapSubmissionDoc(id: string, data: Record<string, unknown>): TenderSubmission {
  return {
    id,
    referenceNumber: String(data.referenceNumber ?? ''),
    tenderRef: OFFICIAL_TENDER_REF,
    track: data.track === 'Construction Bid' ? 'Construction Bid' : 'Project Director',
    applicantName: String(data.applicantName ?? ''),
    organization: String(data.organization ?? ''),
    email: String(data.email ?? ''),
    phone: String(data.phone ?? ''),
    country: String(data.country ?? ''),
    yearsExperience: Number(data.yearsExperience ?? 0),
    proposedRemunerationOrBidUsd: Number(data.proposedRemunerationOrBidUsd ?? 0),
    qualificationsSummary: String(data.qualificationsSummary ?? ''),
    executiveSummary: String(data.executiveSummary ?? ''),
    status: (SUBMISSION_STATUSES.includes(data.status as SubmissionStatus)
      ? data.status
      : 'Submitted') as SubmissionStatus,
    reviewerNotes: String(data.reviewerNotes ?? ''),
    submittedByUid: String(data.submittedByUid ?? ''),
    createdAtIso: toIsoString(data.createdAt),
    updatedAtIso: toIsoString(data.updatedAt),
  };
}
