import { useState } from 'react';
import { createPortal } from 'react-dom';

import type { Mascot } from '../data/mascots';

/** Length of the slide-out in .mascot-tip-leaving. */
const LEAVE_MS = 350;

/**
 * A friend comes in over a dark screen, says one line, and stays until the
 * child taps "Let’s go!!". Drawn inside the phone frame, so it covers the
 * whole screen even if the page scrolls.
 */
export function MascotTip({ mascot, line }: { mascot: Mascot; line: string }) {
  const [state, setState] = useState<'here' | 'leaving' | 'gone'>('here');
  const [frame] = useState(() => document.querySelector<HTMLElement>('.app-frame'));

  const close = () => {
    if (state !== 'here') return;
    setState('leaving');
    window.setTimeout(() => setState('gone'), LEAVE_MS);
  };

  if (state === 'gone' || !frame) return null;
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mascot-tip-line"
      onKeyDown={(e) => e.key === 'Escape' && close()}
      className={`mascot-tip absolute inset-0 z-40 ${state === 'leaving' ? 'mascot-tip-leaving' : ''}`}
    >
      <div aria-hidden="true" className="mascot-tip-shade absolute inset-0 bg-black/75" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col px-4 pb-8">
        <div className="mascot-tip-bubble relative ml-auto max-w-[260px] rounded-3xl rounded-bl-md bg-white px-4 py-3.5 shadow-[0_10px_30px_rgb(0_0_0/0.25)]">
          <p id="mascot-tip-line" className="font-display text-[17px] leading-snug font-extrabold text-ink">
            {line}
          </p>
          <button
            type="button"
            // The only way on, so it takes focus for keyboards and screen readers.
            autoFocus
            onClick={close}
            className="mt-3 w-full rounded-full bg-brand py-2.5 font-display text-base font-black text-white shadow-[0_6px_16px_rgb(217_53_86/0.4)] active:scale-95"
          >
            Let’s go!!
          </button>
        </div>
        <img src={mascot.image} alt={mascot.name} className="mascot-tip-body -mt-3 h-[208px] w-auto self-start" />
      </div>
    </div>,
    frame,
  );
}
