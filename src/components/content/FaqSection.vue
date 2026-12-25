<script setup lang="ts">
import { FAQ_ITEMS } from '@/data/faq'
</script>

<template>
  <section aria-labelledby="faq-heading">
    <h2 id="faq-heading" class="text-xl font-semibold text-surface-900 dark:text-surface-0">
      Frequently asked questions
    </h2>
    <div
      class="mt-4 divide-y divide-surface-200 overflow-hidden rounded-xl border border-surface-200 bg-surface-0 dark:divide-surface-800 dark:border-surface-800 dark:bg-surface-900"
    >
      <details v-for="item in FAQ_ITEMS" :key="item.question" class="group px-4 py-3">
        <summary
          class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-surface-800 dark:text-surface-100"
        >
          {{ item.question }}
          <span
            class="text-surface-400 transition-transform group-open:rotate-45"
            aria-hidden="true"
          >
            +
          </span>
        </summary>
        <p class="mt-2 text-sm leading-6 text-surface-600 dark:text-surface-300">
          {{ item.answer }}
        </p>
      </details>
    </div>
  </section>
</template>
