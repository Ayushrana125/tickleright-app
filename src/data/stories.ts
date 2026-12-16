/** Bedtime stories: short, calm and original. One each evening, in turn. */

export type StoryPage = { emoji: string; text: string };
export type Story = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  /** Background of the story's pages. */
  sky: string;
  pages: StoryPage[];
};

export const STORIES: Story[] = [
  {
    id: 'tiko-moon',
    title: 'Tiko the Crab and the Moon',
    emoji: '🦀',
    minutes: 4,
    sky: '#2d3a6b',
    pages: [
      { emoji: '🦀', text: 'Tiko was a little pink crab who lived by the sea. Every night, he looked up at the big round moon.' },
      { emoji: '🌕', text: '“Moon, are you lonely up there?” Tiko asked. The moon only smiled and shone a silver path on the water.' },
      { emoji: '🌊', text: 'Tiko walked along the silver path, sideways, step by step. The waves hummed a soft, sleepy song.' },
      { emoji: '⭐', text: 'Then Tiko saw the stars twinkling all around the moon. “You are not lonely at all,” he said. “You have so many friends.”' },
      { emoji: '😴', text: 'Tiko curled up in the warm sand. The moon watched over him all night long. Goodnight, Tiko.' },
    ],
  },
  {
    id: 'brainy-yawn',
    title: 'Brainy’s Big Yawn',
    emoji: '🧠',
    minutes: 4,
    sky: '#3b2f5c',
    pages: [
      { emoji: '🧠', text: 'Brainy had played all day. He matched cards, counted ducks and jumped like a frog.' },
      { emoji: '🌙', text: 'When the sky turned dark blue, Brainy gave a big, big yawn. “Aaaah-ummm.”' },
      { emoji: '🛁', text: 'He had a warm bath. He brushed his teeth. He put on his softest pyjamas.' },
      { emoji: '📚', text: '“Today I learned so many things,” Brainy whispered. “While I sleep, they will grow in my head like little seeds.”' },
      { emoji: '😴', text: 'Brainy closed his eyes, and all his happy thoughts went quietly to sleep. Goodnight, Brainy.' },
    ],
  },
  {
    id: 'shy-star',
    title: 'The Star Who Was Shy',
    emoji: '⭐',
    minutes: 3,
    sky: '#1f2d55',
    pages: [
      { emoji: '⭐', text: 'High in the sky lived a tiny star named Tara. She was too shy to shine.' },
      { emoji: '✨', text: 'The other stars sparkled brightly. Tara hid behind a cloud.' },
      { emoji: '👧', text: 'Far below, a little girl looked up. “I wish I could see one more star,” she said softly.' },
      { emoji: '🌟', text: 'Tara took a deep breath and peeked out. She shone, just a little. The girl smiled the biggest smile.' },
      { emoji: '😴', text: 'From that night on, Tara shone every evening, just for her friend. Goodnight, little star.' },
    ],
  },
  {
    id: 'pip-sheep',
    title: 'Pip the Elephant Counts Sheep',
    emoji: '🐘',
    minutes: 4,
    sky: '#34406e',
    pages: [
      { emoji: '🐘', text: 'Pip the baby elephant could not fall asleep. He wiggled his trunk and flapped his ears.' },
      { emoji: '🐑', text: '“Count the sheep,” said Mama Elephant. One fluffy sheep jumped over the fence. Then two.' },
      { emoji: '🐑', text: 'Three sheep. Four sheep. Five sleepy sheep, each one slower than the last.' },
      { emoji: '💤', text: 'Six sheep yawned. Seven sheep sat down. Eight sheep curled up in the grass.' },
      { emoji: '😴', text: 'Pip never counted nine. He was already fast asleep. Goodnight, Pip.' },
    ],
  },
  {
    id: 'rainbow-colour',
    title: 'The Rainbow That Lost a Colour',
    emoji: '🌈',
    minutes: 4,
    sky: '#2f3d63',
    pages: [
      { emoji: '🌈', text: 'One evening, the rainbow counted its colours. Red, orange, yellow, blue… but where was green?' },
      { emoji: '🌳', text: 'The rainbow looked down. The trees were green. The grass was green. The little frogs were green.' },
      { emoji: '🐸', text: '“We borrowed a little green to play with,” croaked the frogs. “We will give it back now.”' },
      { emoji: '💚', text: 'Everyone gave back a tiny bit of green, and the rainbow was whole again. It glowed with thanks.' },
      { emoji: '😴', text: 'Then the rainbow folded itself up gently and went to sleep behind the hills. Goodnight, rainbow.' },
    ],
  },
  {
    id: 'night-garden',
    title: 'Mimi’s Night Garden',
    emoji: '🌸',
    minutes: 3,
    sky: '#2b3560',
    pages: [
      { emoji: '🌸', text: 'Mimi watered her garden every evening. She said goodnight to every flower.' },
      { emoji: '🌻', text: '“Goodnight, sunflower. Goodnight, rose. Goodnight, little daisy,” Mimi said.' },
      { emoji: '🐞', text: 'The ladybirds tucked themselves under the leaves. The bees hummed their last song.' },
      { emoji: '🌙', text: 'The moon came out and the flowers closed their petals, one by one, like sleepy eyes.' },
      { emoji: '😴', text: 'Mimi closed her eyes too. Her garden would be waiting in the morning. Goodnight, Mimi.' },
    ],
  },
  {
    id: 'sleepy-train',
    title: 'The Sleepy Train',
    emoji: '🚂',
    minutes: 4,
    sky: '#283a5e',
    pages: [
      { emoji: '🚂', text: 'Choo choo! The little train carried toys across the hills all day long.' },
      { emoji: '🧸', text: 'At the last station, the teddy bears got off. Then the blocks, then the bouncy balls.' },
      { emoji: '🌄', text: 'The sun went down behind the mountains. The train went slower… and slower… chug… chug…' },
      { emoji: '🏠', text: 'It rolled into its cosy shed. The driver turned off the lamp and whispered, “Well done, little train.”' },
      { emoji: '😴', text: 'The train let out one last soft “choo” and fell asleep. Goodnight, little train.' },
    ],
  },
];
