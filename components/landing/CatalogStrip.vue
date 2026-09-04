<script setup lang="ts">
import { useCatalog } from '~/composables/useCatalog'

const { games: allGames, taxonomy } = useCatalog()
const top = computed(() => [...allGames].sort((a, b) => b.plays - a.plays).slice(0, 4))

function branchColor(id: string): string {
  return taxonomy.find(b => b.id === id)?.color ?? '#4C7A4F'
}
function formatPlays(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)
}
</script>

<template>
  <section class="section bg-cream-100/50 border-y border-cream-200">
    <div class="container-narrow">
      <div class="flex items-end justify-between gap-4 mb-10">
        <div>
          <span class="badge bg-fennel-50 text-fennel-700 border border-fennel-200 mb-4">Fresh from the garden</span>
          <h2 class="text-h1 balance">
            Games people grew this week.
          </h2>
        </div>
        <NuxtLink
          to="/store"
          class="btn-outline shrink-0 hidden sm:inline-flex"
        >
          See the whole store <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <NuxtLink
          v-for="g in top"
          :key="g.id"
          :to="`/store/${g.id}`"
          class="card-interactive p-5 group"
        >
          <div
            class="h-28 rounded-xl mb-4 grid place-items-center text-4xl"
            :style="{ backgroundColor: branchColor(g.branch) + '14' }"
            aria-hidden="true"
          >
            <span
              class="font-mono text-2xl font-bold"
              :style="{ color: branchColor(g.branch) }"
            >
              {{ g.title.split(' ').map((w) => w[0]).join('').slice(0, 2) }}
            </span>
          </div>
          <span
            class="badge mb-2"
            :style="{ backgroundColor: branchColor(g.branch) + '14', color: branchColor(g.branch) }"
          >
            {{ g.branch }}
          </span>
          <h3 class="text-h3 mb-1 group-hover:text-fennel-700 transition-colors">{{ g.title }}</h3>
          <p class="text-small text-ink-soft mb-3">{{ g.tagline }}</p>
          <div class="flex items-center justify-between text-micro text-ink-faint">
            <span>★ {{ g.rating.toFixed(1) }}</span>
            <span>{{ formatPlays(g.plays) }} plays</span>
          </div>
        </NuxtLink>
      </div>

      <NuxtLink
        to="/store"
        class="btn-outline mt-8 sm:hidden w-full"
      >
        See the whole store
      </NuxtLink>
    </div>
  </section>
</template>
