import { describe, expect, it } from 'vitest'
import { highlightJson } from '@/utils/jsonHighlight'

const span = (tokenClass: string, text: string): string =>
  `<span class="${tokenClass}">${text}</span>`

describe('highlightJson', () => {
  it('separates keys from string values', () => {
    expect(highlightJson('{"a": "b"}')).toBe(
      span('tok-punctuation', '{') +
        span('tok-key', '"a"') +
        span('tok-punctuation', ':') +
        ' ' +
        span('tok-string', '"b"') +
        span('tok-punctuation', '}')
    )
  })

  it('colours numbers, keywords and punctuation', () => {
    const html = highlightJson('[1, -2.5e3, true, false, null]')
    expect(html).toContain(span('tok-number', '1'))
    expect(html).toContain(span('tok-number', '-2.5e3'))
    expect(html).toContain(span('tok-keyword', 'true'))
    expect(html).toContain(span('tok-keyword', 'false'))
    expect(html).toContain(span('tok-keyword', 'null'))
    expect(html).toContain(span('tok-punctuation', ','))
  })

  it('keeps escaped quotes inside a string token', () => {
    expect(highlightJson('"a\\"b"')).toBe(span('tok-string', '"a\\"b"'))
  })

  it('marks unknown words and unterminated strings without throwing', () => {
    expect(highlightJson('undefined')).toBe(span('tok-invalid', 'undefined'))
    expect(highlightJson('"open')).toBe(span('tok-string', '"open'))
    expect(highlightJson("'x'")).toBe(span('tok-invalid', "'x'"))
  })

  it('escapes HTML so the output is safe to render', () => {
    const html = highlightJson('{"<img src=x onerror=alert(1)>": "<b>&</b>"}')
    expect(html).not.toContain('<img')
    expect(html).not.toContain('<b>')
    expect(html).toContain('&lt;img src=x onerror=alert(1)&gt;')
    expect(html).toContain('&lt;b&gt;&amp;&lt;/b&gt;')
  })

  it('keeps whitespace and newlines as they are', () => {
    expect(highlightJson('[\n  1\n]')).toBe(
      span('tok-punctuation', '[') +
        '\n  ' +
        span('tok-number', '1') +
        '\n' +
        span('tok-punctuation', ']')
    )
  })

  it('returns an empty string for empty input', () => {
    expect(highlightJson('')).toBe('')
  })

  it('does not change the visible text', () => {
    const source = '{\n  "a": [1, true, null, "x"],\n  "b": {}\n}'
    const text = highlightJson(source).replace(/<[^>]+>/g, '')
    expect(text).toBe(source)
  })
})
