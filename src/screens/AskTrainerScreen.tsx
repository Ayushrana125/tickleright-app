import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Clock, Send } from 'lucide-react';

import { ScreenHeader } from '../components/ui';
import { member } from '../data/sample';
import { useStore } from '../lib/store';

export function AskTrainerScreen() {
  const { state, actions, track } = useStore();
  const [text, setText] = useState('');
  const end = useRef<HTMLDivElement>(null);
  const last = state.trainerChat.at(-1);

  useEffect(() => {
    end.current?.scrollIntoView({ block: 'end' });
  }, [state.trainerChat.length]);

  const send = (e: FormEvent) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    actions.askTrainer(t);
    track('trainer_question_sent');
    setText('');
  };

  return (
    <div className="flex min-h-full flex-col">
      <ScreenHeader title="Ask a Trainer" />
      <div className="mx-4 flex items-center gap-3 rounded-[20px] bg-[#e0f6f5] p-3">
        <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl">
          🧑‍🏫
        </span>
        <div>
          <p className="text-[13px] font-semibold text-ink">{member.trainer}, {member.firstName}’s trainer</p>
          <p className="flex items-center gap-1 text-[11px] text-[#0b6b67]">
            <Clock size={11} aria-hidden="true" /> Usually replies within a day
          </p>
        </div>
      </div>
      <ol aria-label="Messages" className="flex-1 space-y-3 px-4 py-4">
        {state.trainerChat.map((m) => (
          <li key={m.id} className={`flex ${m.from === 'parent' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                m.from === 'parent' ? 'rounded-br-md bg-brand text-white' : 'card rounded-bl-md text-ink'
              }`}
            >
              <span className="sr-only">{m.from === 'parent' ? 'You: ' : `${member.trainer}: `}</span>
              {m.text}
              <span className={`mt-1 block text-[10px] ${m.from === 'parent' ? 'text-white/75' : 'text-faint'}`}>{m.when}</span>
            </div>
          </li>
        ))}
        {last?.from === 'parent' && last.when === 'now' ? (
          <li className="text-center text-[11px] text-muted">Sent. {member.trainer} will reply soon. We’ll let you know.</li>
        ) : null}
        <div ref={end} />
      </ol>
      <form onSubmit={send} className="sticky bottom-0 flex gap-2 border-t border-line bg-white/95 px-4 py-3 backdrop-blur">
        <label className="min-w-0 flex-1">
          <span className="sr-only">Your question</span>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ask about practice, progress, anything…"
            className="w-full rounded-full border border-line bg-white px-4 py-2.5 text-[13px] focus:border-brand focus:outline-none"
          />
        </label>
        <button
          type="submit"
          disabled={!text.trim()}
          aria-label="Send"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-white disabled:bg-faint"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
