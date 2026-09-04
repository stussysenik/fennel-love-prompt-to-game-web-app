<script setup lang="ts">
interface Feature {
  icon: string
  title: string
  body: string
}

const features: Feature[] = [
  {
    icon: '✎',
    title: 'Prompt-first',
    body: 'Every game starts as a sentence. Describe the feeling, the rule, the world — we handle the rest.',
  },
  {
    icon: '⧉',
    title: 'Template seed',
    body: 'Curated templates per branch give your prompt strong bones. The AI fills in the living detail.',
  },
  {
    icon: '⚡',
    title: 'Play instantly',
    body: 'Games compile to the web in seconds. No install, no wait — just a link you can share.',
  },
  {
    icon: '🌿',
    title: 'Branching types',
    body: 'Puzzle, Arcade, Tactics, Narrative, Sandbox. Each game is one branch of one type — no hard constraints.',
  },
  {
    icon: '⌘',
    title: 'Lisp under the hood',
    body: 'Fennel compiles to Lua, Löve2D makes it move. A real stack, not a toy — for web-app games that last.',
  },
  {
    icon: '♡',
    title: 'Made to share',
    body: 'One link, any device. Publish to the store, embed anywhere, let people play what you grew.',
  },
]
</script>

<template>
  <section class="section bg-white border-y border-cream-200">
    <div class="container-narrow">
      <div class="max-w-2xl mb-14">
        <span class="badge bg-love-50 text-love-600 border border-love-100 mb-4">How it grows</span>
        <h2 class="text-h1 balance mb-4">
          From a sentence to a game you can play today.
        </h2>
        <p class="text-lead text-ink-soft pretty">
          A hybrid pipeline: your prompt, a smart template, and a generation step that
          turns the two into a real, playable web game.
        </p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div
          v-for="f in features"
          :key="f.title"
          class="card p-6"
        >
          <div
            class="w-10 h-10 rounded-xl bg-cream-100 grid place-items-center text-lg mb-4"
            aria-hidden="true"
          >
            {{ f.icon }}
          </div>
          <h3 class="text-h3 mb-2">
            {{ f.title }}
          </h3>
          <p class="text-body text-ink-soft pretty">
            {{ f.body }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
