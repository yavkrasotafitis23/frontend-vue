<script setup lang="ts">
import { ref } from 'vue';

const API = 'https://jsonplaceholder.typicode.com'

const items = ref([]);
const isLoading = ref(true);
const error = ref<string | null>(null);

</script>

<template>
  <div v-if="isLoading" class="state-box loading">Завантаження…</div>
 
  <div v-else-if="error" class="state-box error">Помилка: {{ error }}</div>
 
  <div v-else-if="items.length === 0" class="state-box empty">
    Немає даних
  </div>
</template>

<style scoped>

</style>