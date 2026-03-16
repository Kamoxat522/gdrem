<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { cases } from '../data/cases'
import TopicTag from '../components/TopicTag.vue'
import { TOPIC_TAGS } from '../types'

const router = useRouter()
const searchQuery = ref('')
const selectedTags = ref<string[]>([])

function toggleTag(tagId: string) {
  const idx = selectedTags.value.indexOf(tagId)
  if (idx >= 0) selectedTags.value.splice(idx, 1)
  else selectedTags.value.push(tagId)
}

const filteredCases = computed(() => {
  return cases.filter(c => {
    const matchesSearch = !searchQuery.value ||
      c.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      c.court.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      c.summary.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      c.parties.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesTags = selectedTags.value.length === 0 ||
      selectedTags.value.some(t => c.tags.includes(t))
    return matchesSearch && matchesTags
  })
})
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <h1 class="text-3xl font-bold text-gray-900 mb-6">Fälle</h1>

    <div class="mb-6 space-y-4">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Fälle durchsuchen..."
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

    <p class="text-sm text-gray-500 mb-4">{{ filteredCases.length }} Fälle gefunden</p>

    <div v-if="filteredCases.length === 0" class="text-center py-16 text-gray-500">
      <p class="text-lg">Keine Fälle gefunden.</p>
    </div>
    <div v-else class="overflow-x-auto border border-gray-200 rounded-lg">
      <table class="w-full text-sm text-left">
        <thead class="bg-gray-50 text-gray-600 uppercase text-xs tracking-wider">
          <tr>
            <th class="px-4 py-3 font-semibold">Gericht</th>
            <th class="px-4 py-3 font-semibold">Datum</th>
            <th class="px-4 py-3 font-semibold">Az.</th>
            <th class="px-4 py-3 font-semibold">Titel</th>
            <th class="px-4 py-3 font-semibold">Tags</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
          <tr
            v-for="c in filteredCases"
            :key="c.id"
            class="hover:bg-indigo-50 cursor-pointer transition-colors even:bg-gray-50/50"
            @click="router.push('/faelle/' + c.id)"
          >
            <td class="px-4 py-2.5 font-medium text-gray-700 whitespace-nowrap">{{ c.court }}</td>
            <td class="px-4 py-2.5 text-gray-500 whitespace-nowrap">{{ c.date }}</td>
            <td class="px-4 py-2.5 text-gray-500 whitespace-nowrap">{{ c.caseNumber || '—' }}</td>
            <td class="px-4 py-2.5 text-gray-900">{{ c.title }}</td>
            <td class="px-4 py-2.5">
              <div class="flex flex-wrap gap-1">
                <TopicTag v-for="tag in c.tags" :key="tag" :tag-id="tag" />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
