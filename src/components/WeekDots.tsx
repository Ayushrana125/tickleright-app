import { Check } from 'lucide-react';

import type { DayState } from '../lib/progress';

const DAY_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const SAID: Record<DayState, string> = {
  done: 'played',
  today: 'today',
  missed: 'rest day',
  todo: 'still to come',
};

/** Monday to Sunday: sun-yellow ticks for days played. Missed days look calm, not red. */
export function WeekDots({ days, size = 'sm' }: { days: DayState[]; size?: 'sm' | 'md' }) {
  const box = size === 'md' ? 'h-8 w-8' : 'h-7 w-7';
  return (
    <ol aria-label="This week" className="flex justify-between">
      {days.map((state, i) => {
        const look =
          state === 'done'
            ? 'bg-sun text-ink'
            : state === 'today'
              ? 'border-2 border-dashed border-sun text-ink'
              : 'bg-cream text-faint';
        return (
          <li key={i} aria-label={`${DAY_LETTERS[i]}: ${SAID[state]}`}>
            <span className={`flex ${box} items-center justify-center rounded-full text-[11px] font-semibold ${look}`}>
              {state === 'done' ? <Check size={13} strokeWidth={3} aria-hidden="true" /> : DAY_LETTERS[i]}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
