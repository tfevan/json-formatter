import { computed, onScopeDispose, ref, watch } from 'vue'
import type { IndentOption, TransformMode, ValidationState } from '@/types/json'
import { readTextFile } from '@/utils/file'
import { transformJson, validateJson } from '@/utils/json'
import { SAMPLE_JSON } from '@/utils/sample'
import { byteLength, countLines } from '@/utils/text'

const VALIDATION_DELAY = 250

export const useJsonFormatter = () => {
  const input = ref('')
  const output = ref('')
  const indent = ref<IndentOption>(2)
  const sortKeys = ref(false)
  const notice = ref<string | null>(null)
  const validation = ref<ValidationState>({ status: 'empty' })

  let timer: ReturnType<typeof setTimeout> | undefined

  watch(input, (value) => {
    clearTimeout(timer)
    notice.value = null
    if (value.trim() === '') {
      validation.value = { status: 'empty' }
      return
    }
    timer = setTimeout(() => {
      validation.value = validateJson(value)
    }, VALIDATION_DELAY)
  })

  onScopeDispose(() => clearTimeout(timer))

  const errorLine = computed(() =>
    validation.value.status === 'invalid' ? validation.value.error.line : null
  )
  const inputBytes = computed(() => byteLength(input.value))
  const inputLines = computed(() => countLines(input.value))

  const run = (mode: TransformMode): boolean => {
    clearTimeout(timer)
    if (input.value.trim() === '') {
      validation.value = { status: 'empty' }
      return false
    }
    const result = transformJson(input.value, {
      mode,
      indent: indent.value,
      sortKeys: sortKeys.value
    })
    if (!result.ok) {
      validation.value = { status: 'invalid', error: result.error }
      return false
    }
    output.value = result.output
    validation.value = { status: 'valid' }
    return true
  }

  const format = (): boolean => run('format')
  const minify = (): boolean => run('minify')

  const clear = (): void => {
    input.value = ''
    output.value = ''
  }

  const loadSample = (): void => {
    input.value = SAMPLE_JSON
    output.value = ''
    format()
  }

  const loadFile = async (file: File): Promise<void> => {
    try {
      input.value = await readTextFile(file)
      output.value = ''
      notice.value = null
      format()
    } catch (error) {
      notice.value = error instanceof Error ? error.message : 'Could not read the file'
    }
  }

  const useOutputAsInput = (): void => {
    input.value = output.value
  }

  return {
    input,
    output,
    indent,
    sortKeys,
    notice,
    validation,
    errorLine,
    inputBytes,
    inputLines,
    format,
    minify,
    clear,
    loadSample,
    loadFile,
    useOutputAsInput
  }
}
