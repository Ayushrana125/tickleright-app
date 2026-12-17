import { useState } from 'react';
import { Heart } from 'lucide-react';

import mascot from '../assets/mascot.png';
import type { Mascot } from '../data/mascots';
import { member } from '../data/sample';

/**
 * A character pops in, hops, and says something kind: the day's friend when
 * one is given (the activity cheer), otherwise the Tickle Right brain.
 */
export function MascotCheer({ message, sleepy = false, friend }: { message: string; sleepy?: boolean; friend?: Mascot }) {
  return (
    <figure className="flex flex-col items-center">
      <blockquote className="pop relative rounded-2xl bg-slate px-4 py-2.5 text-center text-[13px] leading-snug font-semibold text-white">
        {message}
        <span aria-hidden="true" className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-slate" />
      </blockquote>
      <div className={`relative mt-3 ${friend ? 'h-36 w-36' : 'h-28 w-28'}`}>
        <span aria-hidden="true" className="sparkle absolute top-3 -left-3 text-xl">
          {sleepy ? '🌙' : '✨'}
        </span>
        <span aria-hidden="true" className="sparkle sparkle-late absolute top-0 -right-3 text-lg">
          {sleepy ? '💤' : '🎉'}
        </span>
        <img src={friend?.image ?? mascot} alt="" className={`h-full w-full object-contain ${sleepy ? 'mascot-sleepy' : 'mascot-cheer'}`} />
      </div>
      <figcaption className="sr-only">{friend ? `${friend.name} cheers` : 'The Tickle Right brain cheers'}</figcaption>
    </figure>
  );
}

const PARENT_CHEERS = [
  'Kids remember who played with them. Today, that was you.',
  'Thank you for showing up today. Playing together is the best part of practice.',
  'Small daily play adds up. You’re building {child}’s brain, one day at a time.',
  'Your attention is the best reward {child} gets. Lovely work today.',
  'Five calm minutes together can be the best part of a child’s day. You gave that.',
];

export const SUPER_PARENT_DAYS = 5;

/** The parent's own moment: thanks, time together, and the weekly badge. */
export function ParentCheer({ minutes, days }: { minutes: number; days: number }) {
  const [cheer] = useState(() => PARENT_CHEERS[Math.floor(Math.random() * PARENT_CHEERS.length)]);
  const earned = days >= SUPER_PARENT_DAYS;
  const left = SUPER_PARENT_DAYS - days;
  return (
    <section aria-labelledby="parent-cheer-title" className="pop pop-late card overflow-hidden">
      <div className="flex items-center gap-2 bg-gradient-to-r from-[#fff1e0] to-[#fde3e7] px-4 py-2.5">
        <Heart size={15} className="text-coral" fill="currentColor" aria-hidden="true" />
        <h2 id="parent-cheer-title" className="font-display text-base font-extrabold text-ink">
          And a big cheer for you as a Parent!
        </h2>
      </div>
      <div className="p-4">
        <p className="text-[13px] leading-snug text-ink">{cheer.replaceAll('{child}', member.firstName)}</p>
        <dl className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-2xl bg-cream px-3 py-2.5">
            <dt className="text-[11px] text-muted">Together this week</dt>
            <dd className="font-display text-xl font-black text-ink">{minutes} min</dd>
          </div>
          <div className="rounded-2xl bg-cream px-3 py-2.5">
            <dt className="text-[11px] text-muted">Days you showed up</dt>
            <dd className="font-display text-xl font-black text-ink">
              {days} <span className="text-sm font-extrabold text-muted">of 7</span>
            </dd>
          </div>
        </dl>
        <div className="mt-4 flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg ${earned ? 'pop bg-sun' : 'bg-cream grayscale'}`}
          >
            ⭐
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-ink">
              {earned
                ? 'You earned Super Parent this week!'
                : `${left} more ${left === 1 ? 'day' : 'days'} to earn Super Parent`}
            </p>
            <div
              role="progressbar"
              aria-label="Super Parent badge"
              aria-valuemin={0}
              aria-valuemax={SUPER_PARENT_DAYS}
              aria-valuenow={Math.min(days, SUPER_PARENT_DAYS)}
              className="mt-1.5 h-2 overflow-hidden rounded-full bg-cream"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-coral to-brand-dark"
                style={{ width: `${Math.min(days / SUPER_PARENT_DAYS, 1) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
