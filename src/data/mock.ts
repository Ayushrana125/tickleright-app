/** Sample data for the prototype. Swap for real API calls later. */

export type MemberStage = 'enrolled' | 'on_break' | 'graduated' | 'discontinued';

export const member = {
  firstName: 'Vicky',
  fullName: 'Vicky More',
  memberCode: '18539',
  stage: 'enrolled' as MemberStage,
  batch: 'Offline Testing Sat 04:00 Pm (Aamin) (Testing Venue)',
  classesAttended: 2,
};

export type DayState = 'done' | 'today' | 'todo';

export const todayActivity = {
  title: 'Memory Match',
  minutes: 3,
  skill: 'Visual memory',
  /** Monday to Sunday of this week. */
  week: ['done', 'done', 'done', 'today', 'todo', 'todo', 'todo'] as DayState[],
  streak: 3,
};

export const milestone = {
  next: '10 classes',
  done: 2,
  target: 10,
  badges: [
    { id: 'first-class', label: 'First class', emoji: '🎒' },
    { id: 'first-game', label: 'First game', emoji: '🧩' },
    { id: 'three-days', label: '3-day streak', emoji: '🔥' },
  ],
};

export const communityPrompt = {
  group: 'Testing Venue · Saturday batch',
  from: 'Aamin, Trainer',
  question: 'What made your child laugh this week? Share one small moment.',
  answers: 12,
  initials: ['P', 'S', 'R'],
};
