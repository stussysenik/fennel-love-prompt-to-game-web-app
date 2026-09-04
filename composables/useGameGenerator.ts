/**
 * Fennel & Love — hybrid prompt-to-game service.
 *
 * Pipeline:
 *   1. user picks a branch (game type)
 *   2. a curated template for that branch gives the prompt strong bones
 *   3. user fills the slots (or asks the AI to suggest)
 *   4. we expand the filled template into a full prompt + a generated game card
 *
 * This is the "service": deterministic client-side generation with an
 * AI-suggest step that fills slots from a small thesaurus. In production the
 * suggest step calls a model; here it's a local stand-in with the same shape.
 */
import type { PromptTemplate } from '~/data/games'
import { useCatalog } from '~/composables/useCatalog'

export interface GeneratedGame {
  id: string
  title: string
  branch: string
  tagline: string
  description: string
  prompt: string
  seed: number
  tags: string[]
}

// A tiny thesaurus so "AI suggest" has somewhere to pull from.
const THESAURUS: Record<string, string[]> = {
  size: ['5×5', '6×6', '7×7', '8×8', '9-hex', 'countless'],
  element: ['light', 'pollen', 'water', 'sound', 'seeds', 'moss'],
  result: ['a new color', 'growth', 'a bridge', 'a storm', 'a memory'],
  moves: ['10', '12', '15', '20', 'a finite number of'],
  terrain: ['neon city', 'coastal ridge', 'cloud sea', 'root tunnels'],
  hazard: ['light walls', 'falling shards', 'tide lines', 'brambles'],
  speed: ['a crawl', 'a sprint', 'a blur', 'the speed of thought'],
  powerup: ['overdrive cores', 'time shards', 'fennel bulbs', 'echoes'],
  resource: ['fennel fields', 'sunlight', 'rain', 'stories', 'stone'],
  opponent: ['the blight', 'a rival', 'the tide', 'your past self'],
  goal: ['three sacred plots', 'the high ground', 'the last spring'],
  role: ['the lighthouse keeper', 'a traveling botanist', 'the last cartographer'],
  place: ['the Fennel Coast', 'a drifting island', 'the glass marsh'],
  secret: ['a garden beneath the waves', 'a door that opens at low tide', 'a forgotten name'],
  biome: ['coastal garden', 'cloud forest', 'crystal cave', 'tide meadow'],
  mechanic: ['crossbreeding', 'season cycling', 'pollinator paths', 'root networks'],
  thing: ['fennel variants', 'lightflowers', 'stonefruit', 'singing moss'],
  outcome: ['64 species', 'a new color of night', 'a living map', 'weather'],
}

function pick(rng: () => number, arr: string[]): string {
  return arr[Math.floor(rng() * arr.length)] ?? arr[0]!
}

function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hash(str: string): number {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function useGameGenerator() {
  const { taxonomy: branches, templates } = useCatalog()

  /** "AI suggest": fill every slot from the thesaurus with a seeded pick. */
  function suggest(template: PromptTemplate, seed: number): Record<string, string> {
    const r = mulberry32(seed)
    const out: Record<string, string> = {}
    for (const slot of template.slots) {
      const options = THESAURUS[slot]
      out[slot] = options ? pick(r, options) : 'something'
    }
    return out
  }

  /** Expand a filled template into a full natural-language prompt. */
  function buildPrompt(template: PromptTemplate, slots: Record<string, string>): string {
    let p = template.template
    for (const [k, v] of Object.entries(slots)) {
      p = p.replace(`{${k}}`, v)
    }
    return p
  }

  /** Generate a playable game card from a prompt + branch. */
  function generate(params: {
    title: string
    branchId: string
    slots: Record<string, string>
    template: PromptTemplate
  }): GeneratedGame {
    const { title, branchId, slots, template } = params
    const prompt = buildPrompt(template, slots)
    const seed = hash(prompt)
    const branch = branches.find(b => b.id === branchId)

    return {
      id: `grown-${seed.toString(36)}`,
      title: title.trim() || 'Untitled growth',
      branch: branchId,
      tagline: prompt.replace(/\.$/, '') + '.',
      description: `A ${branch?.name ?? branchId} game grown from your prompt. ${branch?.vibe ?? ''}`,
      prompt,
      seed,
      tags: [branchId, 'grown', ...template.slots.slice(0, 2)],
    }
  }

  return { branches, templates, suggest, buildPrompt, generate }
}
