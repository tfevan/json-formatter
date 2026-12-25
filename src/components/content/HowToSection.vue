<script setup lang="ts">
const steps = [
  {
    title: 'Paste or upload',
    text: 'Paste JSON into the input editor, drag a .json file onto it, or use the Upload button.'
  },
  {
    title: 'Format, minify or validate',
    text: 'Click Format or press Ctrl+Enter. Invalid JSON is marked with the exact line and column of the problem.'
  },
  {
    title: 'Copy or download',
    text: 'Copy the result, download it as formatted.json, or send it back to the input to keep editing.'
  }
]
</script>

<template>
  <section aria-labelledby="how-to-heading">
    <h2 id="how-to-heading" class="text-xl font-semibold text-surface-900 dark:text-surface-0">
      How to format and validate JSON online
    </h2>
    <ol class="mt-4 grid gap-4 sm:grid-cols-3">
      <li
        v-for="(step, index) in steps"
        :key="step.title"
        class="rounded-xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900"
      >
        <span
          class="flex size-8 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-800 dark:bg-primary-950 dark:text-primary-300"
        >
          {{ index + 1 }}
        </span>
        <h3 class="mt-3 font-medium text-surface-900 dark:text-surface-0">{{ step.title }}</h3>
        <p class="mt-1 text-sm leading-6 text-surface-600 dark:text-surface-300">
          {{ step.text }}
        </p>
      </li>
    </ol>
  </section>
</template>
