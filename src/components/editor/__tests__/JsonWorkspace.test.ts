import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import JsonWorkspace from '@/components/editor/JsonWorkspace.vue'

const findButton = (wrapper: ReturnType<typeof mount>, label: string) =>
  wrapper.findAll('button').find((button) => button.text() === label)!

describe('JsonWorkspace', () => {
  it('formats the input and shows the valid status', async () => {
    const wrapper = mount(JsonWorkspace)
    await wrapper.find('textarea[aria-label="JSON input"]').setValue('{"a":1}')
    await findButton(wrapper, 'Format').trigger('click')

    const output = wrapper.find('textarea[aria-label="Formatted JSON output"]')
    expect((output.element as HTMLTextAreaElement).value).toBe('{\n  "a": 1\n}')
    expect(wrapper.find('[role="status"]').text()).toContain('Valid JSON')
  })

  it('shows the error location for invalid input', async () => {
    const wrapper = mount(JsonWorkspace)
    await wrapper.find('textarea[aria-label="JSON input"]').setValue('{\n  "a": 1,\n}')
    await findButton(wrapper, 'Format').trigger('click')

    const status = wrapper.find('[role="status"]').text()
    expect(status).toContain('Invalid JSON')
    expect(status).toContain('line 3, column 1')
  })

  it('formats with Ctrl+Enter', async () => {
    const wrapper = mount(JsonWorkspace)
    const input = wrapper.find('textarea[aria-label="JSON input"]')
    await input.setValue('[1,2]')
    await input.trigger('keydown', { key: 'Enter', ctrlKey: true })

    const output = wrapper.find('textarea[aria-label="Formatted JSON output"]')
    expect((output.element as HTMLTextAreaElement).value).toBe('[\n  1,\n  2\n]')
  })

  it('disables output actions until there is output', async () => {
    const wrapper = mount(JsonWorkspace)
    expect(findButton(wrapper, 'Copy').attributes('disabled')).toBeDefined()

    await findButton(wrapper, 'Sample').trigger('click')
    expect(findButton(wrapper, 'Copy').attributes('disabled')).toBeUndefined()
  })

  it('colours the output by token type', async () => {
    const wrapper = mount(JsonWorkspace)
    await findButton(wrapper, 'Sample').trigger('click')

    expect(wrapper.find('.tok-key').exists()).toBe(true)
    expect(wrapper.find('.tok-string').exists()).toBe(true)
    expect(wrapper.find('.tok-number').exists()).toBe(true)
    expect(wrapper.find('.tok-keyword').exists()).toBe(true)
  })
})
