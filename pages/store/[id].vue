<script setup lang="ts">
import type { Game, GameBranch } from '~/data/games'
import { useCatalog } from '~/composables/useCatalog'

const route = useRoute()

const { taxonomy: branches, games: allGames } = useCatalog()

const game = computed<Game | undefined>(() =>
  allGames.find(g => g.id === route.params.id),
)
const branch = computed<GameBranch | undefined>(() =>
  branches.find(b => b.id === game.value?.branch),
)

// Defensive: unknown game.
onMounted(() => {
  if (!game.value) navigateTo('/store', { redirectCode: 301 })
})

function formatPlays(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)
}

useSeoMeta({
  title: () => game.value?.title ?? 'Game',
  description: () => game.value?.tagline ?? '',
})
</script>

<template>
  <div
    v-if="game"
    class="container-narrow section"
  >
    <NuxtLink
      to="/store"
      class="text-small text-ink-soft hover:text-fennel-700 inline-flex items-center gap-1 mb-6"
    >
      <span aria-hidden="true">←</span> Back to store
    </NuxtLink>

    <div class="grid lg:grid-cols-[1.5fr_1fr] gap-8">
      <!-- Playable demo -->
      <div class="card p-2">
        <PlayableGame
          :game="game"
          :color="branch?.color ?? '#4C7A4F'"
        />
      </div>

      <!-- Meta -->
      <div>
        <span
          class="badge mb-3"
          :style="{ backgroundColor: (branch?.color ?? '#4C7A4F') + '14', color: branch?.color }"
        >
          <span aria-hidden="true">{{ branch?.emoji }}</span> {{ branch?.name }}
        </span>

        <h1 class="text-h1 mb-2">
          {{ game.title }}
        </h1>
        <p class="text-lead text-ink-soft mb-6">
          {{ game.tagline }}
        </p>

        <p class="text-body text-ink-soft pretty mb-6">
          {{ game.description }}
        </p>

        <!-- The prompt that grew it -->
        <div class="bg-cream-100 rounded-xl p-4 mb-6">
          <span class="text-micro font-semibold uppercase tracking-wider text-ink-faint block mb-2">
            Seed prompt
          </span>
          <p class="font-mono text-small text-ink leading-relaxed">
            {{ game.prompt }}
          </p>
        </div>

        <!-- Stats -->
        <div class="grid grid-cols-3 gap-3 mb-6">
          <div class="card p-4 text-center">
            <div class="text-h3 text-ink">
              {{ formatPlays(game.plays) }}
            </div>
            <div class="text-micro text-ink-faint">
              plays
            </div>
          </div>
          <div class="card p-4 text-center">
            <div class="text-h3 text-ink">
              ★ {{ game.rating.toFixed(1) }}
            </div>
            <div class="text-micro text-ink-faint">
              rating
            </div>
          </div>
          <div class="card p-4 text-center">
            <div class="text-h3 text-ink font-mono">
              {{ game.seed }}
            </div>
            <div class="text-micro text-ink-faint">
              seed
            </div>
          </div>
        </div>

        <!-- Tags -->
        <div class="flex flex-wrap gap-2 mb-8">
          <span
            v-for="t in game.tags"
            :key="t"
            class="badge bg-cream-100 text-ink-soft border border-cream-200"
          >
            #{{ t }}
          </span>
        </div>

        <div class="flex items-center gap-3 text-small text-ink-faint">
          <span class="font-mono">by {{ game.author }}</span>
          <span aria-hidden="true">·</span>
          <span>{{ game.createdAt }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
