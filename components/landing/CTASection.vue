<template>
  <section class="section">
    <div class="container-narrow">
      <div class="card bg-fennel-700 border-fennel-600 text-white overflow-hidden relative">
        <div
          class="absolute inset-0 grid-subtle opacity-[0.06] pointer-events-none"
          aria-hidden="true"
        />
        <div class="relative px-8 py-16 sm:px-14 sm:py-20 text-center">
          <span class="badge bg-white/10 text-white border-white/20 mb-6">
            <span aria-hidden="true">🌱</span> Your turn
          </span>
          <h2 class="text-h1 balance mb-4 text-white">
            Grow your first game<br class="hidden sm:block"> in under a minute.
          </h2>
          <p class="text-lead text-fennel-100/90 pretty max-w-xl mx-auto mb-8">
            No account needed. Write a sentence, pick a branch, and you'll be playing
            something you made before your tea goes cold.
          </p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
            <NuxtLink
              to="/create"
              class="btn bg-white text-fennel-700 hover:bg-cream-50 shadow-pop"
            >
              Start creating <span aria-hidden="true">→</span>
            </NuxtLink>
            <NuxtLink
              to="/store"
              class="btn bg-white/10 text-white hover:bg-white/20 border border-white/20"
            >
              Browse the store
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
