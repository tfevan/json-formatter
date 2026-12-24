import { beforeEach, describe, expect, it, vi } from 'vitest'

describe('useDarkMode', () => {
  beforeEach(() => {
    vi.resetModules()
    localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  it('starts from the class already set on the document', async () => {
    document.documentElement.classList.add('dark')
    const { useDarkMode } = await import('@/composables/useDarkMode')
    expect(useDarkMode().isDark.value).toBe(true)
  })

  it('toggles the class and stores the choice', async () => {
    const { useDarkMode } = await import('@/composables/useDarkMode')
    const { isDark, toggleDarkMode } = useDarkMode()

    toggleDarkMode()
    expect(isDark.value).toBe(true)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(localStorage.getItem('json-theme')).toBe('dark')

    toggleDarkMode()
    expect(isDark.value).toBe(false)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(localStorage.getItem('json-theme')).toBe('light')
  })
})
