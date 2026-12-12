# Security Specification — Trust Fund Project E.A.C.

## 1. Data Invariants
1. **Tender Reference Lock**: Every `submissions` and `submissionReceipts` record must strictly bind to `tenderRef == "2220/BATCH.160/2023/FAO"` and enforce matching `referenceNumber` and `submissionId` across both documents in the same atomic batch (`existsAfter` / `getAfter`).
2. **PII Isolation**: Candidate names, emails, phone numbers, and executive proposals in `submissions` are never publicly readable or listable. Public receipt verification uses `submissionReceipts/{referenceNumber}` which contains zero PII and disallows `list` queries (`allow list: if false`).
3. **Role-Based Portfolio Control**: Only verified Zonal Office / Project Director admins (`/admins/{uid}` or bootstrapped verified email `jeremiaalex198@gmail.com`) may create, edit, or delete `projects`, review `submissions`, or manage `/admins`.
4. **Temporal & Key Integrity**: Every write enforces `createdAt == request.time` on creation, `createdAt == existing().createdAt` + `updatedAt == request.time` on update, strict `keys().hasAll(...)` + `keys().hasOnly(...)`, and explicit string/number bounds.

## 2. "Dirty Dozen" Adversarial Payloads (Must All Return `PERMISSION_DENIED`)
1. **Shadow Field Injection on Submission Create**: Adding `isApproved: true` or `role: "admin"` to a new submission payload.
2. **Spoofed Initial Status**: Creating a submission with `status: "Shortlisted"` instead of `"Submitted"`.
3. **Orphaned Submission (No Receipt)**: Creating `/submissions/{id}` without atomically creating `/submissionReceipts/{referenceNumber}`.
4. **Orphaned Receipt (No Submission)**: Creating `/submissionReceipts/{ref}` without atomically creating `/submissions/{submissionId}`.
5. **PII Scraping List Query**: Unauthenticated or non-admin user calling `getDocs(collection(db, 'submissions'))` without `where('submittedByUid', '==', uid)`.
6. **Receipt Enumeration**: Any user calling `getDocs(collection(db, 'submissionReceipts'))`.
7. **Unverified Email Admin Spoof**: Authenticated user with `email: "jeremiaalex198@gmail.com"` and `email_verified: false` attempting to list `submissions` or mutate `projects`.
8. **Self-Privilege Escalation**: Non-admin user attempting to write `/admins/{ownUid}`.
9. **Resource Exhaustion / ID Poisoning**: Creating a document with a 500-character ID or invalid characters (`../admins/x`), or a `summary` string exceeding schema bounds.
10. **Budget Overflow Poisoning**: Updating a `ConstructionProject` with `completionPercent: 180` or `allocatedBudgetUsd: -500`.
11. **Immutable Timestamp Tampering**: Updating a `ConstructionProject` or `TenderSubmission` while changing `createdAt` or forging a past `updatedAt`.
12. **Applicant Post-Submit Tampering**: Original authenticated submitter attempting to update `status` or `reviewerNotes` on their own `submissions` document.
