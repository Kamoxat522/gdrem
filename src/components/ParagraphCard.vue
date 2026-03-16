<script setup lang="ts">
import type { Paragraph } from '../types'
import TopicTag from './TopicTag.vue'
import { inject } from 'vue'

defineProps<{
  paragraph: Paragraph
}>()

const openParagraph = inject<(p: Paragraph) => void>('openParagraph')
</script>

<template>
  <div
    class="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
    @click="openParagraph?.(paragraph)"
  >
    <div class="flex items-start justify-between mb-2">
      <div>
        <span class="text-sm font-semibold text-indigo-700">{{ paragraph.section }}</span>
        <span class="text-sm text-gray-500 ml-2">{{ paragraph.law }}</span>
      </div>
    </div>
    <h3 class="text-base font-medium text-gray-900 mb-1">{{ paragraph.title }}</h3>
    <p class="text-sm text-gray-600 mb-3 line-clamp-2">{{ paragraph.summary }}</p>
    <div class="flex flex-wrap gap-1">
      <TopicTag v-for="tag in paragraph.tags" :key="tag" :tag-id="tag" />
    </div>
  </div>
</template>
