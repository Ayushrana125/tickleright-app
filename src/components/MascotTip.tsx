import { useRef, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';

import type { Mascot } from '../data/mascots';

/** How long the friend takes to fly to its corner, or to slide away. */
const LEAVE_MS = 550;

/**
 * A friend comes in over a dark screen and says one line, with one button.
 * When the button is tapped, the friend shrinks and flies to `dock` (a spot in
 * the screen header) if there is one, or else slides off to the side. Drawn
 * inside the phone frame, so it covers the whole screen even if the page
 * scrolls.
 */
export function MascotTip({
  mascot,
  line,
  dock,
  onDone,
  button = 'Let’s go!!',
  later,
}: {
  mascot: Mascot;
  line: string;
  dock?: RefObject<HTMLElement | null>;
  /** Called once the friend has landed or left. */
  onDone: (choice: 'button' | 'later') => void;
  button?: string;
  /** A quieter second way out, e.g. "Not now". */
  later?: string;
}) {
  const [leaving, setLeaving] = useState(false);
  const [frame] = useState(() => document.querySelector<HTMLElement>('.app-frame'));
  const body = useRef<HTMLImageElement>(null);

  const close = (choice: 'button' | 'later') => {
    if (leaving) return;
    setLeaving(true);
    const img = body.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const to = dock?.current?.getBoundingClientRect();
    let target = 'translate(-120%, 15%) rotate(-14deg)';
    if (img && to) {
      // Fly from where the friend stands to the middle of the dock, shrinking to fit it.
      const from = img.getBoundingClientRect();
      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top + to.height / 2 - (from.top + from.height / 2);
      const scale = Math.min(to.width / from.width, to.height / from.height);
      target = `translate(${dx}px, ${dy}px) scale(${scale})`;
    }
    if (img) {
      img.style.transformOrigin = 'center';
      // A scripted animation, not a CSS transition: swapping the entrance
      // animation for a transition made the friend jump instead of fly.
      img.animate([{ transform: 'none' }, { transform: target }], {
        duration: reduce ? 0 : LEAVE_MS,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        fill: 'forwards',
      });
    }
    window.setTimeout(() => onDone(choice), LEAVE_MS);
  };

  if (!frame) return null;
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mascot-tip-line"
      onKeyDown={(e) => e.key === 'Escape' && close('later')}
      className={`mascot-tip absolute inset-0 z-40 ${leaving ? 'mascot-tip-leaving pointer-events-none' : ''}`}
    >
      <div aria-hidden="true" className="mascot-tip-shade absolute inset-0 bg-black/75" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col px-4 pb-8">
        <div className="mascot-tip-bubble relative ml-auto max-w-[260px] rounded-3xl rounded-bl-md bg-white px-4 py-3.5 shadow-[0_10px_30px_rgb(0_0_0/0.25)]">
          <p id="mascot-tip-line" className="font-display text-[17px] leading-snug font-extrabold text-ink">
            {line}
          </p>
          <button
            type="button"
            // The main way on, so it takes focus for keyboards and screen readers.
            autoFocus
            onClick={() => close('button')}
            className="mt-3 w-full rounded-full bg-brand py-2.5 font-display text-base font-black text-white shadow-[0_6px_16px_rgb(217_53_86/0.4)] active:scale-95"
          >
            {button}
          </button>
          {later ? (
            <button type="button" onClick={() => close('later')} className="mt-1.5 w-full py-1.5 text-xs font-semibold text-muted">
              {later}
            </button>
          ) : null}
        </div>
        <img ref={body} src={mascot.image} alt={mascot.name} className="mascot-tip-body -mt-3 h-[208px] w-auto self-start" />
      </div>
    </div>,
    frame,
  );
}

/**
 * The friend's spot in the header. Empty (but holding its place, so the
 * flight has somewhere to land) while the friend is talking; then the friend
 * sits here, and a tap brings its line back.
 */
export function MascotDock({
  mascot,
  dockRef,
  docked,
  onOpen,
}: {
  mascot: Mascot;
  dockRef: RefObject<HTMLButtonElement | null>;
  docked: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      ref={dockRef}
      type="button"
      onClick={onOpen}
      disabled={!docked}
      aria-label={`${mascot.name}. Tap to hear again`}
      className="h-14 w-14 shrink-0"
    >
      {docked ? <img src={mascot.image} alt="" className="mascot-docked h-full w-full object-contain" /> : null}
    </button>
  );
}
