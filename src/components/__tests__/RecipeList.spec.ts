import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import RecipeList from '../RecipeList.vue'

// Beispieldaten, so wie sie das Backend unter GET /recipes liefert
const testRecipes = [
  {
    id: 1,
    title: 'Overnight Oats',
    description: 'Soak oats in milk overnight',
    ingredients: ['Oats', 'Milk', 'Banana'],
    prepTimeMinutes: 5,
    author: 'Candela',
    rating: 5,
  },
  {
    id: 2,
    title: 'Lentil Salad',
    description: 'Mix lentils with vegetables and lemon',
    ingredients: ['Lentils', 'Tomato'],
    prepTimeMinutes: 15,
    author: 'Luisa',
    rating: 4,
  },
]

describe('RecipeList', () => {
  beforeEach(() => {
    // Statt das echte Backend aufzurufen, ersetzen wir fetch durch eine Attrappe (Mock)
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ json: () => Promise.resolve(testRecipes) }),
    )
  })

  it('zeigt die Überschrift "Recipes" an', () => {
    const wrapper = mount(RecipeList)
    expect(wrapper.find('h2').text()).toBe('Recipes')
  })

  it('ruft beim Laden den Endpunkt /recipes im Backend auf', () => {
    mount(RecipeList)
    expect(fetch).toHaveBeenCalledTimes(1)
    expect(vi.mocked(fetch).mock.calls[0]?.[0]).toMatch(/\/recipes$/)
  })

  it('rendert für jedes Rezept eine Karte', async () => {
    const wrapper = mount(RecipeList)
    await flushPromises() // warten, bis die Antwort von fetch verarbeitet ist

    const cards = wrapper.findAll('.recipe-card')
    expect(cards).toHaveLength(2)
    expect(cards[0]?.find('h3').text()).toBe('Overnight Oats')
    expect(cards[1]?.find('h3').text()).toBe('Lentil Salad')
  })

  it('zeigt Zutaten, Zubereitungszeit, Autorin und Bewertung an', async () => {
    const wrapper = mount(RecipeList)
    await flushPromises()

    const firstCard = wrapper.find('.recipe-card')
    expect(firstCard.text()).toContain('Oats, Milk, Banana')
    expect(firstCard.text()).toContain('5 min')
    expect(firstCard.text()).toContain('by Candela')
    expect(firstCard.text()).toContain('5/5')
  })
})

describe('RecipeList mit Formular', () => {
  it('zeigt ein neu gespeichertes Rezept sofort in der Liste an', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        // 1. Aufruf: GET /recipes beim Laden
        .mockResolvedValueOnce({ json: () => Promise.resolve(testRecipes) })
        // 2. Aufruf: POST /recipes beim Speichern
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve({ ...testRecipes[0], id: 3, title: 'Pasta Pesto' }),
        }),
    )

    const wrapper = mount(RecipeList)
    await flushPromises()
    await wrapper.find('input[name="title"]').setValue('Pasta Pesto')
    await wrapper.find('form').trigger('submit')
    await flushPromises()

    const cards = wrapper.findAll('.recipe-card')
    expect(cards).toHaveLength(3)
    expect(cards[2]?.find('h3').text()).toBe('Pasta Pesto')
  })
})
