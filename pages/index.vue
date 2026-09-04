<script setup lang="ts">
definePageMeta({ name: 'home' })
useSeoMeta({
  title: 'Write a prompt. Grow a playable game.',
  description:
    'Fennel & Love turns a sentence into a real, playable web game. Pick a branch, fill a template, watch your idea bloom.',
})
</script>

<template>
  <div>
    <HeroHome />
    <FeatureGrid />
    <HowItWorks />
    <CatalogStrip />
    <CTASection />
  </div>
</template>
