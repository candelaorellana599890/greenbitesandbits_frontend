<script setup lang="ts">
type Recipe = {
  id: number
  title: string
  description: string
  ingredients: string[]
  prepTimeMinutes: number
  author: string
  rating: number
}

const recipes: Recipe[] = [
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
    ingredients: ['Lentils', 'Tomato', 'Cucumber', 'Lemon'],
    prepTimeMinutes: 15,
    author: 'Luisa',
    rating: 4,
  },
  {
    id: 3,
    title: 'Avocado Toast',
    description: 'Wholegrain bread with avocado and egg',
    ingredients: ['Bread', 'Avocado', 'Egg'],
    prepTimeMinutes: 10,
    author: 'Candela',
    rating: 5,
  },
]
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
