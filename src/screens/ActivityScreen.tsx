import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, Clock, Flame, Heart, Lightbulb, Play, RotateCcw, Sparkles } from 'lucide-react';

import mascot from '../assets/mascot.png';
import { member, parentPlay, todayActivity, type DayState } from '../data/mock';

type Phase = 'intro' | 'play' | 'done';
type Card = { id: number; emoji: string; name: string };

const FEELINGS = [
  { emoji: '😄', label: 'Loved it' },
  { emoji: '🙂', label: 'Liked it' },
  { emoji: '😐', label: 'Found it hard' },
];

function shuffledDeck(): Card[] {
  const pairs = todayActivity.pictures.flatMap((p) => [p, p]);
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return pairs.map((p, id) => ({ id, ...p }));
}

export function ActivityScreen({ onBack }: { onBack: () => void }) {
  const [phase, setPhase] = useState<Phase>('intro');
  const [deck, setDeck] = useState<Card[]>(shuffledDeck);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const startedAt = useRef(0);

  const flipBack = useRef<number | undefined>(undefined);

  // Stop a pending flip-back if the page closes mid-game.
  useEffect(() => () => window.clearTimeout(flipBack.current), []);

  const start = () => {
    window.clearTimeout(flipBack.current);
    setDeck(shuffledDeck());
    setOpen([]);
    setMatched(new Set());
    setMoves(0);
    startedAt.current = Date.now();
    setPhase('play');
  };

  const pick = (i: number) => {
    if (open.length === 2 || open.includes(i) || matched.has(deck[i].name)) return;
    if (open.length === 0) {
      setOpen([i]);
      return;
    }
    setMoves((m) => m + 1);
    const first = deck[open[0]];
    if (first.name === deck[i].name) {
      const next = new Set(matched).add(first.name);
      setMatched(next);
      setOpen([]);
      if (next.size === todayActivity.pictures.length) {
        setSeconds(Math.round((Date.now() - startedAt.current) / 1000));
        flipBack.current = window.setTimeout(() => setPhase('done'), 700);
      }
      return;
    }
    // Not a pair: show both for a moment, then turn them back over.
    setOpen([open[0], i]);
    flipBack.current = window.setTimeout(() => setOpen([]), 900);
  };

  return (
    <div className="flex min-h-full flex-col">
      <header className="flex items-center gap-1 px-3 pt-6 pb-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to home"
          className="flex h-10 w-10 items-center justify-center rounded-full text-title"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-display text-2xl font-black text-title">{todayActivity.title}</h1>
      </header>

      {phase === 'intro' ? <Intro onStart={start} /> : null}
      {phase === 'play' ? (
        <Board deck={deck} open={open} matched={matched} moves={moves} onPick={pick} />
      ) : null}
      {phase === 'done' ? (
        <Done moves={moves} seconds={seconds} onAgain={start} onHome={onBack} />
      ) : null}
    </div>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  const a = todayActivity;
  return (
    <div className="flex flex-1 flex-col gap-4 px-4 pb-6">
      <section className="card flex flex-col items-center px-5 pt-6 pb-5 text-center">
        <div
          aria-hidden="true"
          className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-brand-soft text-5xl"
        >
          🧩
        </div>
        <p className="mt-4 font-display text-xl font-extrabold">Find the matching pairs</p>
        <p className="mt-1 text-xs text-muted">Today’s play for {member.firstName}</p>
        <ul aria-label="About this activity" className="mt-4 flex flex-wrap justify-center gap-2">
          <Chip icon={<Clock size={13} />} text={`${a.minutes} min`} />
          <Chip icon={<Sparkles size={13} />} text={a.skill} />
          <Chip text={a.ages} />
        </ul>
      </section>

      <section aria-labelledby="how-title" className="card p-4">
        <h2 id="how-title" className="font-display text-lg font-extrabold">
          How to play together
        </h2>
        <ol className="mt-3 space-y-3">
          {a.steps.map((s, i) => (
            <li key={i} className="flex gap-3 text-[13px] leading-snug">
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

      <button
        type="button"
        onClick={onStart}
        className="mt-auto flex items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgb(217_53_86/0.3)]"
      >
        <Play size={16} fill="currentColor" aria-hidden="true" />
        Start playing
      </button>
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

function Board({
  deck,
  open,
  matched,
  moves,
  onPick,
}: {
  deck: Card[];
  open: number[];
  matched: Set<string>;
  moves: number;
  onPick: (i: number) => void;
}) {
  const total = todayActivity.pictures.length;
  return (
    <div className="flex flex-1 flex-col gap-4 px-4 pb-6">
      <div className="card flex items-center justify-between px-4 py-3">
        <p className="text-xs text-muted">
          Pairs found{' '}
          <span className="font-display text-lg font-black text-ink">
            {matched.size}/{total}
          </span>
        </p>
        <div
          role="progressbar"
          aria-label="Pairs found"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={matched.size}
          className="mx-4 h-2 flex-1 overflow-hidden rounded-full bg-cream"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-sun to-tangerine transition-[width]"
            style={{ width: `${(matched.size / total) * 100}%` }}
          />
        </div>
        <p className="text-xs text-muted">
          Tries <span className="font-display text-lg font-black text-ink">{moves}</span>
        </p>
      </div>

      <ul aria-label="Cards" className="grid grid-cols-3 gap-3">
        {deck.map((c, i) => {
          const isMatched = matched.has(c.name);
          const isOpen = isMatched || open.includes(i);
          return (
            <li key={c.id} className="aspect-[4/5]">
              <button
                type="button"
                onClick={() => onPick(i)}
                disabled={isMatched}
                data-open={isOpen}
                aria-label={isOpen ? `Card ${i + 1}: ${c.name}${isMatched ? ', matched' : ''}` : `Card ${i + 1}, face down`}
                className="flip-card h-full w-full"
              >
                <span className="flip-inner block">
                  <span className="flip-face flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#e3405f] to-brand-dark shadow-[0_4px_12px_rgb(194_41_75/0.25)]">
                    <span aria-hidden="true" className="font-display text-3xl font-black text-white/80">
                      ?
                    </span>
                  </span>
                  <span
                    className={`flip-face flip-front flex items-center justify-center rounded-2xl border-2 bg-white text-5xl ${
                      isMatched ? 'border-teal' : 'border-line'
                    }`}
                  >
                    <span aria-hidden="true">{c.emoji}</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <p className="mt-auto text-center text-xs text-muted">
        Say each picture out loud together. It helps it stick.
      </p>
    </div>
  );
}

const DAY_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

/** What the mascot says: praise the effort, never compare. */
function cheerFor(moves: number) {
  const pairs = todayActivity.pictures.length;
  if (moves <= pairs + 3) return `Super memory! Every pair in just ${moves} tries!`;
  if (moves <= pairs * 2 + 2) return `Brilliant focus, ${member.firstName}! You remembered so many!`;
  return 'You kept going and found them all. That’s how brains grow!';
}

function MascotCheer({ moves }: { moves: number }) {
  return (
    <figure className="flex flex-col items-center">
      <blockquote className="pop relative rounded-2xl bg-slate px-4 py-2.5 text-[13px] leading-snug font-semibold text-white">
        {cheerFor(moves)}
        <span
          aria-hidden="true"
          className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-slate"
        />
      </blockquote>
      <div className="relative mt-3 h-28 w-28">
        <span aria-hidden="true" className="sparkle absolute -left-3 top-3 text-xl">
          ✨
        </span>
        <span aria-hidden="true" className="sparkle sparkle-late absolute -right-3 top-0 text-lg">
          🎉
        </span>
        <img src={mascot} alt="" className="mascot-cheer h-full w-full object-contain" />
      </div>
      <figcaption className="sr-only">The Tickle Right brain cheers</figcaption>
    </figure>
  );
}

/** The parent gets their own moment: thanks, time together, and a badge to work towards. */
function ParentCheer({ daysPlayed }: { daysPlayed: number }) {
  const [cheer] = useState(
    () => parentPlay.cheers[Math.floor(Math.random() * parentPlay.cheers.length)],
  );
  const minutes = parentPlay.minutesThisWeekBeforeToday + todayActivity.minutes;
  const target = parentPlay.badgeDays;
  const earned = daysPlayed >= target;
  const left = target - daysPlayed;
  return (
    <section
      aria-labelledby="parent-cheer-title"
      className="pop pop-late card overflow-hidden"
    >
      <div className="flex items-center gap-2 bg-gradient-to-r from-[#fff1e0] to-[#fde3e7] px-4 py-2.5">
        <Heart size={15} className="text-coral" fill="currentColor" aria-hidden="true" />
        <h2 id="parent-cheer-title" className="font-display text-base font-extrabold text-ink">
          And a big cheer for you as a Parent!
        </h2>
      </div>
      <div className="p-4">
        <p className="text-[13px] leading-snug text-ink">
          {cheer.replaceAll('{child}', member.firstName)}
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-2xl bg-cream px-3 py-2.5">
            <dt className="text-[11px] text-muted">Played together this week</dt>
            <dd className="font-display text-xl font-black text-ink">{minutes} min</dd>
          </div>
          <div className="rounded-2xl bg-cream px-3 py-2.5">
            <dt className="text-[11px] text-muted">Days you showed up</dt>
            <dd className="font-display text-xl font-black text-ink">
              {daysPlayed} <span className="text-sm font-extrabold text-muted">of 7</span>
            </dd>
          </div>
        </dl>
        <div className="mt-4 flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg ${
              earned ? 'bg-sun' : 'bg-cream grayscale'
            }`}
          >
            ⭐
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-ink">
              {earned
                ? `You earned ${parentPlay.badgeName} this week!`
                : `${left} more ${left === 1 ? 'day' : 'days'} to earn ${parentPlay.badgeName}`}
            </p>
            <div
              role="progressbar"
              aria-label={`${parentPlay.badgeName} badge`}
              aria-valuemin={0}
              aria-valuemax={target}
              aria-valuenow={Math.min(daysPlayed, target)}
              className="mt-1.5 h-2 overflow-hidden rounded-full bg-cream"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-coral to-brand-dark"
                style={{ width: `${Math.min(daysPlayed / target, 1) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Done({
  moves,
  seconds,
  onAgain,
  onHome,
}: {
  moves: number;
  seconds: number;
  onAgain: () => void;
  onHome: () => void;
}) {
  const [feeling, setFeeling] = useState<string | null>(null);
  const week: DayState[] = todayActivity.week.map((d) => (d === 'today' ? 'done' : d));
  const streak = todayActivity.streak + 1;
  return (
    <div className="flex flex-1 flex-col gap-4 px-4 pb-6">
      <section className="card flex flex-col items-center px-5 pt-6 pb-5 text-center" aria-live="polite">
        <MascotCheer moves={moves} />
        <p className="mt-2 font-display text-2xl font-black text-title">Well done, {member.firstName}!</p>
        <p className="mt-1 text-xs text-muted">All pairs found in {moves} tries · {seconds} seconds</p>

        <div className="mt-5 flex items-center gap-1.5 rounded-full bg-[#fff6e0] px-3 py-1.5 text-xs font-semibold text-ink">
          <Flame size={14} className="text-coral" aria-hidden="true" />
          {streak}-day streak
        </div>
        <ol aria-label="This week" className="mt-4 flex w-full justify-between">
          {week.map((d, i) => (
            <li
              key={i}
              aria-label={`${DAY_LETTERS[i]}: ${d === 'done' ? 'played' : 'still to come'}`}
              className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-semibold ${
                d === 'done' ? 'bg-sun text-ink' : 'bg-cream text-faint'
              }`}
            >
              {DAY_LETTERS[i]}
            </li>
          ))}
        </ol>
      </section>

      <ParentCheer daysPlayed={week.filter((d) => d === 'done').length} />

      <section aria-labelledby="feel-title" className="card p-4">
        <h2 id="feel-title" className="font-display text-lg font-extrabold">
          How did {member.firstName} find it?
        </h2>
        <p className="text-[11px] text-muted">It helps us pick tomorrow’s play.</p>
        <div role="radiogroup" aria-labelledby="feel-title" className="mt-3 grid grid-cols-3 gap-2">
          {FEELINGS.map((f) => {
            const chosen = feeling === f.label;
            return (
              <button
                key={f.label}
                type="button"
                role="radio"
                aria-checked={chosen}
                onClick={() => setFeeling(f.label)}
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

      <div className="mt-auto grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onAgain}
          className="flex items-center justify-center gap-1.5 rounded-full border border-brand py-3 text-sm font-semibold text-brand-ink"
        >
          <RotateCcw size={15} aria-hidden="true" />
          Play again
        </button>
        <button
          type="button"
          onClick={onHome}
          className="rounded-full bg-brand py-3 text-sm font-semibold text-white"
        >
          Done
        </button>
      </div>
    </div>
  );
}
