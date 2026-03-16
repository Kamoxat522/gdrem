<script setup lang="ts">
import { ref, onMounted, onUnmounted, inject } from 'vue'
import TableOfContents from '../components/TableOfContents.vue'
import { lectures } from '../data/lectures'
import type { Paragraph } from '../types'
import { resolveParagraphRef } from '../utils/paragraphResolver'

const activeSection = ref('')
const openParagraph = inject<(p: Paragraph) => void>('openParagraph')

function handleContentClick(event: MouseEvent) {
  const target = event.target as HTMLElement
  if (target.classList.contains('paragraph-ref')) {
    const text = target.textContent?.trim()
    if (text) {
      const p = resolveParagraphRef(text)
      if (p && openParagraph) openParagraph(p)
    }
  }
}

function updateActiveSection() {
  for (const section of lectures) {
    const el = document.getElementById(section.id)
    if (el) {
      const rect = el.getBoundingClientRect()
      if (rect.top <= 100) {
        activeSection.value = section.id
      }
    }
  }
}

onMounted(() => window.addEventListener('scroll', updateActiveSection))
onUnmounted(() => window.removeEventListener('scroll', updateActiveSection))
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="flex gap-8">
      <aside class="hidden lg:block w-64 flex-shrink-0">
        <TableOfContents :sections="lectures" :active-section="activeSection" />
      </aside>
      <div class="flex-1 min-w-0" @click="handleContentClick">
        <h1 class="text-3xl font-bold text-gray-900 mb-8">Vorlesungsinhalt</h1>
        <div v-if="lectures.length === 0" class="text-center py-16 text-gray-500">
          <p class="text-lg">Inhalte werden geladen...</p>
          <p class="text-sm mt-2">Die Vorlesungsinhalte werden noch vorbereitet.</p>
        </div>
        <div v-for="section in lectures" :key="section.id" :id="section.id" class="mb-12">
          <h2 class="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">
            <span class="text-indigo-600 mr-2">{{ section.topicNumber }}.</span>
            {{ section.title }}
          </h2>
          <div class="prose prose-lg max-w-none" v-html="section.content"></div>
          <div v-for="sub in section.subsections" :key="sub.id" :id="sub.id" class="mt-6">
            <h3 class="text-xl font-semibold text-gray-800 mb-3">{{ sub.title }}</h3>
            <div class="prose max-w-none" v-html="sub.content"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
