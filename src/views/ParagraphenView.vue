<script setup lang="ts">
import { ref, computed, inject } from 'vue'
import { paragraphs } from '../data/paragraphs'
import TopicTag from '../components/TopicTag.vue'
import { TOPIC_TAGS } from '../types'
import type { Paragraph } from '../types'

const searchQuery = ref('')
const selectedTags = ref<string[]>([])
const openParagraph = inject<(p: Paragraph) => void>('openParagraph')

function toggleTag(tagId: string) {
  const idx = selectedTags.value.indexOf(tagId)
  if (idx >= 0) selectedTags.value.splice(idx, 1)
  else selectedTags.value.push(tagId)
}

const filteredParagraphs = computed(() => {
  return paragraphs.filter(p => {
    const matchesSearch = !searchQuery.value ||
      p.section.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      p.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      p.summary.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      p.law.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesTags = selectedTags.value.length === 0 ||
      selectedTags.value.some(t => p.tags.includes(t))
    return matchesSearch && matchesTags
  })
})
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <h1 class="text-3xl font-bold text-gray-900 mb-6">Paragraphen</h1>

    <div class="mb-6 space-y-4">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Paragraphen durchsuchen..."
        class="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
      />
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

    <p class="text-sm text-gray-500 mb-4">{{ filteredParagraphs.length }} Paragraphen gefunden</p>

    <div v-if="filteredParagraphs.length === 0" class="text-center py-16 text-gray-500">
      <p class="text-lg">Keine Paragraphen gefunden.</p>
    </div>
    <div v-else class="overflow-x-auto border border-gray-200 rounded-lg">
      <table class="w-full text-sm text-left">
        <thead class="bg-gray-50 text-gray-600 uppercase text-xs tracking-wider">
          <tr>
            <th class="px-4 py-3 font-semibold">§</th>
            <th class="px-4 py-3 font-semibold">Titel</th>
            <th class="px-4 py-3 font-semibold">Gesetz</th>
            <th class="px-4 py-3 font-semibold">Tags</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
          <tr
            v-for="p in filteredParagraphs"
            :key="p.id"
            class="hover:bg-indigo-50 cursor-pointer transition-colors even:bg-gray-50/50"
            @click="openParagraph?.(p)"
          >
            <td class="px-4 py-2.5 font-medium text-indigo-700 whitespace-nowrap">{{ p.section }}</td>
            <td class="px-4 py-2.5 text-gray-900">{{ p.title }}</td>
            <td class="px-4 py-2.5 text-gray-500 whitespace-nowrap">{{ p.law }}</td>
            <td class="px-4 py-2.5">
              <div class="flex flex-wrap gap-1">
                <TopicTag v-for="tag in p.tags" :key="tag" :tag-id="tag" />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
