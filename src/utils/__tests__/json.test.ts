import { describe, expect, it } from 'vitest'
import { indentToString, sortKeysDeep, transformJson, validateJson } from '@/utils/json'

describe('indentToString', () => {
  it('maps indent options to whitespace', () => {
    expect(indentToString(2)).toBe('  ')
    expect(indentToString(4)).toBe('    ')
    expect(indentToString('tab')).toBe('\t')
  })
})

describe('validateJson', () => {
  it('reports an empty state for blank input', () => {
    expect(validateJson('')).toEqual({ status: 'empty' })
    expect(validateJson('  \n ')).toEqual({ status: 'empty' })
  })

  it('reports valid and invalid input', () => {
    expect(validateJson('{"a":1}')).toEqual({ status: 'valid' })
    expect(validateJson('{"a":}')).toMatchObject({ status: 'invalid' })
  })
})

describe('sortKeysDeep', () => {
  it('sorts keys at every level and keeps array order', () => {
    const sorted = sortKeysDeep({ b: 1, a: { d: [{ z: 1, y: 2 }], c: 2 } })
    expect(JSON.stringify(sorted)).toBe('{"a":{"c":2,"d":[{"y":2,"z":1}]},"b":1}')
  })

  it('treats a "__proto__" key as plain data', () => {
    const sorted = sortKeysDeep(JSON.parse('{"b":1,"__proto__":{"x":1}}')) as object
    expect(Object.keys(sorted)).toEqual(['__proto__', 'b'])
    expect(Object.getPrototypeOf(sorted)).toBe(Object.prototype)
  })

  it('returns primitives unchanged', () => {
    expect(sortKeysDeep(5)).toBe(5)
    expect(sortKeysDeep(null)).toBeNull()
  })
})

describe('transformJson', () => {
  const base = { mode: 'format', indent: 2, sortKeys: false } as const

  it('formats valid JSON', () => {
    expect(transformJson('{"a":1}', base)).toEqual({ ok: true, output: '{\n  "a": 1\n}' })
  })

  it('minifies valid JSON', () => {
    expect(transformJson('{ "a" : 1 }', { ...base, mode: 'minify' })).toEqual({
      ok: true,
      output: '{"a":1}'
    })
  })

  it('sorts keys when requested', () => {
    expect(transformJson('{"b":1,"a":2}', { ...base, mode: 'minify', sortKeys: true })).toEqual({
      ok: true,
      output: '{"a":2,"b":1}'
    })
  })

  it('returns the syntax error for invalid JSON', () => {
    const result = transformJson('{"a":1,}', base)
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.error).toMatchObject({ line: 1, column: 8 })
  })
})
