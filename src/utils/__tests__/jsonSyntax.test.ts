import { describe, expect, it } from 'vitest'
import { findSyntaxError } from '@/utils/jsonSyntax'

describe('findSyntaxError', () => {
  it.each([
    '{}',
    '[]',
    '0',
    '-0.5e+3',
    'true',
    'null',
    '"text"',
    '"\\u00e9 \\n \\" \\\\"',
    '{"a":[1,2,{"b":null}],"c":{"d":false}}',
    ' \n\t[ 1 , 2 ] \n'
  ])('accepts valid JSON: %s', (source) => {
    expect(findSyntaxError(source)).toBeNull()
  })

  it.each([
    ['[1,]', "Unexpected ']', expected a value"],
    ['{"a":1,}', "Expected a property name in double quotes but found '}'"],
    ["{'a':1}", "Expected a property name in double quotes but found '''"],
    ['{"a" 1}', "Expected ':' after property name but found '1'"],
    ['[1 2]', "Expected ',' or ']' but found '2'"],
    ['{"a":1 "b":2}', "Expected ',' or '}' but found '\"'"],
    ['"abc', 'Unterminated string'],
    ['"a\nb"', 'Unescaped control character in string'],
    ['"\\x"', "Invalid escape sequence '\\x'"],
    ['"\\u12G4"', 'Invalid unicode escape'],
    ['01', 'Invalid number'],
    ['1.', 'Invalid number'],
    ['--1', 'Invalid number'],
    ['nul', "Unexpected 'n', expected a value"],
    ['{} x', "Unexpected 'x' after the end of the JSON value"],
    ['[1,2', "Expected ',' or ']' but found end of input"]
  ])('rejects %j with a clear message', (source, message) => {
    expect(findSyntaxError(source)?.message).toBe(message)
  })

  it('reports the line and column of the error', () => {
    const error = findSyntaxError('{\n  "a": 1\n  "b": 2\n}')
    expect(error).toMatchObject({ line: 3, column: 3, position: 13 })
  })

  it('points at the start of an unterminated string', () => {
    expect(findSyntaxError('{"a":"x')).toMatchObject({ line: 1, column: 6 })
  })

  it('reports excessively nested input instead of crashing', () => {
    const error = findSyntaxError('['.repeat(200_000))
    expect(error?.message).toBe('JSON is nested too deeply')
  })

  it('agrees with JSON.parse on valid and invalid input', () => {
    const samples = [
      '[1,2',
      '{"a" 1}',
      '{"a":1}}',
      '"\\u00e9"',
      '-',
      '00',
      '1e5',
      '[,]',
      'NaN',
      '{}'
    ]
    for (const sample of samples) {
      let parses = true
      try {
        JSON.parse(sample)
      } catch {
        parses = false
      }
      expect(findSyntaxError(sample) === null).toBe(parses)
    }
  })
})
