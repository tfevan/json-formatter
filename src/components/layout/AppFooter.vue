<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-surface-200 dark:border-surface-800">
    <div
      class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-surface-500 sm:flex-row sm:px-6 dark:text-surface-400"
    >
      <p>
        &copy; {{ currentYear }}
        <a
          href="https://talhaf.com"
          target="_blank"
          rel="noopener noreferrer"
          class="font-medium text-surface-700 underline-offset-4 hover:text-primary-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 dark:text-surface-200 dark:hover:text-primary-400"
        >
          Talha Faisal
        </a>
        . Released under the MIT License.
      </p>
      <p>Your JSON never leaves your browser.</p>
    </div>
  </footer>
</template>
