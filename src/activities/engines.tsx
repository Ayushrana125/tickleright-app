import { useEffect, useRef, useState } from 'react';
import { Check, Minus, Plus, Volume2 } from 'lucide-react';

import type {
  ChecklistActivity,
  CounterActivity,
  MemoryActivity,
  PickActivity,
} from '../data/activities';
import { PrimaryButton } from '../components/ui';
import { canSpeak, speak, stopSpeaking } from '../lib/speech';

/** What a finished activity reports back for the cheer. */
export type Result = { summary: string; score: 'great' | 'good' | 'kept-going' };

/* ───────────── Memory: flip cards to find pairs ───────────── */

type Card = { id: number; emoji: string; name: string };

function shuffledDeck(a: MemoryActivity): Card[] {
  const pairs = a.pictures.flatMap((p) => [p, p]);
  for (let i = pairs.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return pairs.map((p, id) => ({ id, ...p }));
}

export function MemoryGame({ activity, onDone }: { activity: MemoryActivity; onDone: (r: Result) => void }) {
  const [deck] = useState(() => shuffledDeck(activity));
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<string>>(() => new Set());
  const [moves, setMoves] = useState(0);
  const [startedAt] = useState(() => Date.now());
  const timer = useRef<number | undefined>(undefined);
  const total = activity.pictures.length;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const pick = (i: number) => {
    if (open.length === 2 || open.includes(i) || matched.has(deck[i].name)) return;
    if (open.length === 0) {
      setOpen([i]);
      return;
    }
    const tries = moves + 1;
    setMoves(tries);
    const first = deck[open[0]];
    if (first.name === deck[i].name) {
      const next = new Set(matched).add(first.name);
      setMatched(next);
      setOpen([]);
      if (next.size === total) {
        const seconds = Math.round((Date.now() - startedAt) / 1000);
        timer.current = window.setTimeout(
          () =>
            onDone({
              summary: `All ${total} pairs found in ${tries} tries · ${seconds} seconds`,
              score: tries <= total + 3 ? 'great' : tries <= total * 2 + 2 ? 'good' : 'kept-going',
            }),
          700,
        );
      }
      return;
    }
    // Not a pair: show both for a moment, then turn them back over.
    setOpen([open[0], i]);
    timer.current = window.setTimeout(() => setOpen([]), 900);
  };

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="card flex items-center justify-between px-4 py-3">
        <p className="text-xs text-muted">
          Pairs <span className="font-display text-lg font-black text-ink">{matched.size}/{total}</span>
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
                onClick={() => pick(i)}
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
      <p className="mt-auto text-center text-xs text-muted">Say each picture out loud together. It helps it stick.</p>
    </div>
  );
}

/* ───────────── Pick: questions with picture answers ───────────── */

export function PickGame({ activity, onDone }: { activity: PickActivity; onDone: (r: Result) => void }) {
  const [round, setRound] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [right, setRight] = useState<string | null>(null);
  const [firstTry, setFirstTry] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  const r = activity.rounds[round];
  const total = activity.rounds.length;
  const isNumber = r.options.every((o) => /^\d+$/.test(o.name));

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      stopSpeaking();
    },
    [],
  );

  const choose = (name: string) => {
    if (right) return;
    if (name !== r.answer) {
      setWrong((w) => [...w, name]);
      return;
    }
    const clean = wrong.length === 0;
    const score = firstTry + (clean ? 1 : 0);
    setFirstTry(score);
    setRight(name);
    timer.current = window.setTimeout(() => {
      if (round + 1 < total) {
        setRound(round + 1);
        setWrong([]);
        setRight(null);
      } else {
        onDone({
          summary: `${score} of ${total} right on the first try`,
          score: score === total ? 'great' : score >= total / 2 ? 'good' : 'kept-going',
        });
      }
    }, 1100);
  };

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="flex items-center gap-2 px-1" aria-label={`Question ${round + 1} of ${total}`}>
        {activity.rounds.map((_, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`h-2 flex-1 rounded-full ${i < round || (i === round && right) ? 'bg-sun' : i === round ? 'bg-tangerine/40' : 'bg-white'}`}
          />
        ))}
      </div>

      <section className="card px-5 py-6 text-center" aria-live="polite">
        <p className="font-display text-xl font-extrabold text-ink">{r.say && !canSpeak() ? r.say : r.prompt}</p>
        {r.say && canSpeak() ? (
          <button
            type="button"
            onClick={() => speak(r.say ?? '', undefined, { slow: true })}
            className="mx-auto mt-3 flex items-center gap-2 rounded-full bg-slate px-4 py-2 text-xs font-semibold text-white"
          >
            <Volume2 size={15} aria-hidden="true" /> Hear it
          </button>
        ) : null}
        {r.show ? (
          <p aria-label={r.show.replace('❔', 'what comes next')} className="mt-4 text-4xl tracking-wide">
            {r.show}
          </p>
        ) : null}
      </section>

      <ul aria-label="Choices" className={`grid gap-3 ${r.options.length === 4 ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {r.options.map((o) => {
          const isRight = right === o.name;
          const isWrong = wrong.includes(o.name);
          return (
            <li key={o.name}>
              <button
                type="button"
                onClick={() => choose(o.name)}
                aria-label={isNumber ? o.name : `${o.name}${isWrong ? ', not this one' : ''}${isRight ? ', correct!' : ''}`}
                className={`flex aspect-square w-full flex-col items-center justify-center gap-1 rounded-[22px] border-2 bg-white transition ${
                  isRight ? 'pop border-teal bg-[#e0f6f5]' : isWrong ? 'wobble border-line opacity-40' : 'border-line'
                }`}
              >
                <span aria-hidden="true" className={isNumber ? 'font-display text-5xl font-black text-ink' : 'text-5xl'}>
                  {o.emoji}
                </span>
                {isRight ? <Check size={18} className="text-[#0e8c87]" aria-hidden="true" /> : null}
              </button>
            </li>
          );
        })}
      </ul>

      <p className="mt-auto min-h-5 text-center text-xs font-semibold text-ink">
        {right ? `Yes! The ${right}. 🎉` : wrong.length > 0 ? 'Good try! Have another look.' : 'Take your time.'}
      </p>
    </div>
  );
}

/* ───────────── Counter: find N things around you ───────────── */

export function CounterTask({ activity, onDone }: { activity: CounterActivity; onDone: (r: Result) => void }) {
  const [count, setCount] = useState(0);
  const target = activity.target;
  const reached = count >= target;
  const pct = Math.min(count / target, 1);
  const colour = activity.colour ?? 'var(--color-coral)';
  return (
    <div className="flex flex-1 flex-col gap-4">
      <section className="card flex flex-col items-center px-5 py-6 text-center" aria-live="polite">
        <div className="relative h-40 w-40">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="50" cy="50" r="44" stroke="var(--color-cream)" strokeWidth="10" fill="none" />
            <circle
              cx="50"
              cy="50"
              r="44"
              // A round cap draws a dot even at zero length, so hide the arc until the first find.
              opacity={count > 0 ? 1 : 0}
              stroke={colour}
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${pct * 276.5} 276.5`}
              className="transition-[stroke-dasharray] duration-300"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span key={count} className="pop font-display text-5xl font-black text-ink">
              {count}
            </span>
            <span className="text-xs text-muted">of {target}</span>
          </div>
        </div>
        <p className="mt-3 font-display text-lg font-extrabold text-ink">
          {reached ? `All ${target} ${activity.thing}! 🎉` : `Found ${count} ${activity.thing}`}
        </p>
        <div className="mt-4 flex items-center gap-4">
          <button
            type="button"
            onClick={() => setCount((c) => Math.max(0, c - 1))}
            disabled={count === 0}
            aria-label="One less"
            className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-line text-muted disabled:opacity-40"
          >
            <Minus size={20} />
          </button>
          <button
            type="button"
            onClick={() => setCount((c) => c + 1)}
            aria-label={`Found one more. ${count} so far`}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-brand text-white shadow-[0_8px_20px_rgb(217_53_86/0.35)] active:scale-95"
          >
            <Plus size={34} strokeWidth={3} />
          </button>
          <span className="w-12" aria-hidden="true" />
        </div>
      </section>

      <section className="card p-4">
        <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">Ideas if you’re stuck</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {activity.ideas.map((idea) => (
            <li key={idea} className="rounded-full bg-cream px-3 py-1 text-[11px] text-ink">
              {idea}
            </li>
          ))}
        </ul>
      </section>

      <PrimaryButton
        className="mt-auto"
        disabled={count === 0}
        onClick={() =>
          onDone({
            summary: `${count} ${activity.thing} found together`,
            score: count >= target ? 'great' : 'kept-going',
          })
        }
      >
        {reached ? 'We did it!' : count === 0 ? `Tap + for each one` : 'We’re done for today'}
      </PrimaryButton>
    </div>
  );
}

/* ───────────── Checklist: do each step, tick it off ───────────── */

export function ChecklistTask({ activity, onDone }: { activity: ChecklistActivity; onDone: (r: Result) => void }) {
  const [done, setDone] = useState<Set<number>>(() => new Set());
  const all = done.size === activity.items.length;
  const toggle = (i: number) =>
    setDone((d) => {
      const next = new Set(d);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  return (
    <div className="flex flex-1 flex-col gap-4">
      <p className="px-1 text-xs text-muted" aria-live="polite">
        {done.size} of {activity.items.length} done {all ? '· Amazing! 🎉' : ''}
      </p>
      <ul className="space-y-3">
        {activity.items.map((item, i) => {
          const on = done.has(i);
          return (
            <li key={item.label}>
              <button
                type="button"
                role="checkbox"
                aria-checked={on}
                onClick={() => toggle(i)}
                className={`card flex w-full items-center gap-3 p-3.5 text-left transition ${on ? '!bg-[#f0faf6]' : ''}`}
              >
                <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cream text-2xl">
                  {item.emoji}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-[13px] font-semibold ${on ? 'text-[#14713f]' : 'text-ink'}`}>{item.label}</span>
                  {item.hint ? <span className="text-[11px] text-muted">{item.hint}</span> : null}
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 ${
                    on ? 'pop border-teal bg-teal text-white' : 'border-line'
                  }`}
                >
                  {on ? <Check size={15} strokeWidth={3} /> : null}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <PrimaryButton
        className="mt-auto"
        disabled={done.size === 0}
        onClick={() =>
          onDone({
            summary: `${done.size} of ${activity.items.length} done together`,
            score: all ? 'great' : done.size >= activity.items.length / 2 ? 'good' : 'kept-going',
          })
        }
      >
        {all ? 'We did it all!' : done.size === 0 ? 'Tick each one you do' : 'We’re done for today'}
      </PrimaryButton>
    </div>
  );
}
