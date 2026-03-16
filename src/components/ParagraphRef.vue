<script setup lang="ts">
import { computed, inject } from 'vue'
import { paragraphs } from '../data/paragraphs'
import type { Paragraph } from '../types'

const props = defineProps<{
  paragraphId: string
}>()

const openParagraph = inject<(p: Paragraph) => void>('openParagraph')

const paragraph = computed(() => paragraphs.find(p => p.id === props.paragraphId))

function handleClick() {
  if (paragraph.value && openParagraph) {
    openParagraph(paragraph.value)
  }
}
</script>

<template>
  <button
    class="inline-flex items-center text-sm font-medium text-indigo-700 cursor-pointer rounded px-1.5 py-0.5 hover:bg-indigo-100 transition-colors"
    @click.stop="handleClick"
  >
    {{ paragraph ? paragraph.section : paragraphId }}
  </button>
</template>
