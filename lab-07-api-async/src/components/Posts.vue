<script setup lang="ts">
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';
import PostList from './PostList.vue';

const API = 'https://jsonplaceholder.typicode.com';

const items = ref([]);
const isLoading = ref(true);
const error = ref<string | null>(null);

const query = ref("");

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

const filteredItems = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return items.value
 
  return items.value.filter(
    (item: any) =>
      item.title.toLowerCase().includes(q) ||
      item.body.toLowerCase().includes(q)
  )
})
</script>

<template>
  <input
    v-model="query"
    type="text"
  />
  <div v-if="isLoading" class="state-box loading">Завантаження…</div>
 
  <div v-else-if="error" class="state-box error">Помилка: {{ error }}</div>
 
  <div v-else-if="items.length === 0" class="state-box empty">
    Немає даних
  </div>
  <div v-else-if="filteredItems.length === 0" class="state-box empty">
    Нічого не знайдено
  </div>
  <div v-else>
    <PostList :items="filteredItems"/>
  </div>
</template>

<style scoped>
input {
    margin-top: 20px !important;
    padding: 5px 10px;
    border-radius: 15px;
    border-style: solid;
    width: 300px;
    margin: 0 auto;
    font-size: 15px;
}
</style>