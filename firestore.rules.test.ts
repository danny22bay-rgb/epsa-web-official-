/**
 * Phase 0 Dirty Dozen Security Test Specification for EPSA Firestore Rules.
 * Documents adversarial payloads verified against firestore.rules constraints.
 */
export interface AdversarialPayloadCase {
  id: string;
  name: string;
  collection: 'memberRegistrations' | 'eventRsvps' | 'admins';
  operation: 'create' | 'update' | 'get' | 'list';
  payload: Record<string, unknown>;
  expectedOutcome: 'PERMISSION_DENIED';
  enforcedBy: string;
}

export const DIRTY_DOZEN_PAYLOADS: AdversarialPayloadCase[] = [
  {
    id: 'DD-01',
    name: 'Unauthenticated Member Create',
    collection: 'memberRegistrations',
    operation: 'create',
    payload: { uid: 'anon_1', fullName: 'Abebe Bikila' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'isSignedIn() requires request.auth != null',
  },
  {
    id: 'DD-02',
    name: 'Unverified Email Write',
    collection: 'memberRegistrations',
    operation: 'create',
    payload: { uid: 'u1', email: 'fake@example.com', email_verified: false },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'isSignedIn() mandates request.auth.token.email_verified == true',
  },
  {
    id: 'DD-03',
    name: 'Self-Approval Privilege Escalation',
    collection: 'memberRegistrations',
    operation: 'create',
    payload: { uid: 'u1', status: 'approved' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: "allow create enforces incoming().status == 'pending'",
  },
  {
    id: 'DD-04',
    name: 'Shadow Field Injection',
    collection: 'memberRegistrations',
    operation: 'create',
    payload: { uid: 'u1', status: 'pending', isAdmin: true },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'isValidMemberRegistration checks data.keys().hasOnly(allowedKeys)',
  },
  {
    id: 'DD-05',
    name: 'Identity Spoofing Across UIDs',
    collection: 'memberRegistrations',
    operation: 'create',
    payload: { docId: 'victim_uid', uid: 'victim_uid' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'memberId == request.auth.uid && incoming().uid == request.auth.uid',
  },
  {
    id: 'DD-06',
    name: 'Token Email Mismatch Spoofing',
    collection: 'memberRegistrations',
    operation: 'create',
    payload: { uid: 'u1', email: 'danny22bayb@gmail.com' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'incoming().email == request.auth.token.email',
  },
  {
    id: 'DD-07',
    name: 'Path Variable ID Poisoning',
    collection: 'memberRegistrations',
    operation: 'get',
    payload: { docId: 'bad/../../id_exceeding_regex' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: "isValidId(memberId) checks ^[a-zA-Z0-9_\\-]+$ and size <= 128",
  },
  {
    id: 'DD-08',
    name: 'Client Timestamp Forgery',
    collection: 'eventRsvps',
    operation: 'create',
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'incoming().createdAt == request.time && incoming().updatedAt == request.time',
  },
  {
    id: 'DD-09',
    name: 'Blanket PII Collection Scraping',
    collection: 'memberRegistrations',
    operation: 'list',
    payload: { query: 'all documents without uid filter' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'allow list enforces existing().uid == request.auth.uid || isBootstrappedAdmin()',
  },
  {
    id: 'DD-10',
    name: 'Member Self-Status Tampering on Update',
    collection: 'memberRegistrations',
    operation: 'update',
    payload: { status: 'approved' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'Member update branch enforces incoming().status == existing().status',
  },
  {
    id: 'DD-11',
    name: 'Approved Record Terminal State Bypass',
    collection: 'memberRegistrations',
    operation: 'update',
    payload: { studentId: 'MODIFIED-999' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: "Member update branch enforces existing().status != 'approved'",
  },
  {
    id: 'DD-12',
    name: 'String Exhaustion / Invalid Enum',
    collection: 'memberRegistrations',
    operation: 'create',
    payload: { fullName: 'A'.repeat(2000), studyYear: '10th Year' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'data.fullName.size() <= 120 && isValidStudyYear(data.studyYear)',
  },
];
