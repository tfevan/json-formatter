import { onScopeDispose, ref } from 'vue'

export const useClipboard = (resetDelay = 1500) => {
  const copied = ref(false)
  let timer: ReturnType<typeof setTimeout> | undefined

  const copy = async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      return false
    }
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = false
    }, resetDelay)
    return true
  }

  onScopeDispose(() => clearTimeout(timer))

  return { copied, copy }
}
