<script setup lang="ts">
import { computed, ref } from 'vue'
import { highlightJson } from '@/utils/jsonHighlight'

const LINE_HEIGHT = 24
const PADDING_TOP = 12
const HIGHLIGHT_LIMIT = 300_000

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
const scrollLeft = ref(0)

const lineNumbers = computed(() => {
  const total = Math.max(1, props.modelValue.split('\n').length)
  return Array.from({ length: total }, (_, index) => index + 1).join('\n')
})

// Very large text skips colouring so typing stays responsive.
const highlighted = computed(() =>
  props.modelValue.length <= HIGHLIGHT_LIMIT ? highlightJson(props.modelValue) + '\n' : null
)

const highlightStyle = computed(() => ({
  top: `${PADDING_TOP + ((props.errorLine ?? 1) - 1) * LINE_HEIGHT - scrollTop.value}px`,
  height: `${LINE_HEIGHT}px`
}))

const onScroll = (event: Event): void => {
  const target = event.target as HTMLTextAreaElement
  scrollTop.value = target.scrollTop
  scrollLeft.value = target.scrollLeft
}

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
    <div class="relative h-full min-w-0 flex-1 overflow-hidden">
      <!-- eslint-disable vue/no-v-html -- highlightJson escapes all text before wrapping tokens -->
      <pre
        v-if="highlighted !== null"
        class="pointer-events-none absolute top-0 left-0 m-0 px-3 py-3 font-mono text-sm leading-6 whitespace-pre [font-variant-ligatures:none] [tab-size:4]"
        :style="{ transform: `translate(${-scrollLeft}px, ${-scrollTop}px)` }"
        aria-hidden="true"
        v-html="highlighted"
      />
      <!-- eslint-enable vue/no-v-html -->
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
        class="relative h-full w-full resize-none overflow-auto bg-transparent px-3 py-3 font-mono text-sm leading-6 whitespace-pre outline-none selection:bg-primary-500/30 placeholder:text-surface-400 [font-variant-ligatures:none] [tab-size:4]"
        :class="
          highlighted !== null
            ? 'text-transparent caret-surface-800 dark:caret-surface-100'
            : 'text-surface-800 dark:text-surface-100'
        "
        @input="onInput"
        @scroll="onScroll"
      />
    </div>
  </div>
</template>
