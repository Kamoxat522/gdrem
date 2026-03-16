<script setup lang="ts">
import type { LectureSection } from '../types'

defineProps<{
  sections: LectureSection[]
  activeSection?: string
}>()
</script>

<template>
  <nav class="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2">
    <h2 class="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Inhaltsverzeichnis</h2>
    <ul class="space-y-1">
      <li v-for="section in sections" :key="section.id">
        <a
          :href="'#' + section.id"
          class="block px-2 py-1.5 text-sm rounded transition-colors"
          :class="activeSection === section.id
            ? 'bg-indigo-100 text-indigo-700 font-medium'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'"
        >
          <span class="text-xs text-gray-400 mr-1">{{ section.topicNumber }}.</span>
          {{ section.title }}
        </a>
        <ul v-if="section.subsections.length" class="ml-4 space-y-0.5 mt-0.5">
          <li v-for="sub in section.subsections" :key="sub.id">
            <a
              :href="'#' + sub.id"
              class="block px-2 py-1 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded"
            >
              {{ sub.title }}
            </a>
          </li>
        </ul>
      </li>
    </ul>
  </nav>
</template>
