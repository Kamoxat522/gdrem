<script setup lang="ts">
import AppNav from './components/AppNav.vue'
import ParagraphDetail from './components/ParagraphDetail.vue'
import { ref, provide } from 'vue'
import type { Paragraph } from './types'

const selectedParagraph = ref<Paragraph | null>(null)
const showParagraphPanel = ref(false)

function openParagraph(p: Paragraph) {
  selectedParagraph.value = p
  showParagraphPanel.value = true
}

function closeParagraphPanel() {
  showParagraphPanel.value = false
  selectedParagraph.value = null
}

provide('openParagraph', openParagraph)
</script>

<template>
  <div class="min-h-screen bg-gray-50 text-gray-900">
    <AppNav />
    <div class="flex">
      <main
        class="flex-1 transition-all duration-300"
        :class="showParagraphPanel ? 'mr-[35%]' : ''"
      >
        <router-view />
      </main>
      <ParagraphDetail
        v-if="showParagraphPanel && selectedParagraph"
        :paragraph="selectedParagraph"
        class="fixed right-0 top-16 bottom-0 w-[35%] border-l border-gray-200 bg-white shadow-lg overflow-y-auto z-40"
        @close="closeParagraphPanel"
      />
    </div>
  </div>
</template>
