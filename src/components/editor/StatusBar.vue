<script setup lang="ts">
import { computed } from 'vue'
import type { ValidationState } from '@/types/json'
import { formatBytes } from '@/utils/text'

const props = defineProps<{
  validation: ValidationState
  bytes: number
  lines: number
  notice: string | null
}>()

const badge = computed(() => {
  switch (props.validation.status) {
    case 'valid':
      return {
        label: 'Valid JSON',
        classes: 'bg-primary-100 text-primary-800 dark:bg-primary-950 dark:text-primary-300'
      }
    case 'invalid':
      return {
        label: 'Invalid JSON',
        classes: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
      }
    default:
      return {
        label: 'Waiting for input',
        classes: 'bg-surface-100 text-surface-600 dark:bg-surface-800 dark:text-surface-300'
      }
  }
})
</script>

<template>
  <div
    class="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-surface-200 bg-surface-0 px-4 py-3 text-sm shadow-sm dark:border-surface-800 dark:bg-surface-900"
    role="status"
    aria-live="polite"
  >
    <span class="rounded-full px-2.5 py-0.5 text-xs font-semibold" :class="badge.classes">
      {{ badge.label }}
    </span>

    <p v-if="validation.status === 'invalid'" class="text-red-700 dark:text-red-300">
      {{ validation.error.message }}
      <span class="text-surface-500 dark:text-surface-400">
        (line {{ validation.error.line }}, column {{ validation.error.column }})
      </span>
    </p>
    <p v-else-if="notice" class="text-red-700 dark:text-red-300">{{ notice }}</p>

    <p class="ml-auto text-surface-500 dark:text-surface-400">
      {{ lines }} {{ lines === 1 ? 'line' : 'lines' }} · {{ formatBytes(bytes) }}
    </p>
  </div>
</template>
