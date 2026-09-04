<script setup lang="ts">
const year = new Date().getFullYear()
const taxonomy = [
  { name: 'Puzzle', to: '/store?branch=puzzle' },
  { name: 'Arcade', to: '/store?branch=arcade' },
  { name: 'Tactics', to: '/store?branch=tactics' },
  { name: 'Narrative', to: '/store?branch=narrative' },
  { name: 'Sandbox', to: '/store?branch=sandbox' },
]
</script>

<template>
  <footer class="border-t border-cream-200 bg-cream-100/60">
    <div class="container-narrow py-14 grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <div class="flex items-center gap-2.5 mb-4">
          <span
            class="grid place-items-center w-8 h-8 rounded-lg bg-fennel-600 text-white"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              class="w-4 h-4"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 3c-3 4-3 8 0 12" /><path d="M12 3c3 4 3 8 0 12" />
            </svg>
          </span>
          <span class="font-bold tracking-tight">Fennel &amp; Love</span>
        </div>
        <p class="text-small text-ink-soft max-w-xs pretty">
          A prompt-to-game ecosystem. Write a prompt, grow a playable game.
          Built on Fennel (Lisp → Lua) and the spirit of Löve2D.
        </p>
      </div>

      <div>
        <h4 class="text-micro font-semibold uppercase tracking-wider text-ink-faint mb-4">
          Branches
        </h4>
        <ul class="space-y-2.5">
          <li
            v-for="t in taxonomy"
            :key="t.name"
          >
            <NuxtLink
              :to="t.to"
              class="text-small text-ink-soft hover:text-fennel-700 transition-colors"
            >
              {{ t.name }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div>
        <h4 class="text-micro font-semibold uppercase tracking-wider text-ink-faint mb-4">
          Make
        </h4>
        <ul class="space-y-2.5">
          <li>
            <NuxtLink
              to="/create"
              class="text-small text-ink-soft hover:text-fennel-700 transition-colors"
            >Create a game</NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/store"
              class="text-small text-ink-soft hover:text-fennel-700 transition-colors"
            >Browse the store</NuxtLink>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-cream-200">
      <div class="container-narrow py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p class="text-micro text-ink-faint">
          © {{ year }} Fennel &amp; Love. Prompt to game.
        </p>
        <p class="text-micro text-ink-faint font-mono">
          (fennel (love))
        </p>
      </div>
    </div>
  </footer>
</template>
