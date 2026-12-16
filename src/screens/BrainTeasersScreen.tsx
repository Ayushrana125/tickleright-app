import { useState } from 'react';
import { Check, Eye } from 'lucide-react';

import { Page, ScreenHeader } from '../components/ui';
import { brainTeasers } from '../data/sample';
import { useStore } from '../lib/store';

export function BrainTeasersScreen() {
  const { state, actions, track } = useStore();
  const [shown, setShown] = useState<string[]>([]);
  const solved = state.solvedTeasers.length;
  return (
    <div>
      <ScreenHeader title="Brain Teasers" />
      <Page>
        <section className="flex items-center gap-3 rounded-[20px] bg-slate-soft p-4">
          <span aria-hidden="true" className="text-3xl">
            💡
          </span>
          <div>
            <p className="font-display text-base font-extrabold text-slate">Ask, wait, then reveal</p>
            <p className="text-xs text-ink">
              Read a riddle aloud. Give your child time to think before you show the answer. {solved}/{brainTeasers.length} solved.
            </p>
          </div>
        </section>
        <ul className="space-y-3">
          {brainTeasers.map((t, i) => {
            const open = shown.includes(t.id);
            const isSolved = state.solvedTeasers.includes(t.id);
            return (
              <li key={t.id} className="card p-4">
                <p className="text-[11px] font-semibold text-muted">Riddle {i + 1}</p>
                <p className="mt-1 text-[14px] leading-snug font-semibold text-ink">{t.q}</p>
                {open ? (
                  <div className="pop mt-3 flex items-center justify-between gap-2 rounded-2xl bg-[#fff6e0] px-3 py-2.5">
                    <p className="text-[13px] font-semibold text-ink">{t.a}</p>
                    <button
                      type="button"
                      aria-pressed={isSolved}
                      onClick={() => {
                        actions.solveTeaser(t.id);
                        track('brain_teaser_solved', { teaser: t.id });
                      }}
                      className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold ${
                        isSolved ? 'bg-[#e1f4e9] text-[#14713f]' : 'bg-white text-brand-ink'
                      }`}
                    >
                      <Check size={12} aria-hidden="true" /> {isSolved ? 'Got it!' : 'We got it'}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShown((s) => [...s, t.id])}
                    className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-slate"
                  >
                    <Eye size={14} aria-hidden="true" /> Show the answer
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </Page>
    </div>
  );
}
