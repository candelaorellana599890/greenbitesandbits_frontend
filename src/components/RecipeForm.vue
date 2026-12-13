<script setup lang="ts">
import { ref } from 'vue'

// Meldet dem Elternteil (RecipeList) das neu gespeicherte Rezept
const emit = defineEmits<{ created: [recipe: unknown] }>()

const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080'

// Formularfelder, per v-model mit den Eingabefeldern verbunden
const title = ref('')
const description = ref('')
const ingredients = ref('') // durch Kommas getrennt, z. B. "Pasta, Pesto"
const prepTimeMinutes = ref(10)
const author = ref('')
const rating = ref(5)
const error = ref('')

async function saveRecipe() {
  error.value = ''
  const newRecipe = {
    title: title.value,
    description: description.value,
    ingredients: ingredients.value
      .split(',')
      .map((i) => i.trim())
      .filter((i) => i !== ''),
    prepTimeMinutes: prepTimeMinutes.value,
    author: author.value,
    rating: rating.value,
  }

  // POST /recipes: schickt das Rezept als JSON ans Backend, das es in der Datenbank speichert
  const response = await fetch(`${backendUrl}/recipes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newRecipe),
  })

  if (!response.ok) {
    error.value = 'Saving failed. Please check your input.'
    return
  }

  emit('created', await response.json())

  // Formular leeren
  title.value = ''
  description.value = ''
  ingredients.value = ''
  prepTimeMinutes.value = 10
  author.value = ''
  rating.value = 5
}
</script>

<template>
  <section>
    <h2>Add a recipe</h2>
    <form class="recipe-form" @submit.prevent="saveRecipe">
      <label>Title <input v-model="title" name="title" required /></label>
      <label>Description <textarea v-model="description" name="description"></textarea></label>
      <label>
        Ingredients (comma separated)
        <input v-model="ingredients" name="ingredients" placeholder="Pasta, Pesto" />
      </label>
      <label>Prep time (min) <input v-model.number="prepTimeMinutes" name="prepTimeMinutes" type="number" min="1" /></label>
      <label>Author <input v-model="author" name="author" /></label>
      <label>Rating <input v-model.number="rating" name="rating" type="number" min="1" max="5" /></label>
      <button type="submit">Save recipe</button>
      <p v-if="error" class="error">{{ error }}</p>
    </form>
  </section>
</template>

<style scoped>
.recipe-form {
  display: grid;
  gap: 0.6rem;
  padding: 1rem;
  border: 1px solid #c8e6c9;
  border-radius: 8px;
}

.recipe-form label {
  display: grid;
  gap: 0.2rem;
  font-size: 0.9rem;
}

.recipe-form button {
  justify-self: start;
  padding: 0.5rem 1rem;
  background: #2e7d32;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.error {
  color: #c62828;
}
</style>
