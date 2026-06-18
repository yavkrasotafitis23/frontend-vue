<script setup lang="ts">
import axios from 'axios';
import { onMounted, ref } from 'vue';
import PostList from './PostList.vue';

const API = 'https://jsonplaceholder.typicode.com';

const items = ref([]);
const isLoading = ref(true);
const error = ref<string | null>(null);

async function loadItems() {
  isLoading.value = true;
  error.value = null;
 
  try {
    const url = `${API}/posts`;
    const { data } = await axios.get(url);
     items.value = data;
  } catch (err) {
    if (err instanceof Error) error.value = err.message;
  } finally {
    isLoading.value = false;
  }
}

onMounted(loadItems);
</script>

<template>
  <div v-if="isLoading" class="state-box loading">Завантаження…</div>
 
  <div v-else-if="error" class="state-box error">Помилка: {{ error }}</div>
 
  <div v-else-if="items.length === 0" class="state-box empty">
    Немає даних
  </div>
  <div v-else>
    <PostList :items="items"/>
  </div>
</template>

<style scoped>

</style>