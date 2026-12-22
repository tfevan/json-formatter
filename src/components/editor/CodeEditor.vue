<script setup lang="ts">
import { computed, ref } from 'vue'

const LINE_HEIGHT = 24
const PADDING_TOP = 12

const props = withDefaults(
  defineProps<{
    modelValue: string
    label: string
    placeholder?: string
    readonly?: boolean
    errorLine?: number | null
  }>(),
  { placeholder: '', readonly: false, errorLine: null }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const textarea = ref<HTMLTextAreaElement | null>(null)
const scrollTop = ref(0)

const lineNumbers = computed(() => {
  const total = Math.max(1, props.modelValue.split('\n').length)
  return Array.from({ length: total }, (_, index) => index + 1).join('\n')
})

const highlightStyle = computed(() => ({
  top: `${PADDING_TOP + ((props.errorLine ?? 1) - 1) * LINE_HEIGHT - scrollTop.value}px`,
  height: `${LINE_HEIGHT}px`
}))

const onInput = (event: Event): void => {
  emit('update:modelValue', (event.target as HTMLTextAreaElement).value)
}

const revealLine = (line: number): void => {
  const element = textarea.value
  if (!element) return
  const top = PADDING_TOP + (line - 1) * LINE_HEIGHT
  const isVisible =
    top >= element.scrollTop && top + LINE_HEIGHT <= element.scrollTop + element.clientHeight
  if (!isVisible) element.scrollTop = Math.max(0, top - element.clientHeight / 2)
}

defineExpose({ revealLine })
</script>

<template>
  <div class="relative flex h-full overflow-hidden bg-surface-0 dark:bg-surface-900">
    <div
      v-if="errorLine"
      class="pointer-events-none absolute inset-x-0 border-y border-red-500/30 bg-red-500/10"
      :style="highlightStyle"
      aria-hidden="true"
    />
    <div
      class="shrink-0 overflow-hidden border-r border-surface-200 px-3 text-right text-surface-400 select-none dark:border-surface-800 dark:text-surface-500"
      aria-hidden="true"
    >
      <pre
        class="py-3 font-mono text-sm leading-6"
        :style="{ transform: `translateY(${-scrollTop}px)` }"
        >{{ lineNumbers }}</pre>
    </div>
    <textarea
      ref="textarea"
      :value="modelValue"
      :readonly="readonly"
      :placeholder="placeholder"
      :aria-label="label"
      wrap="off"
      spellcheck="false"
      autocomplete="off"
      autocapitalize="off"
      class="h-full min-w-0 flex-1 resize-none overflow-auto bg-transparent px-3 py-3 font-mono text-sm leading-6 whitespace-pre text-surface-800 outline-none placeholder:text-surface-400 dark:text-surface-100"
      @input="onInput"
      @scroll="scrollTop = ($event.target as HTMLTextAreaElement).scrollTop"
    />
  </div>
</template>
