<script setup lang="ts">
import type { Game } from '~/data/games'
import { useCatalog } from '~/composables/useCatalog'

const props = defineProps<{ game: Game }>()

const { taxonomy: branches } = useCatalog()
const branch = computed(() => branches.find(b => b.id === props.game.branch)!)
const color = computed(() => branch.value?.color ?? '#4C7A4F')

const initials = computed(() =>
  props.game.title.split(' ').map(w => w[0]).join('').slice(0, 2),
)

function formatPlays(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)
}
</script>

<template>
  <NuxtLink
    :to="`/store/${game.id}`"
    class="card-interactive p-5 group block"
  >
    <!-- Procedural cover: a colored field with the title initials. -->
    <div
      class="h-32 rounded-xl mb-4 grid place-items-center relative overflow-hidden"
      :style="{ backgroundColor: color + '26' }"
    >
      <div
        class="absolute inset-0 grid-subtle opacity-40"
        aria-hidden="true"
      />
      <span
        class="relative font-mono text-3xl font-bold"
        :style="{ color }"
        aria-hidden="true"
      >
        {{ initials }}
      </span>
    </div>

    <span
      class="badge mb-2.5"
      :style="{ backgroundColor: color + '14', color }"
    >
      <span aria-hidden="true">{{ branch?.emoji }}</span>
      {{ branch?.name ?? game.branch }}
    </span>

    <h3 class="text-h3 mb-1 group-hover:text-fennel-700 transition-colors">
      {{ game.title }}
    </h3>
    <p class="text-small text-ink-soft mb-3">{{ game.tagline }}</p>

    <div class="flex items-center justify-between text-small text-ink-soft">
      <span class="flex items-center gap-1 font-medium">
        <span
          class="text-love-400"
          aria-hidden="true"
        >★</span>
        {{ game.rating.toFixed(1) }}
      </span>
      <span>{{ formatPlays(game.plays) }} plays</span>
      <span class="font-mono text-ink-faint">by {{ game.author }}</span>
    </div>
  </NuxtLink>
</template>
