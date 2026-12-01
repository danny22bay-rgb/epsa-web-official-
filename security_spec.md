# EPSA Security Specification (Phase 0)

## 1. Data Invariants
1. **Identity & Email Verification**: All writes require `request.auth != null && request.auth.token.email_verified == true`. A user's `uid` and `email`/`attendeeEmail` must match their authenticated Firebase token on creation and remain immutable afterward.
2. **Self-Registration Integrity**: A student can only create `/memberRegistrations/{memberId}` where `memberId == request.auth.uid`, and initial `status` must strictly be `'pending'`. Self-approval (`status: 'approved'`) is rejected.
3. **Terminal State Lock on Approval**: Once a membership registration is `'approved'` by an Executive Committee admin, the member cannot alter their registration fields without admin intervention.
4. **PII Isolation & Query Enforcement**: Both `/memberRegistrations` and `/eventRsvps` contain PII (`email`, `phone`, `studentId`). `get` and `list` operations strictly verify `uid == request.auth.uid` or verified admin identity on `resource.data`.
5. **Temporal Integrity**: `createdAt` and `updatedAt` must equal `request.time` on creation, `createdAt` is immutable on update, and `updatedAt` must equal `request.time` on update.
6. **Strict Schema & ID Guarding**: All document IDs (`memberId`, `rsvpId`, `adminId`) must match `^[a-zA-Z0-9_\-]+$` with max length 128. Every incoming document must pass `hasAll` and `hasOnly` key checks to eliminate shadow fields.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Create**: Writing to `/memberRegistrations/user1` with `request.auth == null` -> `PERMISSION_DENIED`.
2. **Unverified Email Write**: Writing with `email_verified: false` -> `PERMISSION_DENIED`.
3. **Privilege Escalation (Self-Approve)**: Creating `/memberRegistrations/{uid}` with `status: "approved"` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection**: Creating `/memberRegistrations/{uid}` with extra field `isAdmin: true` -> `PERMISSION_DENIED`.
5. **Identity Spoofing on Registration**: Creating `/memberRegistrations/otherUid` while signed in as `uid` -> `PERMISSION_DENIED`.
6. **Email Spoofing on Registration**: Creating `/memberRegistrations/{uid}` with `email: "president@epsa.et"` different from `request.auth.token.email` -> `PERMISSION_DENIED`.
7. **ID Poisoning**: Reading or creating `/memberRegistrations/../../etc/passwd` or a 300-character ID -> `PERMISSION_DENIED`.
8. **Timestamp Forgery**: Creating a registration with client-supplied `createdAt: "2020-01-01T00:00:00Z"` instead of `serverTimestamp()` -> `PERMISSION_DENIED`.
9. **Unauthorized PII List Query**: Running `getDocs(collection(db, 'memberRegistrations'))` without `where('uid', '==', auth.uid)` as a non-admin -> `PERMISSION_DENIED`.
10. **Member Self-Status Tampering**: Updating `/memberRegistrations/{uid}` to change `status` from `'pending'` to `'approved'` -> `PERMISSION_DENIED`.
11. **Approved Record Modification**: Member attempting to overwrite `studentId` after `status == 'approved'` -> `PERMISSION_DENIED`.
12. **Out-of-Bounds String Exhaustion**: Submitting a 2000-character `fullName` or invalid `studyYear` enum -> `PERMISSION_DENIED`.
