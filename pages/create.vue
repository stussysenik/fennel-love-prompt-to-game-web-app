<script setup lang="ts">
import type { PromptTemplate } from '~/data/games'
import type { GeneratedGame } from '~/composables/useGameGenerator'

const { branches, templates, suggest, generate } = useGameGenerator()

const step = ref<'branch' | 'slots' | 'done'>('branch')
const branchId = ref<string>('')
const template = ref<PromptTemplate | null>(null)
const slots = ref<Record<string, string>>({})
const title = ref('')
const result = ref<GeneratedGame | null>(null)
const suggestSeed = ref(Math.floor(Math.random() * 1e9))

function selectBranch(id: string) {
  branchId.value = id
  template.value = templates.find(t => t.branch === id) ?? null
  slots.value = {}
  title.value = ''
  step.value = 'slots'
}

function refreshSuggestion() {
  if (!template.value) return
  suggestSeed.value = Math.floor(Math.random() * 1e9)
  slots.value = suggest(template.value, suggestSeed.value)
}

function grow() {
  if (!template.value) return
  result.value = generate({
    title: title.value,
    branchId: branchId.value,
    slots: { ...slots.value },
    template: template.value,
  })
  step.value = 'done'
}

function reset() {
  step.value = 'branch'
  branchId.value = ''
  template.value = null
  slots.value = {}
  title.value = ''
  result.value = null
}

definePageMeta({ name: 'create' })
useSeoMeta({ title: 'Create a game', description: 'Grow a playable web game from a prompt.' })
</script>

<template>
  <div class="container-narrow section">
    <div class="max-w-2xl mx-auto">
      <span class="badge bg-fennel-50 text-fennel-700 border border-fennel-200 mb-4">Create</span>
      <h1 class="text-h1 balance mb-3">
        Grow a game from a prompt.
      </h1>
      <p class="text-lead text-ink-soft pretty mb-10">
        Pick a branch, fill a template, and we'll grow something you can play instantly.
      </p>

      <!-- Step indicator -->
      <div class="flex items-center gap-2 mb-8">
        <span
          v-for="(s, i) in (['branch', 'slots', 'done'] as const)"
          :key="s"
          class="flex items-center gap-2 text-micro font-medium"
        >
          <span
            class="w-6 h-6 rounded-full grid place-items-center text-[11px] font-semibold border"
            :class="step === s
              ? 'bg-fennel-600 text-white border-fennel-600'
              : 'bg-white text-ink-faint border-ink-line'"
          >{{ i + 1 }}</span>
          <span :class="step === s ? 'text-ink' : 'text-ink-faint'">{{ s === 'done' ? 'play' : s }}</span>
          <span
            v-if="i < 2"
            class="w-8 h-px bg-ink-line mx-1"
            aria-hidden="true"
          />
        </span>
      </div>

      <!-- Step 1: branch -->
      <div v-if="step === 'branch'">
        <h2 class="text-h3 mb-4">
          Pick a branch.
        </h2>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <button
            v-for="b in branches"
            :key="b.id"
            class="card-interactive p-5 text-left group"
            @click="selectBranch(b.id)"
          >
            <div class="flex items-center gap-3 mb-2">
              <span
                class="text-2xl"
                aria-hidden="true"
              >{{ b.emoji }}</span>
              <span class="text-h3">{{ b.name }}</span>
            </div>
            <p class="text-small text-ink-soft">
              {{ b.vibe }}
            </p>
          </button>
        </div>
      </div>

      <!-- Step 2: fill template -->
      <div v-else-if="step === 'slots' && template">
        <div class="flex items-center gap-3 mb-1">
          <button
            class="text-small text-ink-soft hover:text-fennel-700"
            @click="reset"
          >
            ← Change branch
          </button>
        </div>
        <h2 class="text-h3 mb-1">
          Fill the template.
        </h2>
        <p class="text-body text-ink-soft mb-6">
          <span class="font-mono text-fennel-700">{{ template.label }}</span> —
          fill each slot, or let the AI suggest a full set.
        </p>

        <div class="card p-6 mb-5">
          <p class="font-mono text-body text-ink leading-relaxed mb-5">
            {{ template.template }}
          </p>

          <div class="grid sm:grid-cols-2 gap-4 mb-4">
            <div
              v-for="slot in template.slots"
              :key="slot"
            >
              <label
                :for="`slot-${slot}`"
                class="text-micro font-semibold uppercase tracking-wider text-ink-faint block mb-1.5"
              >
                { {{ slot }} }
              </label>
              <input
                :id="`slot-${slot}`"
                v-model="slots[slot]"
                class="input"
                :placeholder="`e.g. ${slot}`"
              >
            </div>
          </div>

          <button
            class="btn-outline w-full sm:w-auto"
            @click="refreshSuggestion"
          >
            ✨ AI suggest
          </button>
        </div>

        <div class="mb-8">
          <label
            for="title"
            class="text-micro font-semibold uppercase tracking-wider text-ink-faint block mb-1.5"
          >
            Name your game
          </label>
          <input
            id="title"
            v-model="title"
            class="input"
            placeholder="e.g. Color Alchemy"
          >
        </div>

        <button
          class="btn-primary w-full sm:w-auto"
          @click="grow"
        >
          Grow this game <span aria-hidden="true">→</span>
        </button>
      </div>

      <!-- Step 3: result -->
      <div v-else-if="step === 'done' && result">
        <div class="card p-6 mb-6">
          <span class="badge bg-fennel-50 text-fennel-700 border border-fennel-200 mb-3">It grew!</span>
          <h2 class="text-h1 mb-2">
            {{ result.title }}
          </h2>
          <p class="text-lead text-ink-soft mb-4">
            {{ result.tagline }}
          </p>

          <div class="bg-cream-100 rounded-xl p-4 mb-4">
            <span class="text-micro font-semibold uppercase tracking-wider text-ink-faint block mb-2">Full prompt</span>
            <p class="font-mono text-small text-ink leading-relaxed">
              {{ result.prompt }}
            </p>
          </div>

          <div class="grid grid-cols-2 gap-3 mb-4">
            <div class="card p-4 text-center">
              <div class="text-h3 text-ink font-mono">
                {{ result.seed }}
              </div>
              <div class="text-micro text-ink-faint">
                seed
              </div>
            </div>
            <div class="card p-4 text-center">
              <div class="text-h3 text-ink capitalize">
                {{ result.branch }}
              </div>
              <div class="text-micro text-ink-faint">
                branch
              </div>
            </div>
          </div>

          <div class="flex flex-wrap gap-2">
            <span
              v-for="t in result.tags"
              :key="t"
              class="badge bg-cream-100 text-ink-soft border border-cream-200"
            >#{{ t }}</span>
          </div>
        </div>

        <div class="card p-2 mb-6">
          <PlayableGame
            :game="result"
            color="#4C7A4F"
          />
        </div>

        <button
          class="btn-outline"
          @click="reset"
        >
          ↻ Grow another
        </button>
      </div>
    </div>
  </div>
</template>
