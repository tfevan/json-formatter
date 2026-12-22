<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '@/components/common/BaseButton.vue'
import type { IndentOption } from '@/types/json'

const indent = defineModel<IndentOption>('indent', { required: true })
const sortKeys = defineModel<boolean>('sortKeys', { required: true })

const emit = defineEmits<{
  format: []
  minify: []
  sample: []
  clear: []
  upload: [file: File]
}>()

const fileInput = ref<HTMLInputElement | null>(null)

const indentOptions: { value: string; label: string }[] = [
  { value: '2', label: '2 spaces' },
  { value: '4', label: '4 spaces' },
  { value: 'tab', label: 'Tab' }
]

const onIndentChange = (event: Event): void => {
  const value = (event.target as HTMLSelectElement).value
  indent.value = value === 'tab' ? 'tab' : (Number(value) as 2 | 4)
}

const onFileChange = (event: Event): void => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) emit('upload', file)
  target.value = ''
}
</script>

<template>
  <div
    class="flex flex-wrap items-center gap-2 rounded-xl border border-surface-200 bg-surface-0 p-3 shadow-sm dark:border-surface-800 dark:bg-surface-900"
    role="toolbar"
    aria-label="JSON tools"
  >
    <BaseButton variant="primary" title="Format (Ctrl+Enter)" @click="emit('format')">
      Format
    </BaseButton>
    <BaseButton @click="emit('minify')">Minify</BaseButton>

    <label class="ml-1 flex items-center gap-2 text-sm text-surface-600 dark:text-surface-300">
      <span>Indent</span>
      <select
        :value="String(indent)"
        class="h-9 rounded-lg border border-surface-300 bg-surface-0 px-2 text-sm text-surface-700 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-200"
        @change="onIndentChange"
      >
        <option v-for="option in indentOptions" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
    </label>

    <label
      class="flex cursor-pointer items-center gap-2 text-sm text-surface-600 dark:text-surface-300"
    >
      <input v-model="sortKeys" type="checkbox" class="size-4 accent-primary-600" />
      Sort keys
    </label>

    <div class="ml-auto flex flex-wrap items-center gap-2">
      <BaseButton variant="ghost" @click="emit('sample')">Sample</BaseButton>
      <BaseButton @click="fileInput?.click()">Upload</BaseButton>
      <BaseButton variant="ghost" @click="emit('clear')">Clear</BaseButton>
      <input
        ref="fileInput"
        type="file"
        accept=".json,application/json,text/plain"
        class="hidden"
        @change="onFileChange"
      />
    </div>
  </div>
</template>
