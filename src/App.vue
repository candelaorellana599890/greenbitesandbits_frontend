<script setup lang="ts">
import RecipeList from './components/RecipeList.vue'
</script>

<template>
  <main>
    <h1>GreenBites and Bits</h1>
    <p>Quick and healthy recipes for students.</p>
    <RecipeList />
  </main>
</template>

<style scoped>
main {
  max-width: 700px;
  margin: 0 auto;
  padding: 1rem;
  font-family: sans-serif;
}
</style>
