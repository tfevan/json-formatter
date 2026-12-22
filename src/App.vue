<script setup lang="ts">
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
</script>

<template>
  <div
    class="flex min-h-screen flex-col bg-surface-50 text-surface-700 dark:bg-surface-950 dark:text-surface-200"
  >
    <AppHeader />

    <main class="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
      <section
        class="flex flex-col items-center gap-3 rounded-xl border border-dashed border-surface-300 bg-surface-0 p-12 text-center dark:border-surface-700 dark:bg-surface-900"
      >
        <h2 class="text-xl font-semibold text-surface-900 dark:text-surface-0">
          JSON Formatter &amp; Validator
        </h2>
        <p class="max-w-md text-surface-500 dark:text-surface-400">
          Project foundation is ready. The editor and tools arrive in the next step.
        </p>
      </section>
    </main>

    <AppFooter />
  </div>
</template>
