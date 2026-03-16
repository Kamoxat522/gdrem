<script setup lang="ts">
import { computed } from 'vue'
import { getTagByID } from '../types'

const props = defineProps<{
  tagId: string
  clickable?: boolean
}>()

defineEmits<{
  click: [tagId: string]
}>()

const tag = computed(() => getTagByID(props.tagId))
</script>

<template>
  <span
    v-if="tag"
    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap"
    :class="clickable ? 'cursor-pointer hover:opacity-80' : ''"
    :style="{
      backgroundColor: tag.color + '18',
      color: tag.color,
      borderColor: tag.color + '40',
    }"
    @click="clickable && $emit('click', tagId)"
  >
    {{ tag.label }}
  </span>
</template>
