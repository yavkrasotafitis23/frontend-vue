<script setup lang="ts">
import { ref } from 'vue';

const isLoading = ref(false)
const hasError = ref(false)
const items = ref<string[]>([])
</script>

<template>
  <button @click="() => isLoading = !isLoading">Toggle loading</button>
  <button @click="() => hasError = !hasError">Toggle error</button>
  <button @click="() => items = []">Clear items</button>
  <button @click="() => items = ['Item 1', 'Item 2', 'Item 3']">Add sample items</button>

  <div v-if="isLoading">
    Завантаження...
  </div>
  <div v-else-if="hasError">
    Помилка завантаження
  </div>
  <div v-else-if="items.length === 0">
    Немає даних
  </div>
  <div v-else>
    <p>Дані:</p>
    <ul>
      <li v-for="(item, index) in items" :key="index">
        {{ item }}
      </li>
    </ul>
  </div>
</template>

<style scoped></style>
