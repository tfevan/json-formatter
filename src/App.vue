<script setup lang="ts">
import JsonWorkspace from '@/components/editor/JsonWorkspace.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
</script>

<template>
  <div
    class="flex min-h-screen flex-col bg-surface-50 text-surface-700 dark:bg-surface-950 dark:text-surface-200"
  >
    <AppHeader />

    <main class="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
      <JsonWorkspace />
    </main>

    <AppFooter />
  </div>
</template>
