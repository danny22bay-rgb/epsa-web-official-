import { useEffect, useState, type FormEvent } from 'react';
import { type User } from 'firebase/auth';
import {
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  CheckCircle2,
  Clock,
  LogOut,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {
  EPSA_CHAPTERS,
  EPSA_CONTACT,
  EPSA_MEMBERSHIP_TRACKS,
  EPSA_STUDY_YEARS,
  EPSA_SUBCOMMITTEES,
} from '../data/epsaData';
import { db, handleFirestoreError, OperationType } from '../firebase';

export interface MemberRegistrationRecord {
  uid: string;
  fullName: string;
  email: string;
  phone: string;
  universityChapter: string;
  studyYear: (typeof EPSA_STUDY_YEARS)[number];
  studentId: string;
  subcommittee: (typeof EPSA_SUBCOMMITTEES)[number];
  membershipTrack: (typeof EPSA_MEMBERSHIP_TRACKS)[number];
  status: 'pending' | 'approved';
  notes?: string;
}

interface MemberRegistrationSectionProps {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  registration: MemberRegistrationRecord | null;
  adminRegistrations: MemberRegistrationRecord[];
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
}

const PHONE_REGEX = /^[0-9+\-\s()]{7,24}$/;

export function MemberRegistrationSection({
  user,
  authReady,
  isAdmin,
  registration,
  adminRegistrations,
  onSignIn,
  onSignOut,
}: MemberRegistrationSectionProps) {
  const [portalTab, setPortalTab] = useState<'form' | 'admin'>('form');

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [universityChapter, setUniversityChapter] = useState(EPSA_CHAPTERS[0]);
  const [studyYear, setStudyYear] =
    useState<(typeof EPSA_STUDY_YEARS)[number]>('3rd Year');
  const [studentId, setStudentId] = useState('');
  const [subcommittee, setSubcommittee] =
    useState<(typeof EPSA_SUBCOMMITTEES)[number]>('Media and Publications');
  const [membershipTrack, setMembershipTrack] = useState<
    (typeof EPSA_MEMBERSHIP_TRACKS)[number]
  >('Regular Chapter Member');
  const [notes, setNotes] = useState('');

  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [adminUpdatingUid, setAdminUpdatingUid] = useState<string | null>(null);

  useEffect(() => {
    if (registration) {
      setFullName(registration.fullName);
      setPhone(registration.phone);
      setUniversityChapter(registration.universityChapter);
      setStudyYear(registration.studyYear);
      setStudentId(registration.studentId);
      setSubcommittee(registration.subcommittee);
      setMembershipTrack(registration.membershipTrack);
      setNotes(registration.notes || '');
    } else if (user) {
      setFullName((prev) => prev || user.displayName || '');
    }
  }, [registration, user]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!user) {
      await onSignIn();
      return;
    }

    const cleanName = fullName.trim().slice(0, 120);
    const cleanPhone = phone.trim().slice(0, 24);
    const cleanChapter = universityChapter.trim().slice(0, 120);
    const cleanStudentId = studentId.trim().slice(0, 40);
    const cleanNotes = notes.trim().slice(0, 500);

    if (cleanName.length < 2) {
      setFormError('Please enter your full name (minimum 2 characters).');
      return;
    }
    if (!PHONE_REGEX.test(cleanPhone)) {
      setFormError(
        'Please enter a valid phone number (7–24 digits, spaces, +, -, or parentheses).'
      );
      return;
    }
    if (cleanStudentId.length < 2) {
      setFormError('Please enter your university student ID.');
      return;
    }

    if (!db) {
      setFormError('Database service is currently unavailable.');
      return;
    }

    setSaving(true);
    setFormError(null);
    setFormSuccess(null);

    const docRef = doc(db, 'memberRegistrations', user.uid);

    try {
      if (!registration) {
        const payload: Record<string, unknown> = {
          uid: user.uid,
          fullName: cleanName,
          email: user.email || '',
          phone: cleanPhone,
          universityChapter: cleanChapter,
          studyYear,
          studentId: cleanStudentId,
          subcommittee,
          membershipTrack,
          status: 'pending',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (cleanNotes.length > 0) {
          payload.notes = cleanNotes;
        }
        await setDoc(docRef, payload);
        setFormSuccess(
          'Your EPSA chapter membership registration has been submitted for verification.'
        );
      } else {
        if (registration.status === 'approved') {
          setFormError(
            'Approved registrations are locked. Contact the National Executive Committee for updates.'
          );
          setSaving(false);
          return;
        }
        const updatePayload: Record<string, unknown> = {
          fullName: cleanName,
          phone: cleanPhone,
          universityChapter: cleanChapter,
          studyYear,
          studentId: cleanStudentId,
          subcommittee,
          membershipTrack,
          notes: cleanNotes,
          updatedAt: serverTimestamp(),
        };
        await updateDoc(docRef, updatePayload);
        setFormSuccess('Your membership details have been updated.');
      }
    } catch (error) {
      handleFirestoreError(
        error,
        registration ? OperationType.UPDATE : OperationType.CREATE,
        `memberRegistrations/${user.uid}`
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleAdminStatusToggle(
    target: MemberRegistrationRecord,
    nextStatus: 'pending' | 'approved'
  ) {
    if (!db) return;
    setAdminUpdatingUid(target.uid);
    const docRef = doc(db, 'memberRegistrations', target.uid);
    try {
      await updateDoc(docRef, {
        status: nextStatus,
        notes: target.notes || '',
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(
        error,
        OperationType.UPDATE,
        `memberRegistrations/${target.uid}`
      );
    } finally {
      setAdminUpdatingUid(null);
    }
  }

  const isApproved = registration?.status === 'approved';

  return (
    <section id="register" className="py-16 lg:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Membership Summary, Digital Pass & Office Contact */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium text-blue-700 tracking-wide">
                Member Registration · Chapter Portal
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight mt-2"
                style={{ textWrap: 'balance' }}
              >
                Join a nationwide community of aspiring pharmacists
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Joining EPSA connects you with mentorship, Directed Studies research panels, Accredited Projects, IPSF global exchanges, and the upcoming Mega E-Library across 25 regional chapters.
              </p>
            </div>

            {/* Digital Member Pass when registered */}
            {user && registration && (
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <img
                      src={EPSA_CONTACT.logoPath}
                      alt="EPSA Crest"
                      className="w-10 h-10 object-contain shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        EPSA Chapter Member Record
                      </p>
                      <p className="font-display text-base font-semibold text-slate-900">
                        {registration.fullName}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      isApproved ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {isApproved ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Clock className="w-4 h-4" />
                    )}
                    <span>{isApproved ? 'Approved' : 'Pending Review'}</span>
                  </span>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <dt className="text-slate-500">Chapter Office</dt>
                    <dd className="font-medium text-slate-900 mt-0.5">
                      {registration.universityChapter}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Academic Year</dt>
                    <dd className="font-medium text-slate-900 mt-0.5">
                      {registration.studyYear}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Student ID</dt>
                    <dd className="font-mono font-medium text-slate-900 mt-0.5 tabular-nums">
                      {registration.studentId}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Subcommittee</dt>
                    <dd className="font-medium text-slate-900 mt-0.5">
                      {registration.subcommittee}
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            {/* Official Contact Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3 text-sm text-slate-600">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                National Office &amp; Channels
              </h3>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <span>{EPSA_CONTACT.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-700 shrink-0" />
                <a
                  href={`mailto:${EPSA_CONTACT.email}`}
                  className="hover:text-blue-700 underline underline-offset-2"
                >
                  {EPSA_CONTACT.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Send className="w-4 h-4 text-blue-700 shrink-0" />
                <a
                  href={EPSA_CONTACT.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-blue-700 underline underline-offset-2"
                >
                  {EPSA_CONTACT.telegram}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Send className="w-4 h-4 text-blue-700 shrink-0" />
                <a
                  href={EPSA_CONTACT.newsTelegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-blue-700 underline underline-offset-2"
                >
                  {EPSA_CONTACT.newsTelegram} (EPSA News)
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Authenticated Registration Portal */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            {!authReady ? (
              <div className="py-16 text-center text-sm text-slate-500">
                Checking session status...
              </div>
            ) : !user ? (
              <div className="py-10 text-center max-w-md mx-auto">
                <img
                  src={EPSA_CONTACT.logoPath}
                  alt="EPSA Crest"
                  className="w-16 h-16 object-contain mx-auto mb-4"
                  referrerPolicy="no-referrer"
                />
                <h3 className="font-display text-2xl font-semibold text-slate-900">
                  Sign in to Register Your Membership
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  Verify your student identity with Google to submit your official EPSA chapter registration and track your membership verification status.
                </p>
                <button
                  type="button"
                  onClick={() => void onSignIn()}
                  className="mt-6 inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-blue-700 text-white text-sm font-semibold rounded-lg hover:bg-blue-800 transition-colors cursor-pointer min-h-[44px]"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Continue with Google</span>
                </button>
              </div>
            ) : (
              <div>
                {/* Signed-in Account Bar & Portal Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Signed in as</p>
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {user.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void onSignOut()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer min-h-[40px]"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>

                {/* Sub-navigation Tabs */}
                {isAdmin && (
                  <div className="mt-5 flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setPortalTab('form')}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
                        portalTab === 'form'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Membership Form
                    </button>
                    <button
                      type="button"
                      onClick={() => setPortalTab('admin')}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap min-h-[40px] tabular-nums ${
                        portalTab === 'admin'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4 text-blue-700" />
                      <span>Executive Review ({adminRegistrations.length})</span>
                    </button>
                  </div>
                )}

                {portalTab === 'form' && (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="member-fullname"
                          className="block text-xs font-medium text-slate-700 mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="member-fullname"
                          type="text"
                          required
                          maxLength={120}
                          disabled={isApproved}
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Selamawit Bekele"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 disabled:bg-slate-100"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="member-phone"
                          className="block text-xs font-medium text-slate-700 mb-1.5"
                        >
                          Mobile Phone
                        </label>
                        <input
                          id="member-phone"
                          type="tel"
                          required
                          maxLength={24}
                          disabled={isApproved}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+251 91 234 5678"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 disabled:bg-slate-100"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="member-chapter"
                          className="block text-xs font-medium text-slate-700 mb-1.5"
                        >
                          University Chapter Office
                        </label>
                        <select
                          id="member-chapter"
                          disabled={isApproved}
                          value={universityChapter}
                          onChange={(e) => setUniversityChapter(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 disabled:bg-slate-100"
                        >
                          {EPSA_CHAPTERS.map((ch) => (
                            <option key={ch} value={ch}>
                              {ch}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="member-year"
                          className="block text-xs font-medium text-slate-700 mb-1.5"
                        >
                          Academic Year
                        </label>
                        <select
                          id="member-year"
                          disabled={isApproved}
                          value={studyYear}
                          onChange={(e) =>
                            setStudyYear(
                              e.target.value as (typeof EPSA_STUDY_YEARS)[number]
                            )
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 disabled:bg-slate-100"
                        >
                          {EPSA_STUDY_YEARS.map((yr) => (
                            <option key={yr} value={yr}>
                              {yr}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="member-student-id"
                          className="block text-xs font-medium text-slate-700 mb-1.5"
                        >
                          University Student ID
                        </label>
                        <input
                          id="member-student-id"
                          type="text"
                          required
                          maxLength={40}
                          disabled={isApproved}
                          value={studentId}
                          onChange={(e) => setStudentId(e.target.value)}
                          placeholder="e.g. AAU/PHAR/0412/16"
                          className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 disabled:bg-slate-100"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="member-subcommittee"
                          className="block text-xs font-medium text-slate-700 mb-1.5"
                        >
                          Preferred Subcommittee
                        </label>
                        <select
                          id="member-subcommittee"
                          disabled={isApproved}
                          value={subcommittee}
                          onChange={(e) =>
                            setSubcommittee(
                              e.target
                                .value as (typeof EPSA_SUBCOMMITTEES)[number]
                            )
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 disabled:bg-slate-100"
                        >
                          {EPSA_SUBCOMMITTEES.map((sub) => (
                            <option key={sub} value={sub}>
                              {sub}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="member-track"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Primary Participation Track
                      </label>
                      <select
                        id="member-track"
                        disabled={isApproved}
                        value={membershipTrack}
                        onChange={(e) =>
                          setMembershipTrack(
                            e.target
                              .value as (typeof EPSA_MEMBERSHIP_TRACKS)[number]
                          )
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 disabled:bg-slate-100"
                      >
                        {EPSA_MEMBERSHIP_TRACKS.map((tr) => (
                          <option key={tr} value={tr}>
                            {tr}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="member-notes"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Interests or Research Focus (Optional)
                      </label>
                      <textarea
                        id="member-notes"
                        rows={3}
                        maxLength={500}
                        disabled={isApproved}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share interests in Directed Studies, AMR outreach, clinical skills, or IPSF student exchange..."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 disabled:bg-slate-100"
                      />
                    </div>

                    {formError && (
                      <p className="text-xs font-medium text-red-700">
                        {formError}
                      </p>
                    )}
                    {formSuccess && (
                      <p className="text-xs font-medium text-emerald-700">
                        {formSuccess}
                      </p>
                    )}

                    {!isApproved ? (
                      <button
                        type="submit"
                        disabled={saving}
                        className="w-full sm:w-auto px-6 py-3 bg-blue-700 text-white text-sm font-semibold rounded-lg hover:bg-blue-800 disabled:opacity-60 transition-colors cursor-pointer min-h-[44px]"
                      >
                        {saving
                          ? 'Submitting...'
                          : registration
                            ? 'Update Pending Registration'
                            : 'Submit Membership Registration'}
                      </button>
                    ) : (
                      <p className="text-xs font-medium text-emerald-700">
                        Your membership has been verified and approved by the EPSA Executive Committee.
                      </p>
                    )}
                  </form>
                )}

                {portalTab === 'admin' && isAdmin && (
                  <div className="mt-6">
                    {adminRegistrations.length === 0 ? (
                      <div className="p-8 border border-slate-200 rounded-xl text-center text-sm text-slate-500">
                        No student membership registrations recorded yet.
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl">
                        {adminRegistrations.map((item) => (
                          <div
                            key={item.uid}
                            className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                          >
                            <div>
                              <p className="text-sm font-semibold text-slate-900">
                                {item.fullName}{' '}
                                <span className="font-mono text-xs font-normal text-slate-500 ml-1 tabular-nums">
                                  ({item.studentId})
                                </span>
                              </p>
                              <p className="text-xs text-slate-600 mt-0.5">
                                {item.universityChapter} · {item.studyYear} ·{' '}
                                {item.subcommittee}
                              </p>
                              <p className="text-xs text-slate-500 mt-0.5">
                                {item.email} · {item.phone}
                              </p>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <span
                                className={`text-xs font-semibold ${
                                  item.status === 'approved'
                                    ? 'text-emerald-700'
                                    : 'text-amber-700'
                                }`}
                              >
                                {item.status === 'approved'
                                  ? 'Approved'
                                  : 'Pending'}
                              </span>
                              <button
                                type="button"
                                disabled={adminUpdatingUid === item.uid}
                                onClick={() =>
                                  void handleAdminStatusToggle(
                                    item,
                                    item.status === 'approved'
                                      ? 'pending'
                                      : 'approved'
                                  )
                                }
                                className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 disabled:opacity-50 cursor-pointer min-h-[38px]"
                              >
                                {adminUpdatingUid === item.uid
                                  ? 'Updating...'
                                  : item.status === 'approved'
                                    ? 'Revert to Pending'
                                    : 'Approve Member'}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
