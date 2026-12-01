import { useMemo, useState } from 'react';
import { type User } from 'firebase/auth';
import {
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  List,
  MapPin,
  Users,
  X,
} from 'lucide-react';
import {
  EPSA_CHAPTERS,
  EPSA_EVENTS,
  type EpsaEvent,
  type EventCategory,
} from '../data/epsaData';
import { db, handleFirestoreError, OperationType } from '../firebase';

export interface EventRsvpRecord {
  rsvpId: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  uid: string;
  attendeeName: string;
  attendeeEmail: string;
  chapter: string;
  attendanceMode: 'In-Person' | 'Virtual';
  status: 'confirmed' | 'cancelled';
}

interface EventCalendarSectionProps {
  user: User | null;
  userChapter?: string;
  userFullName?: string;
  rsvps: EventRsvpRecord[];
  onSignInRequest: () => Promise<void>;
}

const CATEGORIES: EventCategory[] = [
  'All',
  'Academic & Research',
  'Public Health',
  'International & Exchange',
  'Community & Sport',
];

const MONTHS = [
  { year: 2026, month: 11, label: 'December 2026' },
  { year: 2027, month: 0, label: 'January 2027' },
  { year: 2027, month: 1, label: 'February 2027' },
  { year: 2027, month: 2, label: 'March 2027' },
  { year: 2027, month: 3, label: 'April 2027' },
];

function formatDisplayDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function EventCalendarSection({
  user,
  userChapter,
  userFullName,
  rsvps,
  onSignInRequest,
}: EventCalendarSectionProps) {
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('All');
  const [monthIdx, setMonthIdx] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState<EpsaEvent | null>(
    EPSA_EVENTS[0]
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  // RSVP form state inside drawer
  const [rsvpMode, setRsvpMode] = useState<'In-Person' | 'Virtual'>('In-Person');
  const [rsvpChapter, setRsvpChapter] = useState(
    userChapter || EPSA_CHAPTERS[0]
  );
  const [rsvpName, setRsvpName] = useState(userFullName || '');
  const [rsvpSaving, setRsvpSaving] = useState(false);
  const [rsvpFeedback, setRsvpFeedback] = useState<string | null>(null);
  const [rsvpError, setRsvpError] = useState<string | null>(null);

  const filteredEvents = useMemo(() => {
    return EPSA_EVENTS.filter(
      (evt) => selectedCategory === 'All' || evt.category === selectedCategory
    );
  }, [selectedCategory]);

  const rsvpByEventId = useMemo(() => {
    const map = new Map<string, EventRsvpRecord>();
    for (const item of rsvps) {
      map.set(item.eventId, item);
    }
    return map;
  }, [rsvps]);

  const currentMonth = MONTHS[monthIdx];

  const calendarCells = useMemo(() => {
    const firstDay = new Date(
      Date.UTC(currentMonth.year, currentMonth.month, 1)
    ).getUTCDay();
    const daysInMonth = new Date(
      Date.UTC(currentMonth.year, currentMonth.month + 1, 0)
    ).getUTCDate();

    const cells: Array<{
      day: number | null;
      isoDate: string | null;
      events: EpsaEvent[];
    }> = [];

    for (let i = 0; i < firstDay; i++) {
      cells.push({ day: null, isoDate: null, events: [] });
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const mm = String(currentMonth.month + 1).padStart(2, '0');
      const dd = String(day).padStart(2, '0');
      const isoDate = `${currentMonth.year}-${mm}-${dd}`;
      const dayEvents = filteredEvents.filter((e) => e.date === isoDate);
      cells.push({ day, isoDate, events: dayEvents });
    }
    return cells;
  }, [currentMonth, filteredEvents]);

  function openEventInspector(evt: EpsaEvent) {
    setSelectedEvent(evt);
    setRsvpFeedback(null);
    setRsvpError(null);
    const existing = rsvpByEventId.get(evt.id);
    if (existing) {
      setRsvpMode(existing.attendanceMode);
      setRsvpChapter(existing.chapter);
      setRsvpName(existing.attendeeName);
    } else {
      setRsvpMode(evt.mode === 'Virtual' ? 'Virtual' : 'In-Person');
      setRsvpChapter(userChapter || EPSA_CHAPTERS[0]);
      setRsvpName(userFullName || user?.displayName || '');
    }
    setDrawerOpen(true);
  }

  async function handleRsvpSubmit(targetStatus: 'confirmed' | 'cancelled') {
    if (!selectedEvent) return;
    if (!user) {
      await onSignInRequest();
      return;
    }

    const cleanName = (
      rsvpName.trim() ||
      user.displayName ||
      'EPSA Member'
    ).slice(0, 120);
    if (cleanName.length < 2) {
      setRsvpError('Please enter your full name (at least 2 characters).');
      return;
    }

    const cleanChapter = (rsvpChapter || EPSA_CHAPTERS[0]).slice(0, 120);
    const rsvpId = `${selectedEvent.id}_${user.uid}`;
    const existing = rsvpByEventId.get(selectedEvent.id);

    setRsvpSaving(true);
    setRsvpError(null);
    setRsvpFeedback(null);

    try {
      const docRef = doc(db, 'eventRsvps', rsvpId);
      if (!existing) {
        await setDoc(docRef, {
          rsvpId,
          eventId: selectedEvent.id,
          eventTitle: selectedEvent.title.slice(0, 160),
          eventDate: selectedEvent.date,
          uid: user.uid,
          attendeeName: cleanName,
          attendeeEmail: user.email || '',
          chapter: cleanChapter,
          attendanceMode: rsvpMode,
          status: 'confirmed',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setRsvpFeedback('Your seat reservation is confirmed.');
      } else {
        await updateDoc(docRef, {
          attendeeName: cleanName,
          chapter: cleanChapter,
          attendanceMode: rsvpMode,
          status: targetStatus,
          updatedAt: serverTimestamp(),
        });
        setRsvpFeedback(
          targetStatus === 'confirmed'
            ? 'Your RSVP has been updated and confirmed.'
            : 'Your seat reservation has been cancelled.'
        );
      }
    } catch (error) {
      handleFirestoreError(
        error,
        existing ? OperationType.UPDATE : OperationType.CREATE,
        `eventRsvps/${rsvpId}`
      );
    } finally {
      setRsvpSaving(false);
    }
  }

  return (
    <section
      id="events"
      className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700 tracking-wide">
              National &amp; Chapter Calendar · 2026–2027
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight mt-2"
              style={{ textWrap: 'balance' }}
            >
              Event Calendar &amp; Seat Reservations
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Browse upcoming symposia, AMR campus drives, Directed Studies defenses, and Pharma Cup qualifiers. Select any event to reserve your chapter seat.
            </p>
          </div>

          {/* Calendar vs List View Switcher */}
          <div className="inline-flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('calendar')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                viewMode === 'calendar'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CalendarIcon className="w-4 h-4" />
              <span>Month Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                viewMode === 'list'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <List className="w-4 h-4" />
              <span>Full Schedule</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-6 flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter events by category"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                  active
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {viewMode === 'calendar' ? (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Month Grid */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
                <h3 className="font-display text-lg font-semibold text-slate-900 tabular-nums">
                  {currentMonth.label}
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={monthIdx === 0}
                    onClick={() => setMonthIdx((i) => Math.max(0, i - 1))}
                    aria-label="Previous month"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={monthIdx === MONTHS.length - 1}
                    onClick={() =>
                      setMonthIdx((i) => Math.min(MONTHS.length - 1, i + 1))
                    }
                    aria-label="Next month"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50 text-center text-xs font-medium text-slate-500">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                  <div key={d} className="py-2.5">
                    {d}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7">
                {calendarCells.map((cell, idx) => {
                  const hasEvent = cell.events.length > 0;
                  return (
                    <div
                      key={cell.isoDate || `blank-${idx}`}
                      className={`min-h-[84px] sm:min-h-[96px] p-2 border-b border-r border-slate-100 ${
                        cell.day ? 'bg-white' : 'bg-slate-50/60'
                      }`}
                    >
                      {cell.day && (
                        <>
                          <span className="font-mono text-xs text-slate-500 tabular-nums">
                            {cell.day}
                          </span>
                          <div className="mt-1.5 space-y-1">
                            {cell.events.map((evt) => {
                              const isSelected = selectedEvent?.id === evt.id;
                              const isRsvped =
                                rsvpByEventId.get(evt.id)?.status ===
                                'confirmed';
                              return (
                                <button
                                  key={evt.id}
                                  type="button"
                                  onClick={() => openEventInspector(evt)}
                                  className={`w-full text-left px-2 py-1 rounded text-[11px] font-medium leading-tight transition-colors cursor-pointer truncate ${
                                    isSelected
                                      ? 'bg-blue-700 text-white'
                                      : isRsvped
                                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                        : 'bg-blue-50 text-blue-800 hover:bg-blue-100'
                                  }`}
                                  title={evt.title}
                                >
                                  {evt.title}
                                </button>
                              );
                            })}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected Event & Month Highlights Sidebar */}
            <aside className="lg:col-span-4 space-y-5">
              {selectedEvent && (
                <div className="bg-white border border-slate-200 rounded-xl p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium text-blue-700">
                      {selectedEvent.category}
                    </span>
                    <span className="font-mono tabular-nums">
                      {formatDisplayDate(selectedEvent.date)}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-slate-900 mt-2">
                    {selectedEvent.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {selectedEvent.summary}
                  </p>

                  <dl className="mt-5 pt-4 border-t border-slate-100 space-y-2.5 text-xs text-slate-600">
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <dd>{selectedEvent.time}</dd>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <dd>{selectedEvent.location}</dd>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Users className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <dd>
                        Host: {selectedEvent.hostChapter} · Capacity{' '}
                        <span className="tabular-nums">
                          {selectedEvent.capacity}
                        </span>
                      </dd>
                    </div>
                  </dl>

                  {rsvpByEventId.get(selectedEvent.id)?.status ===
                    'confirmed' && (
                    <div className="mt-4 flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        Confirmed Seat (
                        {rsvpByEventId.get(selectedEvent.id)?.attendanceMode})
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => openEventInspector(selectedEvent)}
                    className="mt-5 w-full px-4 py-2.5 bg-blue-700 text-white text-sm font-medium rounded-lg hover:bg-blue-800 transition-colors cursor-pointer min-h-[44px]"
                  >
                    {rsvpByEventId.get(selectedEvent.id)?.status === 'confirmed'
                      ? 'Manage Reservation'
                      : 'Reserve Seat (RSVP)'}
                  </button>
                </div>
              )}

              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h4 className="text-sm font-semibold text-slate-900">
                  Upcoming Highlights
                </h4>
                <ul className="mt-3 divide-y divide-slate-100">
                  {filteredEvents.slice(0, 4).map((evt) => (
                    <li key={evt.id} className="py-3 first:pt-1 last:pb-0">
                      <button
                        type="button"
                        onClick={() => {
                          const [y, m] = evt.date.split('-').map(Number);
                          const foundMonth = MONTHS.findIndex(
                            (mo) => mo.year === y && mo.month === m - 1
                          );
                          if (foundMonth >= 0) setMonthIdx(foundMonth);
                          setSelectedEvent(evt);
                        }}
                        className="w-full text-left group cursor-pointer"
                      >
                        <p className="font-mono text-xs text-slate-500 tabular-nums">
                          {formatDisplayDate(evt.date)} · {evt.mode}
                        </p>
                        <p className="text-sm font-medium text-slate-800 group-hover:text-blue-700 transition-colors mt-0.5">
                          {evt.title}
                        </p>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        ) : (
          <div className="mt-8 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            {filteredEvents.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                No events match the selected category.
              </div>
            ) : (
              filteredEvents.map((evt) => {
                const confirmed =
                  rsvpByEventId.get(evt.id)?.status === 'confirmed';
                return (
                  <div
                    key={evt.id}
                    className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
                  >
                    <div className="space-y-1.5 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-medium text-slate-800 tabular-nums">
                          {formatDisplayDate(evt.date)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-blue-700 font-medium">
                          {evt.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{evt.mode}</span>
                        <span aria-hidden="true">·</span>
                        <span>{evt.hostChapter}</span>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-slate-900">
                        {evt.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {evt.summary}
                      </p>
                      <p className="text-xs text-slate-500 pt-1">
                        {evt.time} · {evt.location}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {confirmed && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Reserved</span>
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => openEventInspector(evt)}
                        className="px-4 py-2.5 bg-blue-700 text-white text-sm font-medium rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                      >
                        {confirmed ? 'Manage Seat' : 'Inspect & RSVP'}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Event Detail & RSVP Modal Drawer */}
      {drawerOpen && selectedEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-drawer-title"
          className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/50 backdrop-blur-[1px]"
        >
          <div className="w-full max-w-lg h-full bg-white border-l border-slate-200 overflow-y-auto p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
                <p className="text-xs font-medium text-blue-700">
                  {selectedEvent.category} · {selectedEvent.mode}
                </p>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close event details"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3
                id="event-drawer-title"
                className="font-display text-2xl font-semibold text-slate-900 mt-5"
              >
                {selectedEvent.title}
              </h3>

              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <p>
                  <span className="font-medium text-slate-800">Date: </span>
                  <span className="font-mono tabular-nums">
                    {formatDisplayDate(selectedEvent.date)}
                  </span>{' '}
                  · {selectedEvent.time}
                </p>
                <p>
                  <span className="font-medium text-slate-800">Location: </span>
                  {selectedEvent.location}
                </p>
                <p>
                  <span className="font-medium text-slate-800">Host: </span>
                  {selectedEvent.hostChapter}
                </p>
              </div>

              <p className="mt-4 text-sm text-slate-700 leading-relaxed">
                {selectedEvent.summary}
              </p>

              <div className="mt-6 pt-5 border-t border-slate-200">
                <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">
                  Program Agenda
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {selectedEvent.agenda.map((item, i) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-blue-700 mt-0.5 tabular-nums">
                        0{i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* RSVP Section */}
              <div className="mt-7 pt-6 border-t border-slate-200">
                <h4 className="font-display text-lg font-semibold text-slate-900">
                  Reserve Your Seat
                </h4>
                {!user ? (
                  <div className="mt-3 bg-slate-50 border border-slate-200 rounded-xl p-5">
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Sign in with your Google account to confirm your seat and track upcoming chapter RSVPs.
                    </p>
                    <button
                      type="button"
                      onClick={() => void onSignInRequest()}
                      className="mt-4 w-full px-4 py-2.5 bg-blue-700 text-white text-sm font-medium rounded-lg hover:bg-blue-800 transition-colors cursor-pointer min-h-[44px]"
                    >
                      Sign In with Google to RSVP
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 space-y-4">
                    <div>
                      <label
                        htmlFor="rsvp-name"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="rsvp-name"
                        type="text"
                        maxLength={120}
                        value={rsvpName}
                        onChange={(e) => setRsvpName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rsvp-chapter"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        University Chapter
                      </label>
                      <select
                        id="rsvp-chapter"
                        value={rsvpChapter}
                        onChange={(e) => setRsvpChapter(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      >
                        {EPSA_CHAPTERS.map((ch) => (
                          <option key={ch} value={ch}>
                            {ch}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-slate-700 mb-1.5">
                        Attendance Format
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {(['In-Person', 'Virtual'] as const).map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setRsvpMode(mode)}
                            className={`py-2.5 px-3 text-sm font-medium rounded-lg border transition-colors cursor-pointer min-h-[44px] ${
                              rsvpMode === mode
                                ? 'bg-blue-700 text-white border-blue-700'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>
                    </div>

                    {rsvpError && (
                      <p className="text-xs font-medium text-red-700">
                        {rsvpError}
                      </p>
                    )}
                    {rsvpFeedback && (
                      <p className="text-xs font-medium text-emerald-700">
                        {rsvpFeedback}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        type="button"
                        disabled={rsvpSaving}
                        onClick={() => void handleRsvpSubmit('confirmed')}
                        className="flex-1 px-4 py-2.5 bg-blue-700 text-white text-sm font-medium rounded-lg hover:bg-blue-800 disabled:opacity-60 transition-colors cursor-pointer min-h-[44px]"
                      >
                        {rsvpSaving
                          ? 'Saving...'
                          : rsvpByEventId.get(selectedEvent.id)?.status ===
                              'confirmed'
                            ? 'Update Seat Reservation'
                            : 'Confirm Seat Reservation'}
                      </button>
                      {rsvpByEventId.get(selectedEvent.id)?.status ===
                        'confirmed' && (
                        <button
                          type="button"
                          disabled={rsvpSaving}
                          onClick={() => void handleRsvpSubmit('cancelled')}
                          className="px-4 py-2.5 bg-white text-slate-700 border border-slate-300 text-sm font-medium rounded-lg hover:bg-slate-50 disabled:opacity-60 transition-colors cursor-pointer min-h-[44px]"
                        >
                          Cancel Seat
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
