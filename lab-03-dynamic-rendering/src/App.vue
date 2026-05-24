<script setup lang="ts">
import { ref } from 'vue';

interface Product {
  id: number
  title: string
  category: "tech" | "food" | "other"
}

const products = ref<Product[]>([
  { id: 1, title: 'Apple', category: 'food' },
  { id: 2, title: 'Laptop', category: 'tech' },
  { id: 3, title: 'Chair', category: 'other' }
])

const inputTitle = ref('')
const inputCategory = ref<"tech" | "food" | "other">('tech')
const selectedCategory = ref<"tech" | "food" | "other" | null>(null)


const addProduct = () => {
  if (!inputTitle.value.trim()) return

  products.value.push({
    id: Date.now(),
          title: inputTitle.value,
    category: inputCategory.value
  })

  inputTitle.value = ''
}

const removeProduct = (id: number) => {
  products.value = products.value.filter(p => p.id !== id)
}
</script>

<template>
  <div>
    <input v-model="inputTitle" placeholder="Product title" />
    <select v-model="inputCategory">
      <option value="tech">Tech</option>
      <option value="food">Food</option>
      <option value="other">Other</option>
    </select>
    <button @click="addProduct">Add Product</button>
    <select v-model="selectedCategory">
      <option value="tech">Tech</option>
      <option value="food">Food</option>
      <option value="other">Other</option>
      <option value="null">None</option>
    </select>
    <ul>
      <li v-for="p in products" :key="p.id" :class="{active: selectedCategory === p.category}">
        {{ p.title }} ({{ p.category }})
        <button @click="removeProduct(p.id)">Remove</button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.active {
  font-weight: bold;
  color: red;
}
</style>
