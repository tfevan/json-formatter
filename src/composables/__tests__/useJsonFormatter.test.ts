import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { useJsonFormatter } from '@/composables/useJsonFormatter'

describe('useJsonFormatter', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('starts empty', () => {
    const formatter = useJsonFormatter()
    expect(formatter.validation.value).toEqual({ status: 'empty' })
    expect(formatter.output.value).toBe('')
  })

  it('validates input after a short debounce', async () => {
    const formatter = useJsonFormatter()
    formatter.input.value = '{"a":'
    await nextTick()
    expect(formatter.validation.value.status).toBe('empty')

    vi.advanceTimersByTime(300)
    expect(formatter.validation.value.status).toBe('invalid')
    expect(formatter.errorLine.value).toBe(1)
  })

  it('formats with the selected indent and sorting', () => {
    const formatter = useJsonFormatter()
    formatter.input.value = '{"b":1,"a":2}'
    formatter.indent.value = 4
    formatter.sortKeys.value = true

    expect(formatter.format()).toBe(true)
    expect(formatter.output.value).toBe('{\n    "a": 2,\n    "b": 1\n}')
    expect(formatter.validation.value.status).toBe('valid')
  })

  it('minifies valid input', () => {
    const formatter = useJsonFormatter()
    formatter.input.value = '{ "a": [1, 2] }'
    expect(formatter.minify()).toBe(true)
    expect(formatter.output.value).toBe('{"a":[1,2]}')
  })

  it('keeps the previous output and reports the error when input is invalid', () => {
    const formatter = useJsonFormatter()
    formatter.input.value = '{"a":1}'
    formatter.format()
    const previous = formatter.output.value

    formatter.input.value = '{"a":1,}'
    expect(formatter.format()).toBe(false)
    expect(formatter.output.value).toBe(previous)
    expect(formatter.validation.value.status).toBe('invalid')
  })

  it('does nothing for blank input', () => {
    const formatter = useJsonFormatter()
    formatter.input.value = '   '
    expect(formatter.format()).toBe(false)
    expect(formatter.validation.value.status).toBe('empty')
  })

  it('loads the sample and formats it', () => {
    const formatter = useJsonFormatter()
    formatter.loadSample()
    expect(formatter.validation.value.status).toBe('valid')
    expect(formatter.output.value).toContain('\n')
  })

  it('clears input and output', () => {
    const formatter = useJsonFormatter()
    formatter.input.value = '[1]'
    formatter.format()
    formatter.clear()
    expect(formatter.input.value).toBe('')
    expect(formatter.output.value).toBe('')
  })

  it('moves the output back to the input', () => {
    const formatter = useJsonFormatter()
    formatter.input.value = '[1]'
    formatter.format()
    formatter.useOutputAsInput()
    expect(formatter.input.value).toBe(formatter.output.value)
  })

  it('loads a file and formats it', async () => {
    const formatter = useJsonFormatter()
    await formatter.loadFile(new File(['{"a":1}'], 'data.json', { type: 'application/json' }))
    expect(formatter.input.value).toBe('{"a":1}')
    expect(formatter.output.value).toBe('{\n  "a": 1\n}')
  })

  it('shows a notice for files that are too large', async () => {
    const formatter = useJsonFormatter()
    const file = new File(['{}'], 'big.json')
    Object.defineProperty(file, 'size', { value: 11 * 1024 * 1024 })
    await formatter.loadFile(file)
    expect(formatter.notice.value).toBe('File is larger than 10 MB')
    expect(formatter.input.value).toBe('')
  })
})
