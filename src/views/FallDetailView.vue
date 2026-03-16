<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { cases } from '../data/cases'
import TopicTag from '../components/TopicTag.vue'
import ParagraphRef from '../components/ParagraphRef.vue'

const route = useRoute()
const legalCase = computed(() => cases.find(c => c.id === route.params.id))
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <router-link to="/faelle" class="text-indigo-600 hover:text-indigo-800 text-sm mb-4 inline-flex items-center gap-1">
      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      Zurück zur Übersicht
    </router-link>

    <div v-if="!legalCase" class="text-center py-16 text-gray-500">
      <p class="text-lg">Fall nicht gefunden.</p>
    </div>

    <article v-else>
      <header class="mb-8">
        <div class="flex items-center gap-2 text-sm text-gray-500 mb-2">
          <span class="font-medium text-gray-700">{{ legalCase.court }}</span>
          <span>&middot;</span>
          <span>{{ legalCase.date }}</span>
          <span v-if="legalCase.caseNumber">&middot;</span>
          <span v-if="legalCase.caseNumber">{{ legalCase.caseNumber }}</span>
        </div>
        <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ legalCase.title }}</h1>
        <p v-if="legalCase.parties" class="text-gray-500 italic mb-4">{{ legalCase.parties }}</p>
        <div class="flex flex-wrap gap-1.5">
          <TopicTag v-for="tag in legalCase.tags" :key="tag" :tag-id="tag" />
        </div>
      </header>

      <div class="prose prose-lg max-w-none text-gray-700 mb-8" v-html="legalCase.fullText || legalCase.summary">
      </div>

      <div v-if="legalCase.relatedParagraphs.length" class="border-t border-gray-200 pt-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-3">Relevante Paragraphen</h2>
        <div class="flex flex-wrap gap-2">
          <ParagraphRef
            v-for="pId in legalCase.relatedParagraphs"
            :key="pId"
            :paragraph-id="pId"
          />
        </div>
      </div>
    </article>
  </div>
</template>
