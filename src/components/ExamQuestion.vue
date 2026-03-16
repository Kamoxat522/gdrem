<script setup lang="ts">
import { ref } from 'vue'
import type { ConsolidatedExamQuestion } from '../types'
import TopicTag from './TopicTag.vue'
import ParagraphRef from './ParagraphRef.vue'

defineProps<{
  question: ConsolidatedExamQuestion
}>()

const expanded = ref(false)
</script>

<template>
  <div class="bg-white rounded-lg border border-gray-200 overflow-hidden">
    <div
      class="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
      @click="expanded = !expanded"
    >
      <div class="flex items-start justify-between">
        <div class="flex-1">
          <div class="flex items-center gap-2 mb-1 flex-wrap">
            <span
              v-for="source in question.sources"
              :key="source"
              class="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded"
            >
              {{ source }}
            </span>
            <span
              v-if="question.sources.length > 1"
              class="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded"
            >
              {{ question.sources.length }}× geprüft
            </span>
            <span
              class="text-xs font-bold px-2 py-0.5 rounded"
              :class="question.frequency >= 50
                ? 'bg-red-100 text-red-700'
                : question.frequency >= 25
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-green-100 text-green-700'"
            >
              {{ question.frequency }}%
            </span>
          </div>
          <h3 class="text-base font-medium text-gray-900 mb-2">{{ question.question }}</h3>
          <div class="flex flex-wrap gap-1">
            <TopicTag v-for="tag in question.tags" :key="tag" :tag-id="tag" />
          </div>
        </div>
        <svg
          class="w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ml-2"
          :class="expanded ? 'rotate-180' : ''"
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
    <div v-if="expanded" class="px-4 pb-4 border-t border-gray-100 pt-3">
      <div class="prose prose-sm max-w-none text-gray-700 whitespace-pre-line">
        {{ question.solution }}
      </div>
      <div v-if="question.relatedParagraphs.length" class="mt-3 pt-3 border-t border-gray-100">
        <span class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Relevante Paragraphen:</span>
        <div class="flex flex-wrap gap-1.5 mt-1.5">
          <ParagraphRef
            v-for="pId in question.relatedParagraphs"
            :key="pId"
            :paragraph-id="pId"
          />
        </div>
      </div>
    </div>
  </div>
</template>
