import { attendance } from '../data/sample';
import { bestStreak, type Completion } from './progress';

export const CLASSES_ATTENDED = attendance.filter((a) => a.status === 'present').length;

/** The unfinished goal that is closest to done, shown as "next milestone". */
export function nextMilestone(completions: Completion[]) {
  const plays = completions.filter((c) => c.kind === 'activity').length;
  const stories = completions.filter((c) => c.kind === 'story').length;
  const goals = [
    { label: '7-day streak', done: bestStreak(completions), target: 7 },
    { label: '10 plays', done: plays, target: 10 },
    { label: '7 bedtime stories', done: stories, target: 7 },
    { label: '10 classes', done: CLASSES_ATTENDED, target: 10 },
    { label: '25 plays', done: plays, target: 25 },
    { label: '50 plays', done: plays, target: 50 },
  ].filter((g) => g.done < g.target);
  return goals.sort((a, b) => b.done / b.target - a.done / a.target)[0] ?? { label: 'Every goal reached!', done: 1, target: 1 };
}
