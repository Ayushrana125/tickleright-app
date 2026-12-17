import { useState } from 'react';
import { FlaskConical, RotateCcw, SkipForward } from 'lucide-react';

import { Dialog, Page, PrimaryButton, ScreenHeader, SecondaryButton, SectionLabel } from '../components/ui';
import { ACTIVITIES, WHERE_LABEL } from '../data/activities';
import { STAGES, type MemberStage } from '../data/sample';
import { addDays, daysBetween, formatDate, formatLongDay } from '../lib/dates';
import { resetWelcomeBack } from '../lib/missYou';
import { activityFor, storyFor } from '../lib/progress';
import { useStore } from '../lib/store';
import { useToday } from '../lib/today';

/**
 * For the team only. Remove before release: it moves the date, switches the
 * member's stage, and shows what the app would send to TickleTrail.
 */
export function TestingScreen() {
  const { state, actions, today, track } = useStore();
  const { notifications } = useToday();
  const [confirmReset, setConfirmReset] = useState(false);
  const next7 = Array.from({ length: 7 }, (_, i) => addDays(today, i));

  return (
    <div>
      <ScreenHeader title="Testing tools" />
      <Page>
        <p className="flex gap-2 rounded-2xl border border-dashed border-slate/50 bg-white/70 px-4 py-3 text-xs text-ink">
          <FlaskConical size={16} className="mt-0.5 shrink-0 text-slate" aria-hidden="true" />
          For our team only. Parents won’t see this screen in the real app.
        </p>

        <SectionLabel>Day</SectionLabel>
        <section className="card p-4">
          <p className="text-[13px] font-semibold text-ink">{formatLongDay(today)}</p>
          <p className="text-[11px] text-muted">
            {state.dayOffset === 0 ? 'Today (real date)' : `${state.dayOffset} ${state.dayOffset === 1 ? 'day' : 'days'} ahead of the real date`} · Day{' '}
            {(((daysBetween(state.anchor, today) % ACTIVITIES.length) + ACTIVITIES.length) % ACTIVITIES.length) + 1} of {ACTIVITIES.length} activities
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <PrimaryButton
              onClick={() => {
                actions.nextDay();
                track('testing_next_day');
              }}
            >
              <SkipForward size={15} aria-hidden="true" /> Try Next
            </PrimaryButton>
            <SecondaryButton onClick={actions.resetDay}>
              <RotateCcw size={15} aria-hidden="true" /> Back to today
            </SecondaryButton>
          </div>
        </section>

        <SectionLabel>Coming up</SectionLabel>
        <ol className="card divide-y divide-line">
          {next7.map((d) => {
            const a = activityFor(state.anchor, d);
            const s = storyFor(state.anchor, d);
            return (
              <li key={d} className="flex items-center gap-3 px-4 py-2.5">
                <span aria-hidden="true" className="text-xl">
                  {a.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-ink">
                    {d === today ? 'Today · ' : ''}
                    {a.title} <span className="font-normal text-muted">· {WHERE_LABEL[a.where]}</span>
                  </p>
                  <p className="truncate text-[11px] text-muted">
                    {formatDate(d)} · 🌙 {s.title}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <SectionLabel>Member stage</SectionLabel>
        <div role="radiogroup" aria-label="Member stage" className="grid grid-cols-2 gap-2">
          {(Object.keys(STAGES) as MemberStage[]).map((k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={state.stage === k}
              onClick={() => {
                actions.setStage(k);
                // So the "we miss you" welcome shows again on Home.
                resetWelcomeBack();
                track('testing_stage', { stage: k });
              }}
              className={`rounded-2xl border-2 px-3 py-2.5 text-left text-xs font-semibold ${
                state.stage === k ? 'border-brand bg-brand-soft text-brand-ink' : 'border-line bg-white text-ink'
              }`}
            >
              <span aria-hidden="true">{STAGES[k].emoji}</span> {STAGES[k].label}
            </button>
          ))}
        </div>
        <p className="px-1 text-[11px] leading-relaxed text-muted">
          Tickle Right Friend is a family who left before finishing. When they open the app, a random friend says how
          much we missed them.
        </p>

        <SectionLabel>Notifications and their journeys</SectionLabel>
        <ul className="card divide-y divide-line">
          {notifications.map((n) => (
            <li key={n.id} className="px-4 py-2.5">
              <p className="text-xs font-semibold text-ink">{n.title}</p>
              <p className="text-[11px] text-slate">TickleTrail: {n.journey}</p>
            </li>
          ))}
        </ul>

        <SectionLabel>Events sent to TickleTrail ({state.events.length})</SectionLabel>
        {state.events.length ? (
          <ul className="card divide-y divide-line">
            {state.events.slice(0, 25).map((e) => (
              <li key={e.id} className="px-4 py-2.5">
                <p className="font-mono text-[11px] font-semibold text-ink">{e.name}</p>
                <p className="truncate font-mono text-[10px] text-muted">
                  {formatDate(e.day)}
                  {e.props ? ` · ${Object.entries(e.props).map(([k, v]) => `${k}=${v}`).join(' ')}` : ''}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="card px-4 py-3 text-xs text-muted">Nothing yet. Play an activity or read a story, then come back.</p>
        )}

        <SecondaryButton onClick={() => setConfirmReset(true)} className="mt-2">
          Reset all sample data
        </SecondaryButton>
        {confirmReset ? (
          <Dialog
            title="Reset everything?"
            onClose={() => setConfirmReset(false)}
            actions={
              <>
                <SecondaryButton onClick={() => setConfirmReset(false)}>Keep</SecondaryButton>
                <PrimaryButton
                  onClick={() => {
                    actions.resetAll();
                    setConfirmReset(false);
                  }}
                >
                  Reset
                </PrimaryButton>
              </>
            }
          >
            Progress, posts, bookings and photos go back to the sample data. You stay signed in.
          </Dialog>
        ) : null}
      </Page>
    </div>
  );
}
