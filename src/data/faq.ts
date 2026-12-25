export interface FaqItem {
  question: string
  answer: string
}

/**
 * Shown on the page and mirrored in the FAQPage structured data in index.html.
 * A test keeps the two in sync, so change both together.
 */
export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'How do I format JSON online?',
    answer:
      'Paste your JSON into the input editor and click Format, or press Ctrl+Enter. The formatted result appears next to it, ready to copy or download.'
  },
  {
    question: 'Is my JSON uploaded to a server?',
    answer:
      'No. Everything runs in your browser, so your JSON never leaves your device and nothing is stored or logged.'
  },
  {
    question: 'How does the JSON validator show errors?',
    answer:
      'It reports the exact line and column of the first syntax error, highlights that line in the editor and explains what it expected, such as a missing comma or a trailing comma.'
  },
  {
    question: 'What is the difference between Format and Minify?',
    answer:
      'Format adds indentation and line breaks to make JSON easy to read. Minify removes all unnecessary whitespace to make it as small as possible.'
  },
  {
    question: 'What does Sort keys do?',
    answer:
      'It sorts object keys alphabetically at every level. Formatting and minifying keep numbers exactly as written, but with Sort keys turned on, integers larger than 9007199254740991 can lose precision.'
  },
  {
    question: 'Can I open large JSON files?',
    answer:
      'Yes, you can load files up to 10 MB. Syntax colouring is switched off for very large input, over 300,000 characters, to keep the editor fast.'
  }
]
