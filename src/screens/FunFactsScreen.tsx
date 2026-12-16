import { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Volume2 } from 'lucide-react';

import { Page, ScreenHeader } from '../components/ui';
import { funFacts } from '../data/sample';
import { canSpeak, speak } from '../lib/speech';
import { useStore } from '../lib/store';

const TINTS = ['#fde3e7', '#e3ebf5', '#fff1e0', '#e0f6f5'];

export function FunFactsScreen() {
  const { state, actions, track } = useStore();
  const [i, setI] = useState(0);
  const f = funFacts[i];
  const saved = state.savedFacts.includes(f.id);
  return (
    <div className="flex min-h-full flex-col">
      <ScreenHeader title="Fun Facts" />
      <Page className="flex-1">
        <p className="text-center text-xs text-muted" aria-live="polite">
          Fact {i + 1} of {funFacts.length}
        </p>
        <section
          key={f.id}
          className="pop card flex flex-col items-center px-6 py-8 text-center"
          style={{ background: `linear-gradient(180deg, ${TINTS[i % TINTS.length]}, #fff 70%)` }}
        >
          <span aria-hidden="true" className="text-[80px] leading-none">
            {f.emoji}
          </span>
          <p className="mt-6 font-display text-[22px] leading-snug font-black text-ink">{f.fact}</p>
          <p className="mt-4 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate">{f.ask}</p>
          <div className="mt-6 flex gap-3">
            {canSpeak() ? (
              <button
                type="button"
                onClick={() => speak(f.fact)}
                className="flex items-center gap-1.5 rounded-full bg-slate px-4 py-2 text-xs font-semibold text-white"
              >
                <Volume2 size={14} aria-hidden="true" /> Read it to me
              </button>
            ) : null}
            <button
              type="button"
              aria-pressed={saved}
              onClick={() => {
                actions.toggleFact(f.id);
                if (!saved) track('fun_fact_saved', { fact: f.id });
              }}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold ${saved ? 'bg-brand-soft text-brand-ink' : 'border border-line bg-white text-ink'}`}
            >
              <Heart size={14} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" /> {saved ? 'Saved' : 'Save'}
            </button>
          </div>
        </section>
        <div className="mt-auto flex items-center justify-between">
          <button
            type="button"
            onClick={() => setI((n) => Math.max(0, n - 1))}
            disabled={i === 0}
            aria-label="Previous fact"
            className="card flex h-12 w-12 items-center justify-center !rounded-full text-slate disabled:opacity-40"
          >
            <ChevronLeft size={22} />
          </button>
          <p className="text-[11px] text-muted">{state.savedFacts.length} saved</p>
          <button
            type="button"
            onClick={() => setI((n) => Math.min(funFacts.length - 1, n + 1))}
            disabled={i === funFacts.length - 1}
            aria-label="Next fact"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white disabled:bg-faint"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </Page>
    </div>
  );
}
