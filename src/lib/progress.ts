import { ACTIVITIES, type Activity } from '../data/activities';
import { STORIES, type Story } from '../data/stories';
import { addDays, daysBetween, weekDays, type DayKey } from './dates';

export type Completion = {
  day: DayKey;
  kind: 'activity' | 'story';
  id: string;
  minutes: number;
  feeling?: string;
};

function rotate<T>(list: T[], anchor: DayKey, day: DayKey): T {
  const n = list.length;
  const i = ((daysBetween(anchor, day) % n) + n) % n;
  return list[i];
}

/** The activity for a day: the list in order, starting on the anchor day. */
export function activityFor(anchor: DayKey, day: DayKey): Activity {
  return rotate(ACTIVITIES, anchor, day);
}

export function storyFor(anchor: DayKey, day: DayKey): Story {
  return rotate(STORIES, anchor, day);
}

const activityDays = (done: Completion[]) =>
  new Set(done.filter((c) => c.kind === 'activity').map((c) => c.day));

/**
 * Days in a row with an activity, ending today. If today is not done yet,
 * the streak still counts up to yesterday, so it is not "lost" in the morning.
 */
export function streak(done: Completion[], today: DayKey): number {
  const days = activityDays(done);
  let day = days.has(today) ? today : addDays(today, -1);
  let n = 0;
  while (days.has(day)) {
    n += 1;
    day = addDays(day, -1);
  }
  return n;
}

export type DayState = 'done' | 'today' | 'todo' | 'missed';

/** Monday to Sunday of today's week, as dots. */
export function weekDots(done: Completion[], today: DayKey): DayState[] {
  const days = activityDays(done);
  return weekDays(today).map((d) => {
    if (days.has(d)) return 'done';
    if (d === today) return 'today';
    return d < today ? 'missed' : 'todo';
  });
}

/** The parent's week: minutes together and the days they showed up. */
export function parentWeek(done: Completion[], today: DayKey) {
  const week = new Set(weekDays(today));
  const inWeek = done.filter((c) => week.has(c.day) && c.day <= today);
  return {
    minutes: inWeek.reduce((sum, c) => sum + c.minutes, 0),
    days: new Set(inWeek.map((c) => c.day)).size,
  };
}

export type Badge = { id: string; label: string; emoji: string; earned: boolean };

export function badges(done: Completion[], classesAttended: number): Badge[] {
  const activities = done.filter((c) => c.kind === 'activity').length;
  const stories = done.filter((c) => c.kind === 'story').length;
  const best = bestStreak(done);
  return [
    { id: 'first-class', label: 'First class', emoji: '🎒', earned: classesAttended >= 1 },
    { id: 'first-play', label: 'First play', emoji: '🧩', earned: activities >= 1 },
    { id: 'streak-3', label: '3-day streak', emoji: '🔥', earned: best >= 3 },
    { id: 'first-story', label: 'First story', emoji: '🌙', earned: stories >= 1 },
    { id: 'streak-7', label: '7-day streak', emoji: '🏆', earned: best >= 7 },
    { id: 'plays-10', label: '10 plays', emoji: '🎯', earned: activities >= 10 },
    { id: 'classes-10', label: '10 classes', emoji: '🎓', earned: classesAttended >= 10 },
    { id: 'stories-7', label: '7 stories', emoji: '📚', earned: stories >= 7 },
  ];
}

/** The longest run of days in a row with an activity. */
export function bestStreak(done: Completion[]): number {
  const days = [...activityDays(done)].sort();
  let best = 0;
  let run = 0;
  let prev: DayKey | null = null;
  for (const d of days) {
    run = prev && daysBetween(prev, d) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  return best;
}
