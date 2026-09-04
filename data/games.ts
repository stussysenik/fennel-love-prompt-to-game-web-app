/**
 * Fennel & Love — game data layer.
 *
 * The branching game-type taxonomy. Each game is one branch of one type.
 * No hard constraints: every game is free to be whatever it needs to be within
 * its branch. This is the content backbone for the store, landing + demo.
 */

export interface GameBranch {
  id: string
  name: string
  /** What kind of play this branch produces. */
  vibe: string
  color: string
  emoji: string
}

export interface Game {
  id: string
  title: string
  branch: string
  tagline: string
  description: string
  /** The seed prompt that grew this game. */
  prompt: string
  plays: number
  rating: number
  /** Procedural seed — drives the demo's generated visuals. */
  seed: number
  /** Tags for the taxonomy browser. */
  tags: string[]
  author: string
  createdAt: string
}

export interface PromptTemplate {
  id: string
  branch: string
  label: string
  /** The template body; {slots} get filled by the user or AI. */
  template: string
  slots: string[]
}

/**
 * The taxonomy. Five branches, each a type of game. This is the
 * "one branch of one type of game" structure — flat, unconstrained.
 */
export const gameTaxonomy: GameBranch[] = [
  {
    id: 'puzzle',
    name: 'Puzzle',
    vibe: 'Think in patterns. Every piece wants to click.',
    color: '#7C6DAF',
    emoji: '🧩',
  },
  {
    id: 'arcade',
    name: 'Arcade',
    vibe: 'Fast hands, high score, one more run.',
    color: '#3B82C4',
    emoji: '🕹️',
  },
  {
    id: 'tactics',
    name: 'Tactics',
    vibe: 'Slow brains win. Outthink, outlast.',
    color: '#D98C3F',
    emoji: '⚔️',
  },
  {
    id: 'narrative',
    name: 'Narrative',
    vibe: 'Stories you play. Choices that branch.',
    color: '#4C7A4F',
    emoji: '📖',
  },
  {
    id: 'sandbox',
    name: 'Sandbox',
    vibe: 'No goal but the one you make. Tinker forever.',
    color: '#C7523C',
    emoji: '🏗️',
  },
]

export const gameTemplates: PromptTemplate[] = [
  {
    id: 'puzzle-1',
    branch: 'puzzle',
    label: 'Color Alchemy',
    template: 'A {size} grid where mixing {element} creates {result}. Solve in {moves} moves.',
    slots: ['size', 'element', 'result', 'moves'],
  },
  {
    id: 'arcade-1',
    branch: 'arcade',
    label: 'Neon Drift',
    template: 'Endless {terrain} racer. Dodge {hazard} at {speed}. Collect {powerup} to survive.',
    slots: ['terrain', 'hazard', 'speed', 'powerup'],
  },
  {
    id: 'tactics-1',
    branch: 'tactics',
    label: 'Hex & Harvest',
    template: 'Claim {resource} across a {size} hex map. Beat {opponent} by controlling {goal}.',
    slots: ['resource', 'size', 'opponent', 'goal'],
  },
  {
    id: 'narrative-1',
    branch: 'narrative',
    label: 'Letter from the Fennel Coast',
    template: 'You are {role} in {place}. A letter arrives about {secret}. Choose who to trust.',
    slots: ['role', 'place', 'secret'],
  },
  {
    id: 'sandbox-1',
    branch: 'sandbox',
    label: 'Garden Engine',
    template: 'Grow a {biome} with {mechanic}. Crossbreed {thing} to discover {outcome}.',
    slots: ['biome', 'mechanic', 'thing', 'outcome'],
  },
]

export const gameCatalog: Game[] = [
  {
    id: 'color-alchemy',
    title: 'Color Alchemy',
    branch: 'puzzle',
    tagline: 'Mix light. Clear the board.',
    description:
      'A 6×6 grid of prisms. Combine wavelengths to hit the target hue before you run out of moves.',
    prompt: 'A 6x6 grid where mixing light creates new colors. Solve in 12 moves.',
    plays: 18420,
    rating: 4.7,
    seed: 1337,
    tags: ['logic', 'color', 'short'],
    author: 'fennel',
    createdAt: '2026-08-12',
  },
  {
    id: 'neon-drift',
    title: 'Neon Drift',
    branch: 'arcade',
    tagline: 'The city never sleeps. Neither do you.',
    description:
      'Endless synthwave runner. Drift through canyons of light, grab overdrive cores, don\'t look back.',
    prompt: 'Endless synthwave racer. Dodge light walls at speed. Collect overdrive cores to survive.',
    plays: 42310,
    rating: 4.8,
    seed: 24601,
    tags: ['endless', 'reflex', 'synthwave'],
    author: 'love',
    createdAt: '2026-08-04',
  },
  {
    id: 'hex-harvest',
    title: 'Hex & Harvest',
    branch: 'tactics',
    tagline: 'Roots run deep. So does strategy.',
    description:
      'Claim fennel fields across a 9-hex map. Outgrow the blight by controlling three sacred plots.',
    prompt: 'Claim fennel fields across a 9-hex map. Beat the blight by controlling sacred plots.',
    plays: 9870,
    rating: 4.6,
    seed: 31415,
    tags: ['turn-based', 'territory', 'nature'],
    author: 'fennel',
    createdAt: '2026-08-21',
  },
  {
    id: 'letter-fennel-coast',
    title: 'Letter from the Fennel Coast',
    branch: 'narrative',
    tagline: 'A sealed envelope. A choice.',
    description:
      'You are the lighthouse keeper. A letter washes up about the garden beneath the waves. Who do you trust with it?',
    prompt: 'You are a lighthouse keeper on the Fennel Coast. A letter arrives about a secret garden beneath the waves. Choose who to trust.',
    plays: 6540,
    rating: 4.9,
    seed: 27182,
    tags: ['story', 'choices', 'atmosphere'],
    author: 'love',
    createdAt: '2026-08-28',
  },
  {
    id: 'garden-engine',
    title: 'Garden Engine',
    branch: 'sandbox',
    tagline: 'Plant a seed. See what grows.',
    description:
      'A living sandbox. Crossbreed fennel variants to discover 64 species. No win state — just wonder.',
    prompt: 'Grow a coastal garden with crossbreeding. Crossbreed fennel to discover new species.',
    plays: 14200,
    rating: 4.7,
    seed: 16180,
    tags: ['relaxing', 'creation', 'alchemy'],
    author: 'fennel',
    createdAt: '2026-07-30',
  },
  {
    id: 'prism-runner',
    title: 'Prism Runner',
    branch: 'arcade',
    tagline: 'Split yourself. Beat the beam.',
    description:
      'A twin-stick light splitter. You are two colored halves — both must survive the corridor.',
    prompt: 'A twin-stick runner where you control two colored halves. Both must survive to the exit.',
    plays: 27800,
    rating: 4.5,
    seed: 99991,
    tags: ['twin-stick', 'co-op-solo', 'light'],
    author: 'love',
    createdAt: '2026-08-15',
  },
  {
    id: 'tide-logic',
    title: 'Tide Logic',
    branch: 'puzzle',
    tagline: 'The water rises. Your reasoning must rise faster.',
    description:
      'Flood-fill puzzles on a shrinking islet. Route the flow before the tide claims the last tile.',
    prompt: 'A shrinking-islet puzzle where you route water flows before the tide drowns each tile.',
    plays: 15300,
    rating: 4.8,
    seed: 5150,
    tags: ['logic', 'water', 'escalation'],
    author: 'fennel',
    createdAt: '2026-09-01',
  },
  {
    id: 'mossbound',
    title: 'Mossbound',
    branch: 'tactics',
    tagline: 'Patience is a weapon. Grow it.',
    description:
      'A slow territorial duel on a root lattice. Seed, spread, smother — the board remembers every move.',
    prompt: 'A territorial tactics game on a root lattice. Seed and spread moss to smother your opponent.',
    plays: 7640,
    rating: 4.7,
    seed: 2808,
    tags: ['turn-based', 'territory', 'slow-burn'],
    author: 'love',
    createdAt: '2026-08-25',
  },
  {
    id: 'the-cartographers-oath',
    title: 'The Cartographer\'s Oath',
    branch: 'narrative',
    tagline: 'Map a lie, or tell an unmappable truth.',
    description:
      'You chart a coast that refuses to stay charted. Every map you draw changes the shore. A story about precision and letting go.',
    prompt: 'You are a cartographer mapping a coast that changes. Every map you draw reshapes the shore.',
    plays: 11200,
    rating: 4.9,
    seed: 14142,
    tags: ['story', 'atmosphere', 'surreal'],
    author: 'fennel',
    createdAt: '2026-08-30',
  },
  {
    id: 'drift-tides',
    title: 'Drift Tides',
    branch: 'sandbox',
    tagline: 'A floating world you compose, not conquer.',
    description:
      'Stitch together drifting islands with bridges of kelp. Populate them with odd creatures. No score, no clock.',
    prompt: 'A sandbox of drifting islands. Stitch them with kelp bridges and populate them with creatures.',
    plays: 19500,
    rating: 4.6,
    seed: 7777,
    tags: ['relaxing', 'creation', 'ocean'],
    author: 'love',
    createdAt: '2026-08-08',
  },
  {
    id: 'flicker-dash',
    title: 'Flicker Dash',
    branch: 'arcade',
    tagline: 'Only visible between frames.',
    description:
      'A rhythm runner where the world exists on the beat. You only see the platforms in the flicker — memorize, then move.',
    prompt: 'A rhythm runner where platforms only appear on the beat. Memorize the path in the flicker.',
    plays: 33100,
    rating: 4.7,
    seed: 12345,
    tags: ['rhythm', 'reflex', 'memory'],
    author: 'fennel',
    createdAt: '2026-08-19',
  },
  {
    id: 'root-word',
    title: 'Root Word',
    branch: 'puzzle',
    tagline: 'Etymology as engine.',
    description:
      'A word-lattice builder. Grow roots from Latin stems, branch into compounds, bloom the longest etymological tree.',
    prompt: 'A word puzzle where you grow etymological trees from Latin stems into compound blooms.',
    plays: 8920,
    rating: 4.5,
    seed: 90210,
    tags: ['words', 'logic', 'language'],
    author: 'love',
    createdAt: '2026-09-02',
  },
  {
    id: 'ember-tenders',
    title: 'Ember Tenders',
    branch: 'sandbox',
    tagline: 'Keep the last lights alive.',
    description:
      'Tend a constellation of dying embers across a dark moor. Feed them stories, songs, spores — see which ones flare.',
    prompt: 'Tend dying embers on a dark moor. Feed them stories and songs to see which flare back to life.',
    plays: 12050,
    rating: 4.8,
    seed: 55512,
    tags: ['relaxing', 'atmosphere', 'fire'],
    author: 'fennel',
    createdAt: '2026-08-23',
  },
]
