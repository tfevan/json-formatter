<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-surface-200 dark:border-surface-800">
    <div
      class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-surface-500 sm:flex-row sm:px-6 dark:text-surface-400"
    >
      <p>&copy; {{ currentYear }} Talha Faisal. Released under the MIT License.</p>
      <p>Your JSON never leaves your browser.</p>
    </div>
  </footer>
</template>
