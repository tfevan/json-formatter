<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <section
    class="flex h-96 min-h-0 flex-col overflow-hidden rounded-xl border border-surface-200 bg-surface-0 shadow-sm lg:h-136 dark:border-surface-800 dark:bg-surface-900"
  >
    <header
      class="flex min-h-12 items-center justify-between gap-2 border-b border-surface-200 px-4 py-2 dark:border-surface-800"
    >
      <h2 class="text-sm font-semibold text-surface-900 dark:text-surface-0">{{ title }}</h2>
      <div class="flex items-center gap-2">
        <slot name="actions" />
      </div>
    </header>
    <div class="relative min-h-0 flex-1">
      <slot />
    </div>
  </section>
</template>
