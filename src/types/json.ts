export type IndentOption = 2 | 4 | 'tab'

export type TransformMode = 'format' | 'minify'

export interface JsonError {
  message: string
  position: number
  line: number
  column: number
}

export type ValidationState =
  { status: 'empty' } | { status: 'valid' } | { status: 'invalid'; error: JsonError }

export interface TransformOptions {
  mode: TransformMode
  indent: IndentOption
  sortKeys: boolean
}

export type TransformResult = { ok: true; output: string } | { ok: false; error: JsonError }
