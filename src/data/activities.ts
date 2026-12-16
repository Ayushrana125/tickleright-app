/**
 * The daily activities. One a day, in this order, then round again.
 * Some are played on the phone; others happen around the house or outside,
 * and the app only guides, counts and cheers.
 */

export type Picture = { emoji: string; name: string };

type Base = {
  id: string;
  title: string;
  /** One line under the title. */
  tagline: string;
  emoji: string;
  minutes: number;
  skill: string;
  ages: string;
  where: 'phone' | 'home' | 'outside';
  steps: string[];
  why: string;
};

export type MemoryActivity = Base & { kind: 'memory'; pictures: Picture[] };

export type PickRound = {
  /** What the parent reads out, or the question on screen. */
  prompt: string;
  /** Shown above the choices, e.g. a pattern or things to count. */
  show?: string;
  /** Spoken aloud with the phone's voice (Listen & Find). */
  say?: string;
  options: Picture[];
  answer: string;
};
export type PickActivity = Base & { kind: 'pick'; rounds: PickRound[] };

export type CounterActivity = Base & {
  kind: 'counter';
  target: number;
  /** "green things" in "Found 3 of 5 green things". */
  thing: string;
  colour?: string;
  ideas: string[];
};

export type ChecklistActivity = Base & {
  kind: 'checklist';
  items: { emoji: string; label: string; hint?: string }[];
};

export type Activity = MemoryActivity | PickActivity | CounterActivity | ChecklistActivity;

const AGES = '3–7 years';

const FIRST_TEN: Activity[] = [
  {
    id: 'memory-match',
    kind: 'memory',
    title: 'Memory Match',
    tagline: 'Find the matching pairs',
    emoji: '🧩',
    minutes: 3,
    skill: 'Visual memory',
    ages: AGES,
    where: 'phone',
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
  },
  {
    id: 'colour-hunt-green',
    kind: 'counter',
    title: 'Green Hunt',
    tagline: 'Find 5 things that are green',
    emoji: '🟢',
    minutes: 5,
    skill: 'Colours',
    ages: AGES,
    where: 'home',
    target: 5,
    thing: 'green things',
    colour: '#22a06b',
    ideas: ['a leaf', 'a toy', 'a cucumber', 'a crayon', 'a towel', 'a bottle cap'],
    steps: [
      'Say “Let’s find green things!” and look around the room together.',
      'Each time your child finds one, tap + and say its name together.',
      'Ask “Is it light green or dark green?” for a bonus.',
    ],
    why: 'Hunting for one colour trains attention and sorting, and naming each thing grows vocabulary.',
  },
  {
    id: 'odd-one-out',
    kind: 'pick',
    title: 'Odd One Out',
    tagline: 'Which one does not belong?',
    emoji: '🔍',
    minutes: 3,
    skill: 'Thinking',
    ages: AGES,
    where: 'phone',
    rounds: [
      {
        prompt: 'Which one is not a fruit?',
        options: [
          { emoji: '🍌', name: 'banana' },
          { emoji: '🍇', name: 'grapes' },
          { emoji: '🚲', name: 'bicycle' },
          { emoji: '🍓', name: 'strawberry' },
        ],
        answer: 'bicycle',
      },
      {
        prompt: 'Which one cannot fly?',
        options: [
          { emoji: '🐦', name: 'bird' },
          { emoji: '🐢', name: 'turtle' },
          { emoji: '🦋', name: 'butterfly' },
          { emoji: '✈️', name: 'plane' },
        ],
        answer: 'turtle',
      },
      {
        prompt: 'Which one is not round?',
        options: [
          { emoji: '⚽', name: 'ball' },
          { emoji: '🍊', name: 'orange' },
          { emoji: '🔺', name: 'triangle' },
          { emoji: '🌕', name: 'moon' },
        ],
        answer: 'triangle',
      },
      {
        prompt: 'Which one does not live in water?',
        options: [
          { emoji: '🐠', name: 'fish' },
          { emoji: '🐙', name: 'octopus' },
          { emoji: '🦒', name: 'giraffe' },
          { emoji: '🐳', name: 'whale' },
        ],
        answer: 'giraffe',
      },
    ],
    steps: [
      'Read the question out loud.',
      'Let your child point first, then tap.',
      'Ask “Why?” Their reason matters more than the answer.',
    ],
    why: 'Spotting what does not belong builds early logic: comparing, grouping and explaining.',
  },
  {
    id: 'touch-feel',
    kind: 'checklist',
    title: 'Touch & Feel',
    tagline: 'Find something for each feeling',
    emoji: '🖐️',
    minutes: 5,
    skill: 'Senses',
    ages: AGES,
    where: 'home',
    items: [
      { emoji: '🧸', label: 'Something soft', hint: 'a toy, a pillow' },
      { emoji: '🪨', label: 'Something rough', hint: 'a brush, a mat' },
      { emoji: '🧊', label: 'Something cold', hint: 'a spoon, a glass' },
      { emoji: '🪞', label: 'Something smooth', hint: 'a plate, a mirror' },
    ],
    steps: [
      'Read one feeling at a time.',
      'Let your child find and touch it, eyes closed if they like.',
      'Tick it off together and use the word: “soft”, “rough”.',
    ],
    why: 'Touch words connect senses to language. Feeling with eyes closed sharpens attention.',
  },
  {
    id: 'count-tap',
    kind: 'pick',
    title: 'Count & Tap',
    tagline: 'Count, then tap the number',
    emoji: '🔢',
    minutes: 3,
    skill: 'Numbers',
    ages: AGES,
    where: 'phone',
    rounds: [
      {
        prompt: 'How many ducks?',
        show: '🦆 🦆 🦆',
        options: ['2', '3', '4'].map((n) => ({ emoji: n, name: n })),
        answer: '3',
      },
      {
        prompt: 'How many stars?',
        show: '⭐ ⭐ ⭐ ⭐ ⭐',
        options: ['4', '5', '6'].map((n) => ({ emoji: n, name: n })),
        answer: '5',
      },
      {
        prompt: 'How many apples?',
        show: '🍎 🍎',
        options: ['1', '2', '3'].map((n) => ({ emoji: n, name: n })),
        answer: '2',
      },
      {
        prompt: 'How many balloons?',
        show: '🎈 🎈 🎈 🎈',
        options: ['3', '4', '5'].map((n) => ({ emoji: n, name: n })),
        answer: '4',
      },
    ],
    steps: [
      'Count out loud together, pointing at each one.',
      'Let your child tap the number.',
      'Try clapping the number too!',
    ],
    why: 'Pointing while counting links each number to one thing, the base of all maths.',
  },
  {
    id: 'animal-moves',
    kind: 'checklist',
    title: 'Animal Moves',
    tagline: 'Move like the animals',
    emoji: '🐸',
    minutes: 5,
    skill: 'Movement',
    ages: AGES,
    where: 'home',
    items: [
      { emoji: '🐸', label: 'Jump like a frog' },
      { emoji: '🐘', label: 'Stomp like an elephant' },
      { emoji: '🦀', label: 'Walk sideways like a crab' },
      { emoji: '🐍', label: 'Wiggle like a snake' },
      { emoji: '🦅', label: 'Fly like an eagle' },
    ],
    steps: [
      'Clear a little space.',
      'Do each move together. Make the sounds too!',
      'Tick each one off after you both do it.',
    ],
    why: 'Big movements build balance and body awareness, and copying moves trains imitation and memory.',
  },
  {
    id: 'listen-find',
    kind: 'pick',
    title: 'Listen & Find',
    tagline: 'Hear the word, find the picture',
    emoji: '👂',
    minutes: 3,
    skill: 'Listening',
    ages: AGES,
    where: 'phone',
    rounds: [
      {
        prompt: 'Tap the speaker, then find it',
        say: 'Where is the cow?',
        options: [
          { emoji: '🐄', name: 'cow' },
          { emoji: '🐶', name: 'dog' },
          { emoji: '🐱', name: 'cat' },
        ],
        answer: 'cow',
      },
      {
        prompt: 'Tap the speaker, then find it',
        say: 'Where is the train?',
        options: [
          { emoji: '🚌', name: 'bus' },
          { emoji: '🚂', name: 'train' },
          { emoji: '🚀', name: 'rocket' },
        ],
        answer: 'train',
      },
      {
        prompt: 'Tap the speaker, then find it',
        say: 'Where is the banana?',
        options: [
          { emoji: '🍌', name: 'banana' },
          { emoji: '🥕', name: 'carrot' },
          { emoji: '🍉', name: 'watermelon' },
        ],
        answer: 'banana',
      },
    ],
    steps: [
      'Tap the speaker so the phone says the word.',
      'Your child listens and taps the picture.',
      'No phone sound? Say the words yourself.',
    ],
    why: 'Listening first, then acting, builds auditory memory and attention.',
  },
  {
    id: 'memory-tray',
    kind: 'checklist',
    title: 'Memory Tray',
    tagline: 'What is missing?',
    emoji: '🧺',
    minutes: 5,
    skill: 'Memory',
    ages: AGES,
    where: 'home',
    items: [
      { emoji: '🧺', label: 'Put 5 small things on a tray', hint: 'a spoon, a toy, a crayon…' },
      { emoji: '👀', label: 'Look at them together for 10 seconds' },
      { emoji: '🙈', label: 'Your child closes their eyes; hide one thing' },
      { emoji: '🤔', label: 'They guess what is missing' },
      { emoji: '🔁', label: 'Swap roles: you guess this time!' },
    ],
    steps: [
      'Follow the steps one by one.',
      'Give little hints if it is tricky.',
      'Swapping roles is the best part. Let them win.',
    ],
    why: 'Remembering a set of objects is the same photographic-memory skill trained in class.',
  },
  {
    id: 'pattern-next',
    kind: 'pick',
    title: 'What Comes Next?',
    tagline: 'Finish the pattern',
    emoji: '🔴',
    minutes: 3,
    skill: 'Patterns',
    ages: AGES,
    where: 'phone',
    rounds: [
      {
        prompt: 'What comes next?',
        show: '🔴 🔵 🔴 🔵 ❔',
        options: [
          { emoji: '🔴', name: 'red' },
          { emoji: '🟢', name: 'green' },
          { emoji: '🟡', name: 'yellow' },
        ],
        answer: 'red',
      },
      {
        prompt: 'What comes next?',
        show: '🐶 🐱 🐶 🐱 ❔',
        options: [
          { emoji: '🐭', name: 'mouse' },
          { emoji: '🐶', name: 'dog' },
          { emoji: '🐱', name: 'cat' },
        ],
        answer: 'dog',
      },
      {
        prompt: 'What comes next?',
        show: '⭐ ⭐ 🌙 ⭐ ⭐ ❔',
        options: [
          { emoji: '🌙', name: 'moon' },
          { emoji: '⭐', name: 'star' },
          { emoji: '☀️', name: 'sun' },
        ],
        answer: 'moon',
      },
    ],
    steps: [
      'Read the pattern out loud like a song: “red, blue, red, blue…”',
      'Your child taps what comes next.',
      'Make your own pattern with toys after!',
    ],
    why: 'Patterns are the start of maths and music: noticing what repeats and predicting what follows.',
  },
  {
    id: 'shape-walk',
    kind: 'checklist',
    title: 'Shape Walk',
    tagline: 'Spot shapes on a walk',
    emoji: '🔷',
    minutes: 10,
    skill: 'Shapes',
    ages: AGES,
    where: 'outside',
    items: [
      { emoji: '⚪', label: 'A circle', hint: 'a wheel, a clock' },
      { emoji: '🟦', label: 'A square', hint: 'a window, a tile' },
      { emoji: '🔺', label: 'A triangle', hint: 'a roof, a sign' },
      { emoji: '▭', label: 'A rectangle', hint: 'a door, a bus' },
    ],
    steps: [
      'Go for a short walk, or look out of the window.',
      'Find each shape together and point at it.',
      'Tick it off and say where you saw it.',
    ],
    why: 'Finding shapes in the real world connects class learning to everyday life.',
  },
];

const NUMS = (...n: string[]) => n.map((x) => ({ emoji: x, name: x }));

const MORE: Activity[] = [
  {
    id: 'memory-animals',
    kind: 'memory',
    title: 'Animal Pairs',
    tagline: 'Match the animal friends',
    emoji: '🐼',
    minutes: 3,
    skill: 'Visual memory',
    ages: AGES,
    where: 'phone',
    pictures: [
      { emoji: '🐼', name: 'panda' },
      { emoji: '🦁', name: 'lion' },
      { emoji: '🐵', name: 'monkey' },
      { emoji: '🐰', name: 'rabbit' },
      { emoji: '🦊', name: 'fox' },
      { emoji: '🐨', name: 'koala' },
    ],
    steps: [
      'Make each animal’s sound when its card turns over.',
      'Let your child pick two cards at a time.',
      'Cheer every pair, and help with gentle hints.',
    ],
    why: 'Adding a sound to each picture links hearing and seeing, which makes memories stronger.',
  },
  {
    id: 'colour-hunt-red',
    kind: 'counter',
    title: 'Red Hunt',
    tagline: 'Find 5 things that are red',
    emoji: '🔴',
    minutes: 5,
    skill: 'Colours',
    ages: AGES,
    where: 'home',
    target: 5,
    thing: 'red things',
    colour: '#d93556',
    ideas: ['a tomato', 'a sock', 'a book', 'a block', 'a chilli', 'a ball'],
    steps: [
      'Say “Let’s find red things!”',
      'Tap + for each one your child finds, and name it together.',
      'Line them all up at the end and count them again.',
    ],
    why: 'Looking for one colour trains focus and sorting, and lining things up adds counting.',
  },
  {
    id: 'opposites',
    kind: 'pick',
    title: 'Big or Small?',
    tagline: 'Learn opposites',
    emoji: '⚖️',
    minutes: 3,
    skill: 'Words',
    ages: AGES,
    where: 'phone',
    rounds: [
      {
        prompt: 'Which one is big?',
        options: [
          { emoji: '🐭', name: 'mouse' },
          { emoji: '🐘', name: 'elephant' },
        ],
        answer: 'elephant',
      },
      {
        prompt: 'Which one is hot?',
        options: [
          { emoji: '🔥', name: 'fire' },
          { emoji: '🧊', name: 'ice' },
        ],
        answer: 'fire',
      },
      {
        prompt: 'Which one is slow?',
        options: [
          { emoji: '🐆', name: 'cheetah' },
          { emoji: '🐢', name: 'turtle' },
        ],
        answer: 'turtle',
      },
      {
        prompt: 'Which one is up high?',
        options: [
          { emoji: '☁️', name: 'cloud' },
          { emoji: '🪨', name: 'rock' },
        ],
        answer: 'cloud',
      },
    ],
    steps: [
      'Read the question and use your hands: big arms, small fingers.',
      'Let your child tap the answer.',
      'Ask for the opposite: “And which one is small?”',
    ],
    why: 'Opposites teach comparison words, which children need to describe the world.',
  },
  {
    id: 'kitchen-count',
    kind: 'counter',
    title: 'Kitchen Counting',
    tagline: 'Count 10 spoons together',
    emoji: '🥄',
    minutes: 5,
    skill: 'Numbers',
    ages: AGES,
    where: 'home',
    target: 10,
    thing: 'spoons',
    ideas: ['use steel spoons', 'try 10 grapes instead', 'or 10 pegs'],
    steps: [
      'Put a pile of spoons on the table.',
      'Your child moves them one by one into a bowl. Tap + each time.',
      'Count out loud together: one, two, three…',
    ],
    why: 'Moving one thing for each number (one-to-one counting) makes numbers real.',
  },
  {
    id: 'shadow-match',
    kind: 'pick',
    title: 'Whose Is It?',
    tagline: 'Match the pair that goes together',
    emoji: '🧦',
    minutes: 3,
    skill: 'Thinking',
    ages: AGES,
    where: 'phone',
    rounds: [
      {
        prompt: 'What goes with the toothbrush?',
        show: '🪥',
        options: [
          { emoji: '🧴', name: 'toothpaste' },
          { emoji: '🍕', name: 'pizza' },
          { emoji: '⚽', name: 'ball' },
        ],
        answer: 'toothpaste',
      },
      {
        prompt: 'What goes with the dog?',
        show: '🐶',
        options: [
          { emoji: '🦴', name: 'bone' },
          { emoji: '🎸', name: 'guitar' },
          { emoji: '👑', name: 'crown' },
        ],
        answer: 'bone',
      },
      {
        prompt: 'What goes with the rain?',
        show: '🌧️',
        options: [
          { emoji: '☂️', name: 'umbrella' },
          { emoji: '🕶️', name: 'sunglasses' },
          { emoji: '🏖️', name: 'beach' },
        ],
        answer: 'umbrella',
      },
      {
        prompt: 'What goes with the sock?',
        show: '🧦',
        options: [
          { emoji: '👟', name: 'shoe' },
          { emoji: '🎩', name: 'hat' },
          { emoji: '🍦', name: 'ice cream' },
        ],
        answer: 'shoe',
      },
    ],
    steps: [
      'Look at the picture at the top together.',
      'Ask “What goes with it?” and let your child choose.',
      'Ask why: “Because we use them together!”',
    ],
    why: 'Finding things that belong together builds reasoning and everyday vocabulary.',
  },
  {
    id: 'sock-sort',
    kind: 'checklist',
    title: 'Sock Sort',
    tagline: 'Help sort the laundry',
    emoji: '🧺',
    minutes: 10,
    skill: 'Sorting',
    ages: AGES,
    where: 'home',
    items: [
      { emoji: '🧦', label: 'Find all the socks in the basket' },
      { emoji: '🎨', label: 'Make pairs by colour' },
      { emoji: '📏', label: 'Put big socks and small socks in two piles' },
      { emoji: '🔢', label: 'Count the pairs together' },
    ],
    steps: [
      'Tip the clean laundry on the bed.',
      'Follow the steps one at a time.',
      'Say thank you: helping at home is a big deal!',
    ],
    why: 'Sorting by colour and size is early maths, and helping at home builds confidence.',
  },
  {
    id: 'listen-sounds',
    kind: 'pick',
    title: 'Who Says That?',
    tagline: 'Listen and find the animal',
    emoji: '🐮',
    minutes: 3,
    skill: 'Listening',
    ages: AGES,
    where: 'phone',
    rounds: [
      {
        prompt: 'Tap the speaker, then find it',
        say: 'Who says moo?',
        options: [
          { emoji: '🐄', name: 'cow' },
          { emoji: '🐑', name: 'sheep' },
          { emoji: '🐓', name: 'rooster' },
        ],
        answer: 'cow',
      },
      {
        prompt: 'Tap the speaker, then find it',
        say: 'Who says quack quack?',
        options: [
          { emoji: '🐸', name: 'frog' },
          { emoji: '🦆', name: 'duck' },
          { emoji: '🐶', name: 'dog' },
        ],
        answer: 'duck',
      },
      {
        prompt: 'Tap the speaker, then find it',
        say: 'Who says roar?',
        options: [
          { emoji: '🐱', name: 'cat' },
          { emoji: '🐭', name: 'mouse' },
          { emoji: '🦁', name: 'lion' },
        ],
        answer: 'lion',
      },
    ],
    steps: [
      'Tap the speaker to hear the question.',
      'Make the animal sound together before tapping.',
      'No phone sound? Read the question yourself.',
    ],
    why: 'Matching sounds to animals trains careful listening and early speech.',
  },
  {
    id: 'sound-walk',
    kind: 'checklist',
    title: 'Sound Walk',
    tagline: 'Close your eyes and listen',
    emoji: '👂',
    minutes: 5,
    skill: 'Senses',
    ages: AGES,
    where: 'outside',
    items: [
      { emoji: '🐦', label: 'Hear a bird' },
      { emoji: '🚗', label: 'Hear a vehicle' },
      { emoji: '🗣️', label: 'Hear someone talking' },
      { emoji: '🍃', label: 'Hear the wind or leaves' },
      { emoji: '🔔', label: 'Hear a bell or a horn' },
    ],
    steps: [
      'Stand on the balcony or go outside together.',
      'Close your eyes for 30 seconds and just listen.',
      'Tick each sound you both heard.',
    ],
    why: 'Quiet listening calms the body and sharpens attention, a lovely focus exercise.',
  },
  {
    id: 'count-fingers',
    kind: 'pick',
    title: 'Finger Count',
    tagline: 'How many fingers?',
    emoji: '✋',
    minutes: 3,
    skill: 'Numbers',
    ages: AGES,
    where: 'phone',
    rounds: [
      { prompt: 'How many fingers?', show: '✌️', options: NUMS('1', '2', '3'), answer: '2' },
      { prompt: 'How many fingers?', show: '🖐️', options: NUMS('4', '5', '6'), answer: '5' },
      { prompt: 'How many fingers?', show: '☝️', options: NUMS('1', '2', '4'), answer: '1' },
      { prompt: 'How many hands?', show: '🙌', options: NUMS('1', '2', '3'), answer: '2' },
    ],
    steps: [
      'Show the same fingers with your own hand.',
      'Count them together, touching each finger.',
      'Let your child tap the number.',
    ],
    why: 'Fingers are a child’s first calculator. Counting them builds number sense.',
  },
  {
    id: 'tower-build',
    kind: 'counter',
    title: 'Tall Tower',
    tagline: 'Build a tower of 8 blocks',
    emoji: '🧱',
    minutes: 5,
    skill: 'Fine motor',
    ages: AGES,
    where: 'home',
    target: 8,
    thing: 'blocks',
    ideas: ['blocks', 'books', 'cups', 'boxes'],
    steps: [
      'Find blocks, or use cups or small books.',
      'Your child adds one at a time. Tap + for each.',
      'If it falls, laugh and try again. Falling is part of the fun!',
    ],
    why: 'Stacking trains steady hands, patience and trying again after a fall.',
  },
  {
    id: 'pattern-shapes',
    kind: 'pick',
    title: 'Shape Patterns',
    tagline: 'What shape comes next?',
    emoji: '🔺',
    minutes: 3,
    skill: 'Patterns',
    ages: AGES,
    where: 'phone',
    rounds: [
      {
        prompt: 'What comes next?',
        show: '🔺 ⚪ 🔺 ⚪ ❔',
        options: [
          { emoji: '🔺', name: 'triangle' },
          { emoji: '🟦', name: 'square' },
          { emoji: '⭐', name: 'star' },
        ],
        answer: 'triangle',
      },
      {
        prompt: 'What comes next?',
        show: '🟦 🟦 ⭐ 🟦 🟦 ❔',
        options: [
          { emoji: '🟦', name: 'square' },
          { emoji: '⭐', name: 'star' },
          { emoji: '⚪', name: 'circle' },
        ],
        answer: 'star',
      },
      {
        prompt: 'What comes next?',
        show: '🍎 🍌 🍇 🍎 🍌 ❔',
        options: [
          { emoji: '🍇', name: 'grapes' },
          { emoji: '🍎', name: 'apple' },
          { emoji: '🍌', name: 'banana' },
        ],
        answer: 'grapes',
      },
    ],
    steps: [
      'Say the pattern like a chant.',
      'Clap on each shape to feel the rhythm.',
      'Let your child tap what comes next.',
    ],
    why: 'Longer patterns stretch memory and the ability to predict.',
  },
  {
    id: 'yoga-animals',
    kind: 'checklist',
    title: 'Animal Yoga',
    tagline: 'Stretch like the animals',
    emoji: '🧘',
    minutes: 5,
    skill: 'Calm & balance',
    ages: AGES,
    where: 'home',
    items: [
      { emoji: '🐱', label: 'Cat stretch: round your back', hint: 'hold for 3 breaths' },
      { emoji: '🐶', label: 'Dog pose: bottom up high' },
      { emoji: '🦩', label: 'Flamingo: stand on one leg' },
      { emoji: '🐢', label: 'Turtle: curl up small' },
    ],
    steps: [
      'Put a mat or towel down.',
      'Do each pose together and hold it for 3 slow breaths.',
      'Tick it off, then end lying still for 10 seconds.',
    ],
    why: 'Slow poses and breathing help children calm down and build balance.',
  },
  {
    id: 'memory-vehicles',
    kind: 'memory',
    title: 'Vroom Pairs',
    tagline: 'Match the vehicles',
    emoji: '🚒',
    minutes: 3,
    skill: 'Visual memory',
    ages: AGES,
    where: 'phone',
    pictures: [
      { emoji: '🚒', name: 'fire engine' },
      { emoji: '🚌', name: 'bus' },
      { emoji: '🚲', name: 'bicycle' },
      { emoji: '🚁', name: 'helicopter' },
      { emoji: '⛵', name: 'boat' },
      { emoji: '🛺', name: 'rickshaw' },
    ],
    steps: [
      'Make the vehicle sound when a card turns: vroom, ding ding!',
      'Take turns picking two cards.',
      'Talk about where you have seen each one.',
    ],
    why: 'Taking turns and remembering places builds memory and patience.',
  },
  {
    id: 'colour-hunt-blue',
    kind: 'counter',
    title: 'Blue Hunt',
    tagline: 'Find 5 things that are blue',
    emoji: '🔵',
    minutes: 5,
    skill: 'Colours',
    ages: AGES,
    where: 'home',
    target: 5,
    thing: 'blue things',
    colour: '#416899',
    ideas: ['a shirt', 'a bucket', 'a pen', 'the sky!', 'a bottle'],
    steps: [
      'Say “Let’s find blue things!”',
      'Tap + for each blue thing your child finds.',
      'Bonus: find something light blue and something dark blue.',
    ],
    why: 'Noticing shades of one colour sharpens visual attention.',
  },
  {
    id: 'feelings',
    kind: 'pick',
    title: 'How Do They Feel?',
    tagline: 'Name the feeling',
    emoji: '😊',
    minutes: 3,
    skill: 'Feelings',
    ages: AGES,
    where: 'phone',
    rounds: [
      {
        prompt: 'Which face is happy?',
        options: [
          { emoji: '😀', name: 'happy' },
          { emoji: '😢', name: 'sad' },
          { emoji: '😠', name: 'angry' },
        ],
        answer: 'happy',
      },
      {
        prompt: 'Which face is sad?',
        options: [
          { emoji: '😴', name: 'sleepy' },
          { emoji: '😢', name: 'sad' },
          { emoji: '😀', name: 'happy' },
        ],
        answer: 'sad',
      },
      {
        prompt: 'Which face is surprised?',
        options: [
          { emoji: '😲', name: 'surprised' },
          { emoji: '😠', name: 'angry' },
          { emoji: '😴', name: 'sleepy' },
        ],
        answer: 'surprised',
      },
    ],
    steps: [
      'Make the face yourself before your child taps.',
      'Ask “When do you feel like this?”',
      'Listen. There is no wrong answer.',
    ],
    why: 'Naming feelings is the first step to handling them. It builds empathy too.',
  },
  {
    id: 'story-draw',
    kind: 'checklist',
    title: 'Draw the Story',
    tagline: 'Draw last night’s bedtime story',
    emoji: '🖍️',
    minutes: 10,
    skill: 'Imagination',
    ages: AGES,
    where: 'home',
    items: [
      { emoji: '🗣️', label: 'Ask: what happened in last night’s story?' },
      { emoji: '🖍️', label: 'Draw the main character' },
      { emoji: '🌙', label: 'Draw where the story happened' },
      { emoji: '💬', label: 'Your child tells you about the drawing' },
    ],
    steps: [
      'Get paper and crayons.',
      'Follow the steps. Any drawing is a great drawing!',
      'Add a photo at the end to keep it in the timeline.',
    ],
    why: 'Retelling a story through drawing builds memory, sequencing and imagination.',
  },
  {
    id: 'clap-rhythm',
    kind: 'checklist',
    title: 'Clap the Beat',
    tagline: 'Copy the clapping pattern',
    emoji: '👏',
    minutes: 3,
    skill: 'Rhythm',
    ages: AGES,
    where: 'home',
    items: [
      { emoji: '👏', label: 'Clap, clap' },
      { emoji: '👏', label: 'Clap, clap, clap' },
      { emoji: '🦵', label: 'Clap, tap your knees, clap' },
      { emoji: '🐢', label: 'Slow clap… then fast clap!' },
      { emoji: '🔁', label: 'Your child makes a pattern for you' },
    ],
    steps: [
      'You clap a pattern; your child copies it.',
      'Tick it off when they get it.',
      'Swap: you copy their pattern.',
    ],
    why: 'Copying rhythms trains listening memory, the base for music and speech.',
  },
  {
    id: 'odd-one-out-2',
    kind: 'pick',
    title: 'Odd One Out: Home',
    tagline: 'Which one does not belong?',
    emoji: '🏠',
    minutes: 3,
    skill: 'Thinking',
    ages: AGES,
    where: 'phone',
    rounds: [
      {
        prompt: 'Which one do we not wear?',
        options: [
          { emoji: '👕', name: 'shirt' },
          { emoji: '🧢', name: 'cap' },
          { emoji: '🍞', name: 'bread' },
          { emoji: '👟', name: 'shoe' },
        ],
        answer: 'bread',
      },
      {
        prompt: 'Which one is not a vegetable?',
        options: [
          { emoji: '🥕', name: 'carrot' },
          { emoji: '🥦', name: 'broccoli' },
          { emoji: '🧸', name: 'teddy' },
          { emoji: '🍅', name: 'tomato' },
        ],
        answer: 'teddy',
      },
      {
        prompt: 'Which one does not make music?',
        options: [
          { emoji: '🥁', name: 'drum' },
          { emoji: '🎺', name: 'trumpet' },
          { emoji: '🪑', name: 'chair' },
          { emoji: '🎹', name: 'piano' },
        ],
        answer: 'chair',
      },
    ],
    steps: [
      'Read the question together.',
      'Let your child point, then tap.',
      'Ask “Why?” and praise their reason.',
    ],
    why: 'Grouping everyday things builds logic and language at the same time.',
  },
  {
    id: 'thank-you',
    kind: 'checklist',
    title: 'Three Thank-Yous',
    tagline: 'Say thank you for 3 things',
    emoji: '💛',
    minutes: 3,
    skill: 'Kindness',
    ages: AGES,
    where: 'home',
    items: [
      { emoji: '👨‍👩‍👧', label: 'Thank someone in the family' },
      { emoji: '🍲', label: 'Say thanks for something we ate today' },
      { emoji: '🌞', label: 'Say thanks for something fun today' },
    ],
    steps: [
      'Sit together before dinner or bedtime.',
      'Take turns saying a thank-you.',
      'Give a big hug at the end!',
    ],
    why: 'Saying thanks every day builds a happy, positive mindset and family bonds.',
  },
  {
    id: 'colour-hunt-yellow',
    kind: 'counter',
    title: 'Yellow Hunt',
    tagline: 'Find 5 things that are yellow',
    emoji: '🟡',
    minutes: 5,
    skill: 'Colours',
    ages: AGES,
    where: 'outside',
    target: 5,
    thing: 'yellow things',
    colour: '#c98a00',
    ideas: ['a flower', 'a taxi', 'a sign', 'a banana', 'a leaf'],
    steps: [
      'Go outside or look out of the window.',
      'Tap + for every yellow thing you spot together.',
      'Who spotted the most, you or your child?',
    ],
    why: 'Spotting colours outdoors trains attention to detail in busy places.',
  },
];

type Opt = [emoji: string, name: string];
const opts = (...o: Opt[]): Picture[] => o.map(([emoji, name]) => ({ emoji, name }));

/** Short helpers for the third batch of activities. */
function pick(
  id: string,
  title: string,
  tagline: string,
  emoji: string,
  skill: string,
  rounds: PickRound[],
  why: string,
  steps = ['Read the question out loud together.', 'Let your child point first, then tap.', 'Ask “Why?” and praise their thinking.'],
): PickActivity {
  return { id, kind: 'pick', title, tagline, emoji, minutes: 3, skill, ages: AGES, where: 'phone', rounds, steps, why };
}

function counter(
  id: string,
  title: string,
  tagline: string,
  emoji: string,
  skill: string,
  where: 'home' | 'outside',
  target: number,
  thing: string,
  ideas: string[],
  steps: string[],
  why: string,
  colour?: string,
): CounterActivity {
  return { id, kind: 'counter', title, tagline, emoji, minutes: 5, skill, ages: AGES, where, target, thing, ideas, steps, why, colour };
}

function checklist(
  id: string,
  title: string,
  tagline: string,
  emoji: string,
  skill: string,
  where: 'home' | 'outside',
  minutes: number,
  items: ChecklistActivity['items'],
  steps: string[],
  why: string,
): ChecklistActivity {
  return { id, kind: 'checklist', title, tagline, emoji, minutes, skill, ages: AGES, where, items, steps, why };
}

const THIRD: Activity[] = [
  {
    id: 'memory-fruits',
    kind: 'memory',
    title: 'Fruit Pairs',
    tagline: 'Match the yummy fruits',
    emoji: '🍉',
    minutes: 3,
    skill: 'Visual memory',
    ages: AGES,
    where: 'phone',
    pictures: opts(['🍉', 'watermelon'], ['🍌', 'banana'], ['🍇', 'grapes'], ['🥭', 'mango'], ['🍍', 'pineapple'], ['🍒', 'cherries']),
    steps: ['Name each fruit when it turns over.', 'Ask “Which one do you like best?”', 'Cheer every pair you find.'],
    why: 'Naming as you match gives two ways to remember, by sight and by word.',
  },
  pick(
    'which-colour',
    'Colour Tap',
    'Find the right colour',
    '🎨',
    'Colours',
    [
      { prompt: 'Which one is yellow?', options: opts(['🍋', 'lemon'], ['🍆', 'brinjal'], ['🥒', 'cucumber']), answer: 'lemon' },
      { prompt: 'Which one is orange?', options: opts(['🍊', 'orange'], ['🫐', 'blueberries'], ['🥬', 'lettuce']), answer: 'orange' },
      { prompt: 'Which one is purple?', options: opts(['🍇', 'grapes'], ['🍋', 'lemon'], ['🥕', 'carrot']), answer: 'grapes' },
      { prompt: 'Which one is white?', options: opts(['☁️', 'cloud'], ['🌲', 'tree'], ['🍓', 'strawberry']), answer: 'cloud' },
    ],
    'Naming colours in pictures and things around them helps children sort the world.',
  ),
  pick(
    'animal-homes',
    'Animal Homes',
    'Who lives where?',
    '🏡',
    'Nature',
    [
      { prompt: 'Where does the bird live?', show: '🐦', options: opts(['🪺', 'nest'], ['🌊', 'sea'], ['🕳️', 'hole']), answer: 'nest' },
      { prompt: 'Where does the fish live?', show: '🐟', options: opts(['🌳', 'tree'], ['🌊', 'sea'], ['🏠', 'house']), answer: 'sea' },
      { prompt: 'Where does the bee live?', show: '🐝', options: opts(['🍯', 'hive'], ['🪺', 'nest'], ['🏔️', 'mountain']), answer: 'hive' },
      { prompt: 'Where does the dog live?', show: '🐶', options: opts(['🏠', 'house'], ['🌊', 'sea'], ['🍯', 'hive']), answer: 'house' },
    ],
    'Linking animals to homes builds knowledge of nature and how things connect.',
  ),
  pick(
    'first-sound',
    'First Sound',
    'Which one starts with the sound?',
    '🔤',
    'Phonics',
    [
      { prompt: 'Tap the speaker, then find it', say: 'Which one starts with buh, like ball?', options: opts(['🐻', 'bear'], ['🐱', 'cat'], ['🐟', 'fish']), answer: 'bear' },
      { prompt: 'Tap the speaker, then find it', say: 'Which one starts with sss, like sun?', options: opts(['🐍', 'snake'], ['🐶', 'dog'], ['🦆', 'duck']), answer: 'snake' },
      { prompt: 'Tap the speaker, then find it', say: 'Which one starts with mmm, like mango?', options: opts(['🐒', 'monkey'], ['🐘', 'elephant'], ['🦁', 'lion']), answer: 'monkey' },
    ],
    'Hearing first sounds is the first step to reading.',
    ['Tap the speaker to hear the sound.', 'Say each picture’s name slowly together.', 'Let your child tap the one that starts the same.'],
  ),
  pick(
    'weather-wear',
    'What Do We Wear?',
    'Dress for the weather',
    '🧥',
    'Everyday life',
    [
      { prompt: 'It is raining. What do we need?', show: '🌧️', options: opts(['☂️', 'umbrella'], ['🩳', 'shorts'], ['🕶️', 'sunglasses']), answer: 'umbrella' },
      { prompt: 'It is very sunny. What do we need?', show: '☀️', options: opts(['🧢', 'cap'], ['🧣', 'scarf'], ['🧤', 'gloves']), answer: 'cap' },
      { prompt: 'It is cold. What do we need?', show: '❄️', options: opts(['🧥', 'jacket'], ['🩱', 'swimsuit'], ['🩴', 'flip-flops']), answer: 'jacket' },
    ],
    'Connecting weather and clothes teaches cause and effect and self-care.',
  ),
  pick(
    'count-tap-2',
    'Count the Animals',
    'Count, then tap the number',
    '🐣',
    'Numbers',
    [
      { prompt: 'How many chicks?', show: '🐣 🐣 🐣 🐣', options: opts(['3', '3'], ['4', '4'], ['5', '5']), answer: '4' },
      { prompt: 'How many fish?', show: '🐟 🐟 🐟 🐟 🐟 🐟', options: opts(['5', '5'], ['6', '6'], ['7', '7']), answer: '6' },
      { prompt: 'How many cats?', show: '🐱', options: opts(['1', '1'], ['2', '2'], ['3', '3']), answer: '1' },
    ],
    'Counting different groups shows that numbers work for anything.',
    ['Point and count out loud together.', 'Let your child tap the number.', 'Make the animal sound that many times!'],
  ),
  pick(
    'big-small-order',
    'Little to Big',
    'Find the biggest one',
    '📏',
    'Size',
    [
      { prompt: 'Which one is the biggest?', options: opts(['🐜', 'ant'], ['🐈', 'cat'], ['🐋', 'whale']), answer: 'whale' },
      { prompt: 'Which one is the smallest?', options: opts(['🐁', 'mouse'], ['🐄', 'cow'], ['🦒', 'giraffe']), answer: 'mouse' },
      { prompt: 'Which one is the tallest?', options: opts(['🌷', 'flower'], ['🌳', 'tree'], ['🍄', 'mushroom']), answer: 'tree' },
    ],
    'Comparing sizes builds maths words like biggest, smallest and tallest.',
  ),
  pick(
    'listen-vehicles',
    'Listen & Find: Vehicles',
    'Hear it, then find it',
    '🚑',
    'Listening',
    [
      { prompt: 'Tap the speaker, then find it', say: 'Where is the ambulance?', options: opts(['🚑', 'ambulance'], ['🚜', 'tractor'], ['🚕', 'taxi']), answer: 'ambulance' },
      { prompt: 'Tap the speaker, then find it', say: 'Where is the aeroplane?', options: opts(['🚢', 'ship'], ['✈️', 'aeroplane'], ['🚲', 'bicycle']), answer: 'aeroplane' },
      { prompt: 'Tap the speaker, then find it', say: 'Where is the tractor?', options: opts(['🚜', 'tractor'], ['🚌', 'bus'], ['🛵', 'scooter']), answer: 'tractor' },
    ],
    'Listening for one word among many trains focus and memory.',
    ['Tap the speaker so the phone says it.', 'Your child listens and taps.', 'Make the vehicle sound together after!'],
  ),
  pick(
    'pattern-sizes',
    'Pattern Party',
    'Finish the pattern',
    '🎉',
    'Patterns',
    [
      { prompt: 'What comes next?', show: '🍎 🍎 🍌 🍎 🍎 ❔', options: opts(['🍌', 'banana'], ['🍎', 'apple'], ['🍇', 'grapes']), answer: 'banana' },
      { prompt: 'What comes next?', show: '☀️ 🌙 ☀️ 🌙 ❔', options: opts(['⭐', 'star'], ['☀️', 'sun'], ['🌙', 'moon']), answer: 'sun' },
      { prompt: 'What comes next?', show: '🐸 🐸 🐟 🐟 🐸 🐸 ❔', options: opts(['🐟', 'fish'], ['🐸', 'frog'], ['🐢', 'turtle']), answer: 'fish' },
    ],
    'Spotting what repeats is how children learn to predict, in maths and in life.',
  ),
  {
    id: 'memory-faces',
    kind: 'memory',
    title: 'Feelings Pairs',
    tagline: 'Match the faces',
    emoji: '😄',
    minutes: 3,
    skill: 'Visual memory',
    ages: AGES,
    where: 'phone',
    pictures: opts(['😄', 'happy'], ['😢', 'sad'], ['😠', 'angry'], ['😴', 'sleepy'], ['😲', 'surprised'], ['🤗', 'loving']),
    steps: ['Make the same face when a card turns over.', 'Take turns picking two cards.', 'Ask “When do you feel like this?”'],
    why: 'Copying faces while matching builds memory and helps children read feelings.',
  },
  counter(
    'colour-hunt-orange',
    'Orange Hunt',
    'Find 5 things that are orange',
    '🟠',
    'Colours',
    'home',
    5,
    'orange things',
    ['a carrot', 'an orange', 'a toy', 'a towel'],
    ['Say “Let’s find orange things!”', 'Tap + for each one your child finds.', 'Is it more red or more yellow?'],
    'Orange sits between red and yellow. Noticing in-between colours sharpens the eye.',
    '#c97412',
  ),
  counter(
    'round-hunt',
    'Round Things',
    'Find 5 round things',
    '⚪',
    'Shapes',
    'home',
    5,
    'round things',
    ['a plate', 'a coin', 'a ball', 'a clock', 'a roti'],
    ['Draw a circle in the air together.', 'Tap + for each round thing your child finds.', 'Roll the ones that can roll!'],
    'Finding shapes at home connects class learning with everyday things.',
  ),
  counter(
    'jump-count',
    'Jump & Count',
    'Do 10 big jumps',
    '🦘',
    'Movement',
    'home',
    10,
    'jumps',
    ['jump like a kangaroo', 'try frog jumps', 'jump and clap'],
    ['Stand on a soft spot.', 'Jump together and count out loud. Tap + each time.', 'Then 10 tiny tiptoe steps to calm down.'],
    'Counting while moving makes numbers stick, and jumping burns happy energy.',
  ),
  counter(
    'tidy-race',
    'Tidy-Up Race',
    'Put 10 toys away',
    '🧸',
    'Helping',
    'home',
    10,
    'toys',
    ['blocks in the box', 'books on the shelf', 'cars in the basket'],
    ['Play a song, then start the race!', 'Tap + for every toy that goes back.', 'Give a high five at ten!'],
    'Turning tidying into a game builds good habits and counting at the same time.',
  ),
  counter(
    'balloon-keepup',
    'Balloon Keep-Up',
    'Keep the balloon up for 10 taps',
    '🎈',
    'Coordination',
    'home',
    10,
    'taps',
    ['use a balloon', 'or a soft paper ball'],
    ['Blow up a balloon.', 'Tap it up into the air; tap + for each tap.', 'If it lands, start again. Laughing is allowed!'],
    'Watching and tapping a moving balloon trains hand-eye coordination.',
  ),
  checklist(
    'cloud-watch',
    'Cloud Watching',
    'Find shapes in the clouds',
    '☁️',
    'Imagination',
    'outside',
    5,
    [
      { emoji: '🐶', label: 'A cloud that looks like an animal' },
      { emoji: '🏰', label: 'A cloud that looks like a building' },
      { emoji: '☁️', label: 'The biggest cloud' },
      { emoji: '💨', label: 'A cloud that is moving fast' },
    ],
    ['Go outside or to a window.', 'Look up together and tick each one you find.', 'Make up a little story about your clouds.'],
    'Seeing shapes in clouds builds imagination and calm, slow attention.',
  ),
  checklist(
    'plant-care',
    'Little Gardener',
    'Look after a plant today',
    '🪴',
    'Nature',
    'home',
    5,
    [
      { emoji: '💧', label: 'Water a plant (a little, not too much!)' },
      { emoji: '🍃', label: 'Count its leaves together' },
      { emoji: '🔍', label: 'Look for a new leaf or bud' },
      { emoji: '👋', label: 'Say “Grow big!” to the plant' },
    ],
    ['Pick a plant at home, or one outside.', 'Do each step together.', 'Check the same plant again next week!'],
    'Caring for a living thing builds patience, responsibility and wonder.',
  ),
  checklist(
    'fruit-taste',
    'Taste Test',
    'Find each taste in fruit',
    '🍋',
    'Senses',
    'home',
    5,
    [
      { emoji: '🍯', label: 'Something sweet', hint: 'banana, chikoo' },
      { emoji: '🍋', label: 'Something sour', hint: 'orange, amla' },
      { emoji: '🍏', label: 'Something crunchy', hint: 'apple, guava' },
      { emoji: '🍉', label: 'Something juicy', hint: 'watermelon, grapes' },
    ],
    ['Put a few small fruit pieces on a plate.', 'Taste one at a time and find each word.', 'Make a funny face for the sour one!'],
    'Tasting and naming builds sense words and makes trying new food fun.',
  ),
  checklist(
    'mirror-faces',
    'Mirror Faces',
    'Make faces in the mirror',
    '🪞',
    'Feelings',
    'home',
    3,
    [
      { emoji: '😄', label: 'A big happy face' },
      { emoji: '😢', label: 'A sad face' },
      { emoji: '😲', label: 'A surprised face' },
      { emoji: '😠', label: 'A grumpy face' },
      { emoji: '😜', label: 'The silliest face ever!' },
    ],
    ['Stand in front of a mirror together.', 'Make each face, then tick it off.', 'Ask “When do you feel like this?”'],
    'Making faces helps children notice and name their feelings.',
  ),
  checklist(
    'leaf-collect',
    'Leaf Collector',
    'Collect different leaves',
    '🍂',
    'Nature',
    'outside',
    10,
    [
      { emoji: '🍃', label: 'A tiny leaf' },
      { emoji: '🍁', label: 'A big leaf' },
      { emoji: '🍂', label: 'A brown or dry leaf' },
      { emoji: '🌿', label: 'A long, thin leaf' },
    ],
    ['Go for a short walk with a small bag.', 'Find each leaf and tick it off.', 'At home, line them up from small to big.'],
    'Collecting and comparing leaves builds observation and size words.',
  ),
];

/** Alternate phone games with real-world tasks, so days feel different. */
function interleave(list: Activity[]): Activity[] {
  const phone = list.filter((a) => a.where === 'phone');
  const away = list.filter((a) => a.where !== 'phone');
  // Spread both kinds evenly over the whole cycle, so the larger group never
  // bunches up at the end once the smaller one runs out.
  const out: Activity[] = [];
  let p = 0;
  let a = 0;
  while (p < phone.length || a < away.length) {
    const phoneDue = (p + 0.5) / phone.length <= (a + 0.5) / away.length;
    if (p < phone.length && (phoneDue || a >= away.length)) out.push(phone[p++]);
    else out.push(away[a++]);
  }
  return out;
}

export const ACTIVITIES: Activity[] = interleave([...FIRST_TEN, ...MORE, ...THIRD]);

/** Activities that happen away from the screen. */
export function isOffScreen(a: Activity): boolean {
  return a.where !== 'phone';
}

export const WHERE_LABEL: Record<Activity['where'], string> = {
  phone: 'On the phone',
  home: 'At home',
  outside: 'Outside',
};
