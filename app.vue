<script setup lang="ts">
useHead({
  titleTemplate: t => (t ? `${t} · Fennel & Love` : 'Fennel & Love — Prompt to Game'),
})
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <SiteNav />
    <main class="flex-1">
      <NuxtPage />
    </main>
    <SiteFooter />
  </div>
</template>
