import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useClipboard } from '@/composables/useClipboard'

describe('useClipboard', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('copies text and resets the copied flag after the delay', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    const { copied, copy } = useClipboard(1000)

    expect(await copy('hello')).toBe(true)
    expect(writeText).toHaveBeenCalledWith('hello')
    expect(copied.value).toBe(true)

    vi.advanceTimersByTime(1000)
    expect(copied.value).toBe(false)
  })

  it('returns false when the clipboard is not available', async () => {
    vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn().mockRejectedValue(new Error()) } })
    const { copied, copy } = useClipboard()

    expect(await copy('hello')).toBe(false)
    expect(copied.value).toBe(false)
  })
})
