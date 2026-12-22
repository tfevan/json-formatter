import { ref } from 'vue'

const STORAGE_KEY = 'json-theme'
const DARK_CLASS = 'dark'

const isDark = ref<boolean>(document.documentElement.classList.contains(DARK_CLASS))

const applyTheme = (dark: boolean): void => {
  isDark.value = dark
  document.documentElement.classList.toggle(DARK_CLASS, dark)
  try {
    localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this session.
  }
}

export const useDarkMode = () => {
  const toggleDarkMode = (): void => {
    applyTheme(!isDark.value)
  }

  return { isDark, toggleDarkMode }
}
