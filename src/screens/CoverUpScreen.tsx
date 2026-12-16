import { useMemo, useState } from 'react';
import { CalendarClock, ChevronLeft, ChevronRight, X } from 'lucide-react';

import {
  Dialog,
  EmptyState,
  Page,
  PrimaryButton,
  ScreenHeader,
  SecondaryButton,
  SectionLabel,
  Segmented,
  StatusChip,
} from '../components/ui';
import { coverUpSlots, member, type Booking, type Slot } from '../data/sample';
import { addDays, dayKey, formatDate, formatLongDay, fromKey, monthYear, type DayKey } from '../lib/dates';
import { useStore } from '../lib/store';

type Tab = 'reserve' | 'bookings';

export function CoverUpScreen() {
  const [tab, setTab] = useState<Tab>('reserve');
  return (
    <div>
      <ScreenHeader title="Cover-Up Session" />
      <Page>
        <Segmented
          label="Cover-up"
          value={tab}
          onChange={setTab}
          options={[
            { value: 'reserve', label: 'Reserve Slot' },
            { value: 'bookings', label: 'My bookings' },
          ]}
        />
        {tab === 'reserve' ? <Reserve onBooked={() => setTab('bookings')} /> : <MyBookings />}
      </Page>
    </div>
  );
}

function Reserve({ onBooked }: { onBooked: () => void }) {
  const { state, today, actions, track, notify } = useStore();
  const slots = useMemo(() => coverUpSlots(today), [today]);
  const byDay = useMemo(() => {
    const m = new Map<DayKey, Slot[]>();
    for (const s of slots) m.set(s.day, [...(m.get(s.day) ?? []), s]);
    return m;
  }, [slots]);
  const [month, setMonth] = useState(() => today.slice(0, 7));
  const [selected, setSelected] = useState<DayKey | null>(null);
  const [confirm, setConfirm] = useState<Slot | null>(null);
  const bookedDays = new Set(state.bookings.filter((b) => b.status === 'upcoming').map((b) => b.day + b.batch));

  const book = (slot: Slot) => {
    actions.book(slot);
    track('cover_up_booked', { day: slot.day, batch: slot.batch });
    notify(`Booked for ${formatDate(slot.day)} 🎉`);
    setConfirm(null);
    onBooked();
  };

  return (
    <>
      <section
        aria-label="Your package"
        className="flex items-center gap-3 rounded-[20px] border border-[#cfe9dc] bg-[#e7f5ee] p-4"
      >
        <div className="min-w-0 flex-1">
          <p className="text-sm leading-snug font-semibold text-ink">{member.batch.replace(' (Testing Venue)', '')}</p>
          <p className="mt-0.5 text-[11px] text-muted">{member.centre}</p>
          <p className="text-[11px] text-muted">Valid till {formatDate(member.packageValidTill)}</p>
        </div>
        <div className="text-center">
          <p className="font-display text-3xl font-black text-[#14713f]">{state.sessionsLeft}</p>
          <p className="text-[10px] text-muted">sessions left</p>
        </div>
      </section>

      <SectionLabel>Select date</SectionLabel>
      <Calendar
        month={month}
        today={today}
        selected={selected}
        byDay={byDay}
        onMonth={setMonth}
        onSelect={setSelected}
      />

      {selected ? (
        <section aria-label={`Batches on ${formatLongDay(selected)}`} className="space-y-3">
          <SectionLabel>{formatLongDay(selected)}</SectionLabel>
          {(byDay.get(selected) ?? []).map((slot) => {
            const already = bookedDays.has(slot.day + slot.batch);
            return (
              <div key={slot.id} className="card flex items-center gap-3 p-4">
                <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#e0f6f5] text-[#0e8c87]">
                  <CalendarClock size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] leading-snug font-semibold text-ink">{slot.batch}</p>
                  <p className="text-[11px] text-muted">
                    {slot.time} · {slot.seatsLeft} {slot.seatsLeft === 1 ? 'seat' : 'seats'} left
                  </p>
                </div>
                <button
                  type="button"
                  disabled={already || state.sessionsLeft === 0}
                  onClick={() => setConfirm(slot)}
                  className="shrink-0 rounded-full bg-brand px-3.5 py-2 text-xs font-semibold text-white disabled:bg-faint"
                >
                  {already ? 'Booked' : 'Reserve'}
                </button>
              </div>
            );
          })}
        </section>
      ) : (
        <p className="text-center text-xs text-muted">Tap a date to see its batches.</p>
      )}

      {confirm ? (
        <Dialog
          title="Reserve this slot?"
          onClose={() => setConfirm(null)}
          actions={
            <>
              <SecondaryButton onClick={() => setConfirm(null)}>Not now</SecondaryButton>
              <PrimaryButton onClick={() => book(confirm)}>Reserve</PrimaryButton>
            </>
          }
        >
          <p className="font-semibold">{confirm.batch}</p>
          <p className="mt-1 text-muted">
            {formatLongDay(confirm.day)} · {confirm.time}
          </p>
          <p className="mt-3 text-xs text-muted">This uses 1 of your {state.sessionsLeft} sessions. You can cancel up to a day before.</p>
        </Dialog>
      ) : null}
    </>
  );
}

const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function Calendar({
  month,
  today,
  selected,
  byDay,
  onMonth,
  onSelect,
}: {
  month: string;
  today: DayKey;
  selected: DayKey | null;
  byDay: Map<DayKey, Slot[]>;
  onMonth: (m: string) => void;
  onSelect: (d: DayKey) => void;
}) {
  const first = fromKey(`${month}-01`);
  const daysInMonth = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const blanks = first.getDay();
  const shift = (n: number) => onMonth(dayKey(new Date(first.getFullYear(), first.getMonth() + n, 1)).slice(0, 7));
  const canBack = month > today.slice(0, 7);
  const lastSlotMonth = [...byDay.keys()].sort().at(-1)?.slice(0, 7) ?? month;
  const canNext = month < lastSlotMonth;
  return (
    <section aria-label="Calendar" className="card p-4">
      <div className="flex items-center justify-between">
        <button type="button" disabled={!canBack} onClick={() => shift(-1)} aria-label="Previous month" className="p-1 text-slate disabled:text-faint">
          <ChevronLeft size={18} />
        </button>
        <p className="text-sm font-semibold text-ink">{monthYear(`${month}-01`)}</p>
        <button type="button" disabled={!canNext} onClick={() => shift(1)} aria-label="Next month" className="p-1 text-slate disabled:text-faint">
          <ChevronRight size={18} />
        </button>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-y-1 text-center text-[10px] text-muted" aria-hidden="true">
        {WEEK.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {Array.from({ length: blanks }, (_, i) => (
          <span key={`b${i}`} />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = addDays(`${month}-01`, i);
          const free = byDay.get(day)?.length ?? 0;
          const isSel = selected === day;
          const isToday = day === today;
          return (
            <button
              key={day}
              type="button"
              disabled={free === 0}
              onClick={() => onSelect(day)}
              aria-pressed={isSel}
              aria-label={`${formatLongDay(day)}${free ? `, ${free} ${free === 1 ? 'slot' : 'slots'}` : ', no slots'}`}
              className={`flex h-11 flex-col items-center justify-center rounded-xl text-[13px] ${
                isSel
                  ? 'bg-brand font-bold text-white'
                  : free
                    ? 'bg-slate-soft font-semibold text-ink'
                    : isToday
                      ? 'border border-slate/40 text-muted'
                      : 'text-faint'
              }`}
            >
              {fromKey(day).getDate()}
              {free ? <span className={`text-[8px] ${isSel ? 'text-white/85' : 'text-muted'}`}>{free} {free === 1 ? 'slot' : 'slots'}</span> : null}
            </button>
          );
        })}
      </div>
      <p className="mt-3 flex items-center gap-2 text-[10px] text-muted">
        <span aria-hidden="true" className="h-3 w-3 rounded bg-slate-soft" /> Available session
      </p>
    </section>
  );
}

const STATUS: Record<Booking['status'], { label: string; tone: 'green' | 'red' | 'grey' | 'blue' }> = {
  upcoming: { label: 'Upcoming', tone: 'blue' },
  attended: { label: 'Attended', tone: 'green' },
  cancelled: { label: 'Cancelled', tone: 'grey' },
  no_show: { label: 'No-show', tone: 'red' },
};

function MyBookings() {
  const { state, actions, track, notify } = useStore();
  const [cancel, setCancel] = useState<Booking | null>(null);
  const upcoming = state.bookings.filter((b) => b.status === 'upcoming').sort((a, b) => a.day.localeCompare(b.day));
  const history = state.bookings.filter((b) => b.status !== 'upcoming').sort((a, b) => b.day.localeCompare(a.day));
  return (
    <>
      {upcoming.length ? (
        <section className="space-y-3" aria-label="Upcoming">
          <SectionLabel>Upcoming</SectionLabel>
          {upcoming.map((b) => (
            <BookingCard key={b.id} booking={b} action={() => setCancel(b)} />
          ))}
        </section>
      ) : (
        <EmptyState emoji="📅" title="No upcoming cover-ups" text="Missed a class? Reserve a slot in another batch." />
      )}
      {history.length ? (
        <section className="space-y-3" aria-label="History">
          <SectionLabel>History</SectionLabel>
          {history.map((b) => (
            <BookingCard key={b.id} booking={b} />
          ))}
        </section>
      ) : null}
      {cancel ? (
        <Dialog
          title="Cancel this cover-up?"
          onClose={() => setCancel(null)}
          actions={
            <>
              <SecondaryButton onClick={() => setCancel(null)}>Keep it</SecondaryButton>
              <PrimaryButton
                onClick={() => {
                  actions.cancelBooking(cancel.id);
                  track('cover_up_cancelled', { day: cancel.day });
                  notify('Cancelled. The session is back in your package.');
                  setCancel(null);
                }}
              >
                Cancel it
              </PrimaryButton>
            </>
          }
        >
          {formatLongDay(cancel.day)} · {cancel.time}
        </Dialog>
      ) : null}
    </>
  );
}

function BookingCard({ booking: b, action }: { booking: Booking; action?: () => void }) {
  const s = STATUS[b.status];
  return (
    <div className="card p-4">
      <p className="text-[13px] font-semibold text-ink">{formatLongDay(b.day)}</p>
      <p className="mt-0.5 text-xs text-muted">{b.batch}</p>
      <div className="mt-3 flex items-center justify-between">
        <StatusChip tone={s.tone}>{s.label}</StatusChip>
        {action ? (
          <button type="button" onClick={action} className="flex items-center gap-1 text-xs font-semibold text-brand-ink">
            <X size={13} aria-hidden="true" /> Cancel
          </button>
        ) : null}
      </div>
    </div>
  );
}
