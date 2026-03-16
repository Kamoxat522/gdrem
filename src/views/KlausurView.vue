<script setup lang="ts">
import { ref, computed } from 'vue'
import { consolidatedExamQuestions } from '../data/exams'
import ExamQuestion from '../components/ExamQuestion.vue'
import TopicTag from '../components/TopicTag.vue'
import { TOPIC_TAGS } from '../types'

const searchQuery = ref('')
const selectedTags = ref<string[]>([])
const sortBy = ref<'frequency' | 'source'>('frequency')

function toggleTag(tagId: string) {
  const idx = selectedTags.value.indexOf(tagId)
  if (idx >= 0) selectedTags.value.splice(idx, 1)
  else selectedTags.value.push(tagId)
}

const filteredQuestions = computed(() => {
  const filtered = consolidatedExamQuestions.filter(q => {
    const query = searchQuery.value.toLowerCase()
    const matchesSearch = !query ||
      q.question.toLowerCase().includes(query) ||
      q.topic.toLowerCase().includes(query) ||
      q.sources.some(s => s.toLowerCase().includes(query))
    const matchesTags = selectedTags.value.length === 0 ||
      selectedTags.value.some(t => q.tags.includes(t))
    return matchesSearch && matchesTags
  })
  if (sortBy.value === 'frequency') {
    return [...filtered].sort((a, b) => b.frequency - a.frequency)
  }
  return [...filtered].sort((a, b) => a.sources[0].localeCompare(b.sources[0]))
})
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <h1 class="text-3xl font-bold text-gray-900 mb-2">Klausurvorbereitung</h1>
    <p class="text-gray-600 mb-6">
      {{ consolidatedExamQuestions.length }} Themen aus 7 Klausuren/Gedächtnisprotokollen, konsolidiert nach Häufigkeit.
      <span class="text-sm text-gray-500">Format: 90 Punkte, ~8 Aufgaben, 90 Minuten, Gesetzestexte erlaubt (BGB, IT- &amp; Computerrecht).</span>
    </p>

    <div class="mb-6 space-y-4">
      <div class="flex gap-4 items-center">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Themen durchsuchen..."
          class="flex-1 max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        />
        <select
          v-model="sortBy"
          class="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
        >
          <option value="frequency">Nach Häufigkeit</option>
          <option value="source">Nach Quelle</option>
        </select>
      </div>
      <div class="flex flex-wrap gap-1.5">
        <TopicTag
          v-for="tag in TOPIC_TAGS"
          :key="tag.id"
          :tag-id="tag.id"
          :clickable="true"
          :class="selectedTags.includes(tag.id) ? 'ring-2 ring-offset-1' : 'opacity-60'"
          @click="toggleTag(tag.id)"
        />
      </div>
    </div>

    <p class="text-sm text-gray-500 mb-4">{{ filteredQuestions.length }} Themen gefunden</p>

    <div v-if="filteredQuestions.length === 0" class="text-center py-16 text-gray-500">
      <p class="text-lg">Keine Themen gefunden.</p>
    </div>
    <div v-else class="space-y-4">
      <ExamQuestion v-for="q in filteredQuestions" :key="q.id" :question="q" />
    </div>
  </div>
</template>
