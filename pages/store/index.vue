<script setup lang="ts">
import { useCatalog } from '~/composables/useCatalog'

const route = useRoute()

const { taxonomy: branches, games: allGames } = useCatalog()

const activeBranch = ref<string>('all')
const sort = ref<'popular' | 'new' | 'rating'>('popular')

// Sync branch filter from URL query.
watch(
  () => route.query.branch,
  (b) => {
    if (b && typeof b === 'string' && branches.some(x => x.id === b)) activeBranch.value = b
  },
  { immediate: true },
)

const games = computed(() => {
  let list = [...allGames]
  if (activeBranch.value !== 'all') list = list.filter(g => g.branch === activeBranch.value)

  if (sort.value === 'popular') list.sort((a, b) => b.plays - a.plays)
  else if (sort.value === 'rating') list.sort((a, b) => b.rating - a.rating)
  else list.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))

  return list
})

const heading = computed(() =>
  activeBranch.value === 'all' ? 'Every game in the garden' : `${branches.find(b => b.id === activeBranch.value)?.name} games`,
)

definePageMeta({ name: 'store' })
useSeoMeta({ title: 'The Store', description: 'Browse every game grown in the Fennel & Love ecosystem.' })
</script>

<template>
  <div class="container-narrow section">
    <div class="max-w-2xl mb-10">
      <span class="badge bg-fennel-50 text-fennel-700 border border-fennel-200 mb-4">The store</span>
      <h1 class="text-h1 balance mb-3">
        {{ heading }}
      </h1>
      <p class="text-lead text-ink-soft pretty">
        Each game is one branch of one type. No hard constraints — just pick a branch
        and see what grew.
      </p>
    </div>

    <!-- Filters -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div class="flex flex-wrap gap-2">
        <button
          class="chip"
          :class="activeBranch === 'all'
            ? 'bg-fennel-600 text-white border-fennel-600'
            : 'bg-white text-ink-soft border-ink-line hover:bg-cream-100'"
          @click="activeBranch = 'all'"
        >
          All
        </button>
        <button
          v-for="b in branches"
          :key="b.id"
          class="chip"
          :class="activeBranch === b.id
            ? 'text-white border-transparent'
            : 'bg-white text-ink-soft border-ink-line hover:bg-cream-100'"
          :style="activeBranch === b.id ? { backgroundColor: b.color, borderColor: b.color } : undefined"
          @click="activeBranch = b.id"
        >
          <span aria-hidden="true">{{ b.emoji }}</span> {{ b.name }}
        </button>
      </div>

      <div class="flex items-center gap-2">
        <label
          for="sort"
          class="text-micro text-ink-faint"
        >Sort</label>
        <select
          id="sort"
          v-model="sort"
          class="input py-1.5 px-3 text-small w-auto"
        >
          <option value="popular">
            Most played
          </option>
          <option value="new">
            Newest
          </option>
          <option value="rating">
            Top rated
          </option>
        </select>
      </div>
    </div>

    <!-- Grid -->
    <div
      v-if="games.length"
      class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
    >
      <GameCard
        v-for="g in games"
        :key="g.id"
        :game="g"
      />
    </div>
    <div
      v-else
      class="card p-12 text-center"
    >
      <p class="text-lead text-ink-soft">
        Nothing grew in this branch yet.
      </p>
      <NuxtLink
        to="/create"
        class="btn-primary mt-4"
      >Be the first →</NuxtLink>
    </div>
  </div>
</template>
