<script setup lang="ts">
import { ref, onMounted } from 'vue'

type Recipe = {
  id: number
  title: string
  description: string
  ingredients: string[]
  prepTimeMinutes: number
  author: string
  rating: number
}

const recipes = ref<Recipe[]>([])

const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080'

onMounted(async () => {
  const response = await fetch(`${backendUrl}/recipes`)
  recipes.value = await response.json()
})
</script>

<template>
  <section>
    <h2>Recipes</h2>
    <ul class="recipe-list">
      <li v-for="recipe in recipes" :key="recipe.id" class="recipe-card">
        <h3>{{ recipe.title }}</h3>
        <p>{{ recipe.description }}</p>
        <p><strong>Ingredients:</strong> {{ recipe.ingredients.join(', ') }}</p>
        <p class="meta">
          {{ recipe.prepTimeMinutes }} min · by {{ recipe.author }} · {{ recipe.rating }}/5 ★
        </p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.recipe-list {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 1rem;
}

.recipe-card {
  border: 1px solid #c8e6c9;
  border-radius: 8px;
  padding: 1rem;
  background: #f1f8e9;
}

.recipe-card h3 {
  margin: 0 0 0.5rem;
  color: #2e7d32;
}

.meta {
  color: #555;
  font-size: 0.9rem;
}
</style>
