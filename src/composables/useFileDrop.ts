import { ref } from 'vue'

export const useFileDrop = (onFile: (file: File) => void) => {
  const isDragging = ref(false)

  const onDragOver = (event: DragEvent): void => {
    if (event.dataTransfer?.types.includes('Files')) isDragging.value = true
  }

  const onDragLeave = (event: DragEvent): void => {
    const current = event.currentTarget as HTMLElement
    if (!current.contains(event.relatedTarget as Node | null)) isDragging.value = false
  }

  const onDrop = (event: DragEvent): void => {
    isDragging.value = false
    const file = event.dataTransfer?.files[0]
    if (file) onFile(file)
  }

  return { isDragging, onDragOver, onDragLeave, onDrop }
}
