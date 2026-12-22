import type { IndentOption, TransformOptions, TransformResult, ValidationState } from '@/types/json'
import { reformatJson } from '@/utils/jsonFormat'
import { findSyntaxError } from '@/utils/jsonSyntax'

export const indentToString = (indent: IndentOption): string =>
  indent === 'tab' ? '\t' : ' '.repeat(indent)

export const validateJson = (source: string): ValidationState => {
  if (source.trim() === '') return { status: 'empty' }
  const error = findSyntaxError(source)
  return error ? { status: 'invalid', error } : { status: 'valid' }
}

/**
 * Recursively orders object keys alphabetically.
 * Object.fromEntries defines own properties, so a "__proto__" key cannot change a prototype.
 */
export const sortKeysDeep = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(sortKeysDeep)
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
        .map(([key, child]) => [key, sortKeysDeep(child)])
    )
  }
  return value
}

/**
 * Formats or minifies JSON. Sorting keys goes through JSON.parse, which can round large integers.
 */
export const transformJson = (source: string, options: TransformOptions): TransformResult => {
  const error = findSyntaxError(source)
  if (error) return { ok: false, error }

  const indent = options.mode === 'format' ? indentToString(options.indent) : null

  if (options.sortKeys) {
    const sorted = sortKeysDeep(JSON.parse(source))
    return { ok: true, output: JSON.stringify(sorted, null, indent ?? undefined) }
  }

  return { ok: true, output: reformatJson(source, indent) }
}
