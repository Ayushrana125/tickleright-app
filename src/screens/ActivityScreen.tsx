import { useRef, useState, type ChangeEvent } from 'react';
import { useNavigate } from 'react-router';
import { Camera, Clock, Flame, Lightbulb, MapPin, Play, RotateCcw, Sparkles } from 'lucide-react';

import {
  ChecklistTask,
  CounterTask,
  MemoryGame,
  PickGame,
  type Result,
} from '../activities/engines';
import { MascotCheer, ParentCheer, SUPER_PARENT_DAYS } from '../components/Cheers';
import { MascotDock, MascotTip } from '../components/MascotTip';
import { PrimaryButton, ScreenHeader, SecondaryButton } from '../components/ui';
import { WeekDots } from '../components/WeekDots';
import { WHERE_LABEL, isOffScreen, type Activity } from '../data/activities';
import { introLine, mascotFor } from '../data/mascots';
import { member } from '../data/sample';
import { shrinkPhoto } from '../lib/photo';
import { parentWeek, streak, weekDots } from '../lib/progress';
import { useStore } from '../lib/store';
import { useToday } from '../lib/today';

type Phase = 'intro' | 'play' | 'done';

const FEELINGS = [
  { emoji: '😄', label: 'Loved it' },
  { emoji: '🙂', label: 'Liked it' },
  { emoji: '😐', label: 'Found it hard' },
];

function cheerFor(a: Activity, r: Result): string {
  const name = member.firstName;
  if (r.score === 'kept-going') return 'You kept going and had fun. That’s how brains grow!';
  if (a.kind === 'memory') return r.score === 'great' ? 'Super memory! You remembered so many!' : `Brilliant focus, ${name}!`;
  if (a.kind === 'counter') return r.score === 'great' ? `What a hunt, ${name}! You found them all!` : 'Great finding!';
  if (a.kind === 'checklist') return r.score === 'great' ? `You did every one, ${name}! Amazing!` : 'Lovely work together!';
  return r.score === 'great' ? `Every answer right, ${name}! Super thinking!` : `Great thinking, ${name}!`;
}

export function ActivityScreen() {
  const { activity } = useToday();
  const [phase, setPhase] = useState<Phase>('intro');
  const [result, setResult] = useState<Result | null>(null);
  const [round, setRound] = useState(0);
  const { state, actions, track, today } = useStore();
  // The day's friend talks first, then sits small in the header.
  const [friendTalking, setFriendTalking] = useState(true);
  const dock = useRef<HTMLButtonElement>(null);
  const friend = mascotFor(activity);

  const start = () => {
    setRound((n) => n + 1);
    setPhase('play');
    track('activity_started', { activity: activity.id });
  };

  const finish = (r: Result) => {
    const before = parentWeek(state.completions, today).days;
    const c = { day: today, kind: 'activity' as const, id: activity.id, minutes: activity.minutes };
    const after = parentWeek([...state.completions.filter((x) => !(x.day === today && x.id === activity.id)), c], today).days;
    actions.complete(c);
    track('activity_completed', { activity: activity.id, kind: activity.kind, where: activity.where });
    if (before < SUPER_PARENT_DAYS && after >= SUPER_PARENT_DAYS) track('parent_badge_earned', { badge: 'super_parent' });
    setResult(r);
    setPhase('done');
  };

  return (
    <div className="flex min-h-full flex-col">
      <ScreenHeader
        title={activity.title}
        back="/"
        // On the finish screen the friend comes down to cheer, so the corner is empty.
        right={phase === 'done' ? undefined : <MascotDock mascot={friend} dockRef={dock} docked={!friendTalking} onOpen={() => setFriendTalking(true)} />}
      />
      <div className="flex flex-1 flex-col px-4 pb-6">
        {phase === 'intro' ? <Intro activity={activity} onStart={start} /> : null}
        {friendTalking ? (
          <MascotTip
            mascot={friend}
            line={introLine(activity, member.firstName)}
            dock={dock}
            onDocked={() => setFriendTalking(false)}
          />
        ) : null}
        {phase === 'play' ? <Engine key={round} activity={activity} onDone={finish} /> : null}
        {phase === 'done' && result ? <Done activity={activity} result={result} onAgain={start} /> : null}
      </div>
    </div>
  );
}

function Engine({ activity, onDone }: { activity: Activity; onDone: (r: Result) => void }) {
  switch (activity.kind) {
    case 'memory':
      return <MemoryGame activity={activity} onDone={onDone} />;
    case 'pick':
      return <PickGame activity={activity} onDone={onDone} />;
    case 'counter':
      return <CounterTask activity={activity} onDone={onDone} />;
    case 'checklist':
      return <ChecklistTask activity={activity} onDone={onDone} />;
  }
}

function Intro({ activity: a, onStart }: { activity: Activity; onStart: () => void }) {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <section className="card flex flex-col items-center px-5 pt-6 pb-5 text-center">
        <div aria-hidden="true" className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-brand-soft text-5xl">
          {a.emoji}
        </div>
        <p className="mt-4 font-display text-xl font-extrabold text-ink">{a.tagline}</p>
        <p className="mt-1 text-xs text-muted">Today’s play for {member.firstName}</p>
        <ul aria-label="About this activity" className="mt-4 flex flex-wrap justify-center gap-2">
          <Chip icon={<Clock size={13} />} text={`${a.minutes} min`} />
          <Chip icon={<MapPin size={13} />} text={WHERE_LABEL[a.where]} />
          <Chip icon={<Sparkles size={13} />} text={a.skill} />
          <Chip text={a.ages} />
        </ul>
      </section>

      {isOffScreen(a) ? (
        <p className="rounded-2xl bg-[#e0f6f5] px-4 py-2.5 text-center text-xs font-medium text-[#0b6b67]">
          📵 This one happens off the screen. The phone just keeps count.
        </p>
      ) : null}

      <section aria-labelledby="how-title" className="card p-4">
        <h2 id="how-title" className="font-display text-lg font-extrabold text-ink">
          How to play together
        </h2>
        <ol className="mt-3 space-y-3">
          {a.steps.map((s, i) => (
            <li key={s} className="flex gap-3 text-[13px] leading-snug text-ink">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky text-xs font-semibold text-ink">
                {i + 1}
              </span>
              {s}
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="Why it helps" className="flex gap-3 rounded-[20px] bg-[#fff6e0] p-4">
        <Lightbulb size={18} className="mt-0.5 shrink-0 text-[#c97412]" aria-hidden="true" />
        <p className="text-xs leading-relaxed text-ink">
          <span className="font-semibold">Why it helps: </span>
          {a.why}
        </p>
      </section>

      <PrimaryButton className="mt-auto" onClick={onStart}>
        <Play size={16} fill="currentColor" aria-hidden="true" />
        {isOffScreen(a) ? 'Let’s start' : 'Start playing'}
      </PrimaryButton>
    </div>
  );
}

function Chip({ icon, text }: { icon?: React.ReactNode; text: string }) {
  return (
    <li className="flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-[11px] font-medium text-ink">
      {icon ? <span aria-hidden="true">{icon}</span> : null}
      {text}
    </li>
  );
}

function Done({ activity, result, onAgain }: { activity: Activity; result: Result; onAgain: () => void }) {
  const { state, actions, track, today } = useStore();
  const navigate = useNavigate();
  const record = state.completions.find((c) => c.day === today && c.id === activity.id);
  const week = parentWeek(state.completions, today);
  const days = streak(state.completions, today);
  return (
    <div className="flex flex-1 flex-col gap-4">
      <section className="card flex flex-col items-center px-5 pt-5 pb-5 text-center" aria-live="polite">
        <MascotCheer message={cheerFor(activity, result)} friend={mascotFor(activity)} />
        <p className="mt-2 font-display text-2xl font-black text-title">Well done, {member.firstName}!</p>
        <p className="mt-1 text-xs text-muted">{result.summary}</p>
        {days > 0 ? (
          <div className="mt-4 flex items-center gap-1.5 rounded-full bg-[#fff6e0] px-3 py-1.5 text-xs font-semibold text-ink">
            <Flame size={14} className="text-coral" aria-hidden="true" />
            {days}-day streak
          </div>
        ) : null}
        <div className="mt-4 w-full">
          <WeekDots days={weekDots(state.completions, today)} size="md" />
        </div>
      </section>

      <ParentCheer minutes={week.minutes} days={week.days} />

      {isOffScreen(activity) ? <KeepMoment activity={activity} /> : null}

      <section aria-labelledby="feel-title" className="card p-4">
        <h2 id="feel-title" className="font-display text-lg font-extrabold text-ink">
          How did {member.firstName} find it?
        </h2>
        <p className="text-[11px] text-muted">It helps us pick the next activities.</p>
        <div role="radiogroup" aria-labelledby="feel-title" className="mt-3 grid grid-cols-3 gap-2">
          {FEELINGS.map((f) => {
            const chosen = record?.feeling === f.label;
            return (
              <button
                key={f.label}
                type="button"
                role="radio"
                aria-checked={chosen}
                onClick={() => {
                  actions.setFeeling(today, activity.id, f.label);
                  track('activity_feeling', { activity: activity.id, feeling: f.label });
                }}
                className={`flex flex-col items-center gap-1 rounded-2xl border-2 py-2.5 text-[11px] font-medium ${
                  chosen ? 'border-brand bg-brand-soft text-brand-ink' : 'border-line text-ink'
                }`}
              >
                <span aria-hidden="true" className="text-2xl">
                  {f.emoji}
                </span>
                {f.label}
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <SecondaryButton onClick={onAgain}>
          <RotateCcw size={15} aria-hidden="true" />
          Again
        </SecondaryButton>
        <PrimaryButton onClick={() => navigate('/')}>Done</PrimaryButton>
      </div>
    </div>
  );
}

/** Off-screen activities can keep a photo of the moment in the child's timeline. */
function KeepMoment({ activity }: { activity: Activity }) {
  const { state, actions, track, today, notify } = useStore();
  const input = useRef<HTMLInputElement>(null);
  const kept = state.memories.find((m) => m.day === today && m.title === activity.title);
  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const photo = await shrinkPhoto(file);
      actions.addMemory({ day: today, title: activity.title, photo });
      track('memory_added', { activity: activity.id });
      notify('Saved to the timeline 💛');
    } catch {
      notify('Sorry, that photo could not be read. Try another one.');
    }
  };
  return (
    <section aria-labelledby="moment-title" className="card flex items-center gap-3 p-4">
      {kept ? (
        <img src={kept.photo} alt={`Photo from ${activity.title}`} className="h-16 w-16 shrink-0 rounded-2xl object-cover" />
      ) : (
        <span aria-hidden="true" className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-cream">
          <Camera size={22} className="text-muted" />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <h2 id="moment-title" className="text-[13px] font-semibold text-ink">
          {kept ? 'Moment saved to the timeline' : 'Keep this moment'}
        </h2>
        <p className="text-[11px] text-muted">Optional. Photos stay private to your family.</p>
      </div>
      <button
        type="button"
        onClick={() => input.current?.click()}
        className="shrink-0 rounded-full border border-brand px-3 py-1.5 text-xs font-semibold text-brand-ink"
      >
        {kept ? 'Change' : 'Add photo'}
      </button>
      <input ref={input} type="file" accept="image/*" capture="environment" className="sr-only" tabIndex={-1} aria-hidden="true" onChange={onFile} />
    </section>
  );
}
