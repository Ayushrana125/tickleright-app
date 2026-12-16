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
  ages: '3–7 years',
  /** Pictures on the cards; each appears twice. */
  pictures: [
    { emoji: '🍎', name: 'apple' },
    { emoji: '🐘', name: 'elephant' },
    { emoji: '⭐', name: 'star' },
    { emoji: '🚗', name: 'car' },
    { emoji: '🌈', name: 'rainbow' },
    { emoji: '🐟', name: 'fish' },
  ],
  steps: [
    'Sit together and look at the cards for a moment.',
    'Let your child pick two cards. Say the pictures out loud together.',
    'If they match, cheer! If not, help them remember where each one was.',
  ],
  why: 'Finding where each picture hides builds visual memory and focus, the same skill your child practises with flashcards in class.',
};

/** The parent's own progress: time spent playing together this week. */
export const parentPlay = {
  minutesThisWeekBeforeToday: 9,
  /** Days of play together in a week that earn the parent badge. */
  badgeDays: 5,
  badgeName: 'Super Parent',
  /** One is shown at random, so the praise stays fresh. */
  cheers: [
    'Kids remember who played with them. Today, that was you.',
    'Thank you for showing up today. Playing together is the best part of practice.',
    'Small daily play adds up. You’re building {child}’s memory, one game at a time.',
    'Your attention is the best reward {child} gets. Lovely work today.',
  ],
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
