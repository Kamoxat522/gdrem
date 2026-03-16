<script setup lang="ts">
import type { LegalCase } from '../types'
import TopicTag from './TopicTag.vue'

defineProps<{
  legalCase: LegalCase
}>()
</script>

<template>
  <router-link
    :to="'/faelle/' + legalCase.id"
    class="block bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
  >
    <div class="flex items-center gap-2 mb-2 text-sm text-gray-500">
      <span class="font-medium text-gray-700">{{ legalCase.court }}</span>
      <span>&middot;</span>
      <span>{{ legalCase.date }}</span>
      <span v-if="legalCase.caseNumber">&middot;</span>
      <span v-if="legalCase.caseNumber">{{ legalCase.caseNumber }}</span>
    </div>
    <h3 class="text-base font-medium text-gray-900 mb-1">{{ legalCase.title }}</h3>
    <p v-if="legalCase.parties" class="text-sm text-gray-500 mb-2 italic">{{ legalCase.parties }}</p>
    <p class="text-sm text-gray-600 mb-3 line-clamp-3">{{ legalCase.summary }}</p>
    <div class="flex flex-wrap gap-1">
      <TopicTag v-for="tag in legalCase.tags" :key="tag" :tag-id="tag" />
    </div>
  </router-link>
</template>
