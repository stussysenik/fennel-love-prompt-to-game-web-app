<script setup lang="ts">
const route = useRoute()

interface NavItem {
  label: string
  to: string
}

const items: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Store', to: '/store' },
  { label: 'Create', to: '/create' },
]

function isActive(to: string): boolean {
  if (to === '/') return route.path === '/'
  return route.path.startsWith(to)
}
</script>

<template>
  <header class="sticky top-0 z-40 backdrop-blur-md bg-cream-50/80 border-b border-cream-200">
    <nav class="container-narrow flex items-center justify-between h-16">
      <NuxtLink
        to="/"
        class="flex items-center gap-2.5 group"
      >
        <!-- Fennel mark: a leaf built from a Lisp-ish pair of parens. -->
        <span
          class="grid place-items-center w-9 h-9 rounded-xl bg-fennel-600 text-white
                 shadow-card group-hover:shadow-card-hover transition-shadow"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 24 24"
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M12 3c-3 4-3 8 0 12" />
            <path d="M12 3c3 4 3 8 0 12" />
            <circle
              cx="12"
              cy="15"
              r="2.5"
              fill="currentColor"
              stroke="none"
            />
          </svg>
        </span>
        <span class="font-bold text-[1.05rem] tracking-tight">
          Fennel <span class="text-ink-faint font-medium">&amp;</span> Love
        </span>
      </NuxtLink>

      <div class="hidden sm:flex items-center gap-1">
        <NuxtLink
          v-for="item in items"
          :key="item.to"
          :to="item.to"
          class="px-3.5 py-2 rounded-lg text-sm font-medium transition-colors"
          :class="isActive(item.to)
            ? 'text-fennel-700 bg-fennel-50'
            : 'text-ink-soft hover:text-ink hover:bg-cream-100'"
        >
          {{ item.label }}
        </NuxtLink>
      </div>

      <div class="flex items-center gap-2">
        <NuxtLink
          to="/store"
          class="hidden sm:inline-flex btn-ghost"
        >
          Browse
        </NuxtLink>
        <NuxtLink
          to="/create"
          class="btn-primary"
        >
          New game
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>
