/** Sample data for the prototype. Every list here would come from the backend. */
import { addDays, type DayKey } from '../lib/dates';

export type MemberStage = 'enrolled' | 'on_break' | 'graduated' | 'alumni';

export const STAGES: Record<
  MemberStage,
  { label: string; note: string; emoji: string }
> = {
  enrolled: { label: 'Member', note: 'Classes every Saturday', emoji: '🎒' },
  on_break: { label: 'On a break', note: 'Come back whenever you’re ready. Play and stories are still here.', emoji: '🌴' },
  graduated: { label: 'Graduate', note: 'You completed the programme. You’re part of our alumni family.', emoji: '🎓' },
  // Left before finishing. Shown warmly, never as "dropout".
  alumni: { label: 'Tickle Right Friend', note: 'You’re always part of Tickle Right. Play and stories are still here, and so are we.', emoji: '💛' },
};

export const member = {
  firstName: 'Vicky',
  fullName: 'Vicky More',
  memberCode: '18539',
  referralCode: 'VIC281',
  points: 0,
  activeSince: '2026-09-18',
  dateOfBirth: '2023-04-12',
  gender: 'Male',
  level: '—',
  trainer: 'Aamin',
  batch: 'Offline Testing Sat 04:00 Pm (Aamin) (Testing Venue)',
  centre: 'Testing Venue',
  /** Sample contact details only. */
  phone: '+91 98XXXXX210',
  email: 'parent@example.com',
  address: 'Mumbai - 410218',
  packageValidTill: '2027-01-23',
};

export type AttendanceRecord = {
  day: DayKey;
  batch: string;
  status: 'present' | 'absent';
  coverUp?: boolean;
};

export const attendance: AttendanceRecord[] = [
  { day: '2026-12-12', batch: 'Offline Testing Sat 04:00 Pm (Aamin) (Testing Venue)', status: 'present' },
  { day: '2026-12-05', batch: 'Offline Testing Sat 04:00 Pm (Aamin) (Testing Venue)', status: 'present' },
  { day: '2026-11-25', batch: 'Offline Testing Wed 07:30 Pm (Teacher) (Testing Venue)', status: 'present', coverUp: true },
  { day: '2026-11-21', batch: 'Offline Testing Sat 04:00 Pm (Aamin) (Testing Venue)', status: 'absent' },
  { day: '2026-10-20', batch: 'Offline Testing Tue, Thur, Fri 12:39 Pm (Aamin) (Testing Venue)', status: 'present' },
  { day: '2026-09-18', batch: 'Offline Testing Fri 05:00 Pm (Aamin) (Testing)', status: 'absent', coverUp: true },
];

export type Invoice = {
  id: string;
  number: string;
  amount: number;
  day: DayKey;
  mode: string;
  sessionsUsed: number;
  sessionsTotal: number;
  status: 'paid' | 'due';
};

export const invoices: Invoice[] = [
  { id: '111727', number: '111727', amount: 5, day: '2026-10-20', mode: 'Cash', sessionsUsed: 0, sessionsTotal: 12, status: 'paid' },
  { id: '111198', number: '111198', amount: 0, day: '2026-09-18', mode: 'Cash', sessionsUsed: 3, sessionsTotal: 12, status: 'paid' },
];

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export type Slot = {
  id: string;
  day: DayKey;
  batch: string;
  time: string;
  trainer: string;
  seatsLeft: number;
};

const BATCHES = [
  { batch: 'Offline Testing Tue, Thur, Fri 12:39 Pm (Aamin)', time: '12:39 PM', trainer: 'Aamin', days: [2, 4, 5] },
  { batch: 'Offline Testing Wed 07:30 Pm (Teacher)', time: '7:30 PM', trainer: 'Teacher', days: [3] },
  { batch: 'Offline Testing Fri 05:00 Pm (Aamin)', time: '5:00 PM', trainer: 'Aamin', days: [5] },
  { batch: 'Offline Testing Sun 11:00 Am (Aamin)', time: '11:00 AM', trainer: 'Aamin', days: [0] },
];

/** Cover-up slots in the next four weeks (not on the child's own class day). */
export function coverUpSlots(today: DayKey): Slot[] {
  const slots: Slot[] = [];
  for (let i = 1; i <= 28; i += 1) {
    const day = addDays(today, i);
    const weekday = new Date(`${day}T00:00:00`).getDay();
    BATCHES.filter((b) => b.days.includes(weekday)).forEach((b, n) => {
      slots.push({
        id: `${day}-${n}`,
        day,
        batch: b.batch,
        time: b.time,
        trainer: b.trainer,
        seatsLeft: ((i * 7 + n * 3) % 4) + 1,
      });
    });
  }
  return slots;
}

export type Booking = {
  id: string;
  day: DayKey;
  batch: string;
  time: string;
  status: 'upcoming' | 'cancelled' | 'attended' | 'no_show';
};

export const seedBookings: Booking[] = [
  { id: 'b-1', day: '2026-11-22', batch: 'Offline Testing Wed 07:30 Pm (Teacher) (Testing Venue)', time: '7:30 PM', status: 'cancelled' },
  { id: 'b-2', day: '2026-09-18', batch: 'Offline Testing Fri 05:00 Pm (Aamin) (Testing)', time: '5:00 PM', status: 'no_show' },
];

export const SESSIONS_LEFT = 12;

/* ───────────── Community ───────────── */

export type Post = {
  id: string;
  author: string;
  initials: string;
  text: string;
  when: string;
  hearts: number;
  mine?: boolean;
};

export const weeklyPrompt = {
  from: 'Aamin, Trainer',
  question: 'What made your child laugh this week? Share one small moment.',
};

export const seedPosts: Post[] = [
  { id: 'p-1', author: 'Priya, Aarav’s mum', initials: 'P', text: 'Aarav laughed for 5 minutes when our dog sneezed during flashcards 😂', when: '2h', hearts: 8 },
  { id: 'p-2', author: 'Sameer, Anaya’s dad', initials: 'S', text: 'Anaya “read” me a bedtime story tonight. She remembered every page of Pip the Elephant!', when: '5h', hearts: 12 },
  { id: 'p-3', author: 'Rhea, Kabir’s mum', initials: 'R', text: 'Kabir walked sideways like a crab all the way to school. Thank you, Animal Moves 🦀', when: '1d', hearts: 15 },
];

export type Question = {
  id: string;
  author: string;
  text: string;
  replies: { author: string; text: string; trainer?: boolean }[];
  mine?: boolean;
};

export const seedQuestions: Question[] = [
  {
    id: 'q-1',
    author: 'Neha, Ira’s mum',
    text: 'How do you keep screen time low but still do the app activities?',
    replies: [
      { author: 'Aamin, Trainer', text: 'Most days are off-screen tasks (hunts, moves, trays). The phone only guides. 5 minutes is plenty!', trainer: true },
      { author: 'Sameer, Anaya’s dad', text: 'We do it right after dinner, then phone goes away for the story.' },
    ],
  },
  {
    id: 'q-2',
    author: 'Karan, Myra’s dad',
    text: 'My daughter gets upset when she can’t find a pair. Any tips?',
    replies: [{ author: 'Priya, Aarav’s mum', text: 'We take turns, and I “forget” on purpose sometimes. She loves catching me!' }],
  },
];

export type CommunityEvent = {
  id: string;
  title: string;
  emoji: string;
  when: string;
  where: string;
  about: string;
  alumni?: boolean;
};

export const events: CommunityEvent[] = [
  { id: 'e-1', title: 'Family Fun Day', emoji: '🎪', when: 'Sun, 10 Jan · 10:00 AM', where: 'Testing Venue', about: 'Games, face painting and a mini show by the kids. Bring the whole family!' },
  { id: 'e-2', title: 'Parent Hour: Building focus at home', emoji: '🧘', when: 'Wed, 13 Jan · 7:30 PM', where: 'Online', about: 'A 30-minute talk with trainers, with time for your questions.' },
  { id: 'e-3', title: 'Alumni Weekend Workshop', emoji: '🎨', when: 'Sat, 16 Jan · 11:00 AM', where: 'Testing Venue', about: 'Advanced memory games and art for graduates and alumni. Old friends welcome!', alumni: true },
];

/* ───────────── Learning extras ───────────── */

export const funFacts = [
  { id: 'f-1', emoji: '🐙', fact: 'An octopus has three hearts and blue blood!', ask: 'Ask: How many hearts do we have?' },
  { id: 'f-2', emoji: '🐘', fact: 'Elephants can’t jump, but they can swim very well.', ask: 'Ask: Which animals can jump?' },
  { id: 'f-3', emoji: '🍯', fact: 'Honey never goes bad. Honey from long, long ago is still good!', ask: 'Ask: What is your favourite sweet food?' },
  { id: 'f-4', emoji: '🦒', fact: 'A giraffe’s tongue is as long as your arm, and it’s dark purple.', ask: 'Ask: Can you touch your nose with your tongue?' },
  { id: 'f-5', emoji: '🌙', fact: 'The moon has no light of its own. It shines because the sun lights it up.', ask: 'Ask: What else shines at night?' },
  { id: 'f-6', emoji: '🐌', fact: 'Snails can sleep for up to three years!', ask: 'Ask: How long do you sleep at night?' },
  { id: 'f-7', emoji: '🦋', fact: 'Butterflies taste with their feet.', ask: 'Ask: What would you taste with your feet?' },
  { id: 'f-8', emoji: '🐧', fact: 'Penguins give pebbles to the penguin they love.', ask: 'Ask: What would you give a friend?' },
];

export const brainTeasers = [
  { id: 't-1', q: 'What has hands but can’t clap?', a: 'A clock ⏰' },
  { id: 't-2', q: 'What gets wetter the more it dries?', a: 'A towel 🧺' },
  { id: 't-3', q: 'I’m tall when I’m young and short when I’m old. What am I?', a: 'A candle 🕯️' },
  { id: 't-4', q: 'What has a face and two hands, but no arms or legs?', a: 'A clock again! ⏰' },
  { id: 't-5', q: 'What goes up but never comes down?', a: 'Your age 🎂' },
  { id: 't-6', q: 'What has to be broken before you can use it?', a: 'An egg 🥚' },
  { id: 't-7', q: 'What has many keys but can’t open a door?', a: 'A piano 🎹' },
  { id: 't-8', q: 'What is full of holes but still holds water?', a: 'A sponge 🧽' },
];

export type ChatMessage = { id: string; from: 'parent' | 'trainer'; text: string; when: string };

export const seedTrainerChat: ChatMessage[] = [
  { id: 'm-1', from: 'parent', text: 'Vicky keeps mixing up the yellow and orange flashcards. Is that normal?', when: 'Mon' },
  { id: 'm-2', from: 'trainer', text: 'Very normal at this age! Try the Green Hunt activity with other colours too. Naming colours around the house helps a lot. 😊', when: 'Mon' },
];
