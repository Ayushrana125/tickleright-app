import { describe, expect, it } from 'vitest';

import { ACTIVITIES } from '../data/activities';
import { STORIES } from '../data/stories';
import { addDays, weekStart } from './dates';
import {
  activityFor,
  badges,
  bestStreak,
  parentWeek,
  storyFor,
  streak,
  weekDots,
  type Completion,
} from './progress';

const WED = '2026-12-16';
const play = (day: string, minutes = 3): Completion => ({ day, kind: 'activity', id: 'x', minutes });
const story = (day: string): Completion => ({ day, kind: 'story', id: 's', minutes: 4 });

describe('daily rotation', () => {
  it('starts with the first activity and story on the anchor day', () => {
    expect(activityFor(WED, WED).id).toBe(ACTIVITIES[0].id);
    expect(storyFor(WED, WED).id).toBe(STORIES[0].id);
  });

  it('gives a different activity each day and wraps around', () => {
    expect(activityFor(WED, addDays(WED, 1)).id).toBe(ACTIVITIES[1].id);
    expect(activityFor(WED, addDays(WED, ACTIVITIES.length)).id).toBe(ACTIVITIES[0].id);
    expect(activityFor(WED, addDays(WED, -1)).id).toBe(ACTIVITIES.at(-1)!.id);
  });
});

describe('streak', () => {
  it('counts days in a row up to today', () => {
    expect(streak([play('2026-12-14'), play('2026-12-15'), play(WED)], WED)).toBe(3);
  });

  it('keeps yesterday’s streak while today is not done yet', () => {
    expect(streak([play('2026-12-14'), play('2026-12-15')], WED)).toBe(2);
  });

  it('breaks on a missed day and ignores stories', () => {
    expect(streak([play('2026-12-13'), story('2026-12-14'), play('2026-12-15')], WED)).toBe(1);
  });

  it('finds the best streak ever', () => {
    const days = ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-05'];
    expect(bestStreak(days.map((d) => play(d)))).toBe(3);
  });
});

describe('week', () => {
  it('marks done, missed, today and still to come from Monday', () => {
    expect(weekStart(WED)).toBe('2026-12-14');
    expect(weekDots([play('2026-12-14')], WED)).toEqual([
      'done',
      'missed',
      'today',
      'todo',
      'todo',
      'todo',
      'todo',
    ]);
  });

  it('adds up the parent’s minutes and days in this week only', () => {
    const done = [play('2026-12-13', 9), play('2026-12-14', 3), story('2026-12-14'), play(WED, 5)];
    expect(parentWeek(done, WED)).toEqual({ minutes: 12, days: 2 });
  });
});

describe('badges', () => {
  it('earns badges from classes, plays, stories and streaks', () => {
    const done = [play('2026-12-14'), play('2026-12-15'), play(WED), story(WED)];
    const earned = badges(done, 2)
      .filter((b) => b.earned)
      .map((b) => b.id);
    expect(earned).toEqual(['first-class', 'first-play', 'streak-3', 'first-story']);
  });
});
