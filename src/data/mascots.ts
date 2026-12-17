/**
 * The six Tickle Right friends. Each one looks after one kind of activity and
 * pops in to introduce it. The brain stays the app's own mascot.
 *
 * The animated pictures come from tickleright.com, made smaller. Replace them in
 * src/assets/mascots/ with the same file names.
 */
import crab from '../assets/mascots/crab.webp';
import ellie from '../assets/mascots/ellie.webp';
import macaw from '../assets/mascots/macaw.webp';
import monkey from '../assets/mascots/monkey.webp';
import panda from '../assets/mascots/panda.webp';
import seastar from '../assets/mascots/seastar.webp';
import type { Activity } from './activities';

export type MascotId = 'crab' | 'panda' | 'monkey' | 'seastar' | 'macaw' | 'ellie';

export type Mascot = { id: MascotId; name: string; image: string; looksAfter: string };

export const MASCOTS: Record<MascotId, Mascot> = {
  crab: { id: 'crab', name: 'Creative Crab', image: crab, looksAfter: 'making and imagining' },
  panda: { id: 'panda', name: 'Pattern Panda', image: panda, looksAfter: 'patterns, shapes and numbers' },
  monkey: { id: 'monkey', name: 'Musical Monkey', image: monkey, looksAfter: 'listening, sounds and moving' },
  seastar: { id: 'seastar', name: 'Scientific Sea Star', image: seastar, looksAfter: 'colours, senses and nature' },
  macaw: { id: 'macaw', name: 'Memory Macaw', image: macaw, looksAfter: 'remembering' },
  ellie: { id: 'ellie', name: 'Empathetic Ellie', image: ellie, looksAfter: 'feelings and kindness' },
};

/** Which friend looks after each skill. Every activity's skill must be here. */
export const SKILL_MASCOT: Record<string, MascotId> = {
  'Visual memory': 'macaw',
  Memory: 'macaw',
  Patterns: 'panda',
  Thinking: 'panda',
  Sorting: 'panda',
  Shapes: 'panda',
  Size: 'panda',
  Numbers: 'panda',
  Listening: 'monkey',
  Rhythm: 'monkey',
  Phonics: 'monkey',
  Movement: 'monkey',
  Coordination: 'monkey',
  'Calm & balance': 'monkey',
  Colours: 'seastar',
  Senses: 'seastar',
  Nature: 'seastar',
  Imagination: 'crab',
  'Fine motor': 'crab',
  Words: 'crab',
  'Everyday life': 'crab',
  Feelings: 'ellie',
  Kindness: 'ellie',
  Helping: 'ellie',
};

export function mascotFor(a: Activity): Mascot {
  return MASCOTS[SKILL_MASCOT[a.skill] ?? 'panda'];
}

/** The one line the friend says when the activity opens. */
export function introLine(a: Activity, child: string): string {
  const m = mascotFor(a);
  const hello = `Hi ${child}! I’m ${m.name}.`;
  // Some taglines are questions ("What is missing?"), the rest are things to do.
  if (a.tagline.endsWith('?')) return `${hello} Here’s my question: ${a.tagline}`;
  const todo = a.tagline.charAt(0).toLowerCase() + a.tagline.slice(1);
  return `${hello} Today let’s ${todo}!`;
}
