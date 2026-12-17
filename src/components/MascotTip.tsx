import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import type { Mascot } from '../data/mascots';

/** How long the friend stays, including sliding in and out (see .mascot-tip). */
const STAY_MS = 5200;

/**
 * A friend pops up at the bottom left, says one line, and goes.
 * Drawn over the screen inside the phone frame, so it stays in view even if
 * the page scrolls. Tap it to send it away early.
 */
export function MascotTip({ mascot, line }: { mascot: Mascot; line: string }) {
  const [shown, setShown] = useState(true);
  const [frame] = useState(() => document.querySelector<HTMLElement>('.app-frame'));

  useEffect(() => {
    const t = window.setTimeout(() => setShown(false), STAY_MS);
    return () => window.clearTimeout(t);
  }, []);

  if (!shown || !frame) return null;
  return createPortal(
    <div role="status" className="absolute bottom-[92px] left-2 z-30">
      <button
        type="button"
        onClick={() => setShown(false)}
        aria-label={`${mascot.name} says: ${line} Tap to close.`}
        className="flex items-end gap-1 text-left"
      >
        <img src={mascot.image} alt="" className="mascot-tip-body h-[118px] w-auto" />
        <span className="mascot-tip-bubble mb-16 max-w-[210px] rounded-2xl rounded-bl-sm bg-white px-3.5 py-2.5 text-[13px] leading-snug font-semibold text-ink shadow-[0_8px_24px_rgb(46_51_80/0.18)]">
          {line}
        </span>
      </button>
    </div>,
    frame,
  );
}
