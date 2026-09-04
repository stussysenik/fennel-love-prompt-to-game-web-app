<script setup lang="ts">
import { useCatalog } from '~/composables/useCatalog'

const { taxonomy } = useCatalog()
const samplePrompt = 'A 6×6 grid where mixing light creates new colors. Solve in 12 moves.'
</script>

<template>
  <section class="relative overflow-hidden">
    <!-- Subtle botanical grid background -->
    <div
      class="absolute inset-0 grid-subtle opacity-40 pointer-events-none"
      aria-hidden="true"
    />
    <!-- Warm radial glow -->
    <div
      class="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full
             bg-gradient-to-br from-fennel-100/60 via-love-100/30 to-transparent blur-3xl pointer-events-none"
      aria-hidden="true"
    />

    <div class="container-narrow section relative">
      <div class="max-w-3xl mx-auto text-center">
        <span class="badge bg-fennel-50 text-fennel-700 border border-fennel-200 mb-6">
          <span aria-hidden="true">🌿</span> Prompt to game
        </span>

        <h1 class="text-display balance mb-6">
          Write a prompt.<br>
          <span class="text-gradient">Grow a playable game.</span>
        </h1>

        <p class="text-lead text-ink-soft pretty max-w-2xl mx-auto mb-10">
          Fennel &amp; Love turns a sentence into a real, playable web game.
          Pick a branch, fill a template, and watch your idea bloom —
          powered by Fennel (Lisp → Lua) and the spirit of Löve2D.
        </p>

        <!-- The prompt box — the product's front door. -->
        <div class="card p-2 max-w-xl mx-auto flex items-center gap-2 text-left">
          <input
            :value="samplePrompt"
            readonly
            class="flex-1 bg-transparent border-0 px-3 py-2 text-body text-ink focus:shadow-none"
            aria-label="Example prompt"
          >
          <NuxtLink
            to="/create"
            class="btn-primary shrink-0"
          >
            Grow it
            <span aria-hidden="true">→</span>
          </NuxtLink>
        </div>

        <p class="text-micro text-ink-faint mt-4 font-mono">
          (grow &quot;your idea here&quot;)
        </p>
      </div>

      <!-- Branch taxonomy preview strip -->
      <div class="mt-20 grid grid-cols-2 sm:grid-cols-5 gap-3">
        <NuxtLink
          v-for="b in taxonomy"
          :key="b.id"
          :to="`/store?branch=${b.id}`"
          class="card-interactive p-4 text-center group"
        >
          <span
            class="text-2xl block mb-2"
            aria-hidden="true"
          >{{ b.emoji }}</span>
          <span class="text-small font-semibold text-ink block">{{ b.name }}</span>
          <span class="text-micro text-ink-faint mt-1 block leading-snug">{{ b.vibe.split('.')[0] }}.</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
