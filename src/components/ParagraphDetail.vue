<script setup lang="ts">
import type { Paragraph } from '../types'
import TopicTag from './TopicTag.vue'

defineProps<{
  paragraph: Paragraph
}>()

defineEmits<{
  close: []
}>()
</script>

<template>
  <aside class="p-6">
    <div class="flex items-start justify-between mb-4">
      <div>
        <span class="text-lg font-bold text-indigo-700">{{ paragraph.section }}</span>
        <span class="text-sm text-gray-500 ml-2">{{ paragraph.law }}</span>
      </div>
      <button
        @click="$emit('close')"
        class="p-1 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
    <h2 class="text-xl font-semibold text-gray-900 mb-3">{{ paragraph.title }}</h2>
    <div class="flex flex-wrap gap-1.5 mb-4">
      <TopicTag v-for="tag in paragraph.tags" :key="tag" :tag-id="tag" />
    </div>
    <div class="prose prose-sm max-w-none text-gray-700">
      <p>{{ paragraph.summary }}</p>
    </div>
    <div v-if="paragraph.relatedCases.length" class="mt-6 pt-4 border-t border-gray-200">
      <h3 class="text-sm font-semibold text-gray-900 mb-2">Verwandte Fälle</h3>
      <ul class="space-y-1">
        <li v-for="caseId in paragraph.relatedCases" :key="caseId">
          <router-link
            :to="'/faelle/' + caseId"
            class="text-sm text-indigo-600 hover:text-indigo-800 hover:underline"
          >
            {{ caseId }}
          </router-link>
        </li>
      </ul>
    </div>
  </aside>
</template>
