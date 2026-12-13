import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import RecipeForm from '../RecipeForm.vue'

// So antwortet das Backend auf POST /recipes: das gespeicherte Rezept mit neuer ID
const savedRecipe = {
  id: 4,
  title: 'Pasta Pesto',
  description: 'Cook pasta, add pesto',
  ingredients: ['Pasta', 'Pesto'],
  prepTimeMinutes: 12,
  author: 'Luisa',
  rating: 4,
}

describe('RecipeForm', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(savedRecipe) }),
    )
  })

  async function fillAndSubmit(wrapper: ReturnType<typeof mount>) {
    await wrapper.find('input[name="title"]').setValue('Pasta Pesto')
    await wrapper.find('textarea[name="description"]').setValue('Cook pasta, add pesto')
    await wrapper.find('input[name="ingredients"]').setValue('Pasta, Pesto')
    await wrapper.find('input[name="prepTimeMinutes"]').setValue(12)
    await wrapper.find('input[name="author"]').setValue('Luisa')
    await wrapper.find('input[name="rating"]').setValue(4)
    await wrapper.find('form').trigger('submit')
    await flushPromises()
  }

  it('schickt das Rezept per POST als JSON an /recipes', async () => {
    const wrapper = mount(RecipeForm)
    await fillAndSubmit(wrapper)

    expect(fetch).toHaveBeenCalledTimes(1)
    const [url, options] = vi.mocked(fetch).mock.calls[0]!
    expect(url).toMatch(/\/recipes$/)
    expect(options?.method).toBe('POST')
    expect(JSON.parse(options?.body as string)).toEqual({
      title: 'Pasta Pesto',
      description: 'Cook pasta, add pesto',
      ingredients: ['Pasta', 'Pesto'],
      prepTimeMinutes: 12,
      author: 'Luisa',
      rating: 4,
    })
  })

  it('meldet das gespeicherte Rezept und leert das Formular', async () => {
    const wrapper = mount(RecipeForm)
    await fillAndSubmit(wrapper)

    expect(wrapper.emitted('created')?.[0]).toEqual([savedRecipe])
    expect((wrapper.find('input[name="title"]').element as HTMLInputElement).value).toBe('')
  })

  it('zeigt einen Fehler, wenn das Backend das Rezept ablehnt', async () => {
    vi.mocked(fetch).mockResolvedValue({ ok: false } as Response)
    const wrapper = mount(RecipeForm)
    await fillAndSubmit(wrapper)

    expect(wrapper.find('.error').exists()).toBe(true)
    expect(wrapper.emitted('created')).toBeUndefined()
  })
})
