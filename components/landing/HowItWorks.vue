<script setup lang="ts">
interface Step {
  n: string
  title: string
  body: string
}

const steps: Step[] = [
  { n: '01', title: 'Pick a branch', body: 'Choose a game type — Puzzle, Arcade, Tactics, Narrative, or Sandbox.' },
  { n: '02', title: 'Fill the template', body: 'A curated prompt template gives your idea structure. Fill the slots, or let the AI suggest.' },
  { n: '03', title: 'Grow the game', body: 'The hybrid engine expands your prompt into a playable web game in seconds.' },
  { n: '04', title: 'Play & share', body: 'Play it now, publish it to the store, send the link. Done.' },
]
</script>

<template>
  <section class="section">
    <div class="container-narrow">
      <div class="text-center max-w-2xl mx-auto mb-14">
        <span class="badge bg-fennel-50 text-fennel-700 border border-fennel-200 mb-4">Four steps</span>
        <h2 class="text-h1 balance">
          Prompt to play, in four steps.
        </h2>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="s in steps"
          :key="s.n"
          class="relative card p-6"
        >
          <span class="font-mono text-micro font-semibold text-fennel-600 mb-3 block">{{ s.n }}</span>
          <h3 class="text-h3 mb-2">
            {{ s.title }}
          </h3>
          <p class="text-body text-ink-soft pretty">
            {{ s.body }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
