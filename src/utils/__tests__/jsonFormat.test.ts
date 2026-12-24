import { describe, expect, it } from 'vitest'
import { reformatJson } from '@/utils/jsonFormat'

describe('reformatJson', () => {
  it('indents nested structures', () => {
    expect(reformatJson('{"a":[1,2,{"b":null}],"c":true}', '  ')).toBe(
      '{\n  "a": [\n    1,\n    2,\n    {\n      "b": null\n    }\n  ],\n  "c": true\n}'
    )
  })

  it('keeps empty objects and arrays on one line', () => {
    expect(reformatJson('{"a": {  }, "b": [ \n ]}', '  ')).toBe('{\n  "a": {},\n  "b": []\n}')
  })

  it('supports tab indentation', () => {
    expect(reformatJson('[1]', '\t')).toBe('[\n\t1\n]')
  })

  it('minifies when no indent is given', () => {
    expect(reformatJson('{ "a" : [ 1 , 2 ],\n "b" : "x y" }', null)).toBe('{"a":[1,2],"b":"x y"}')
  })

  it('does not touch structural characters inside strings', () => {
    const source = '{"s":"a\\"{[,:]}  b"}'
    expect(reformatJson(source, null)).toBe(source)
  })

  it('preserves numbers that exceed safe integer precision', () => {
    expect(reformatJson('{"id":12345678901234567890}', null)).toBe('{"id":12345678901234567890}')
  })

  it('formats a top-level scalar', () => {
    expect(reformatJson(' 42 ', '  ')).toBe('42')
  })
})
