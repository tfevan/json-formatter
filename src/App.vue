<script setup lang="ts">
import FaqSection from '@/components/content/FaqSection.vue'
import HowToSection from '@/components/content/HowToSection.vue'
import JsonWorkspace from '@/components/editor/JsonWorkspace.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
</script>

<template>
  <div
    class="flex min-h-screen flex-col bg-surface-50 text-surface-700 dark:bg-surface-950 dark:text-surface-200"
  >
    <AppHeader />

    <main class="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-12 px-4 py-6 sm:px-6">
      <div>
        <h1 class="text-2xl font-bold text-surface-900 sm:text-3xl dark:text-surface-0">
          JSON Formatter &amp; Validator
        </h1>
        <p class="mt-2 max-w-3xl text-surface-600 dark:text-surface-300">
          Beautify, minify and validate JSON online. Errors show the exact line and column, and
          everything runs in your browser, so your data stays private.
        </p>
      </div>

      <JsonWorkspace />
      <HowToSection />
      <FaqSection />
    </main>

    <AppFooter />
  </div>
</template>
