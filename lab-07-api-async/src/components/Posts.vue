<script setup lang="ts">
import axios from 'axios';
import { computed, onMounted, onUpdated, ref, watchEffect } from 'vue';
import PostList from './PostList.vue';

const API = 'https://jsonplaceholder.typicode.com';
const items = ref([]);
const isLoading = ref(true);
const error = ref<string | null>(null);

const query = ref("");

const page = ref(1)
const totalPages = computed(() => Math.ceil(100 / 10))
const hasPrevPage = computed(() => page.value > 1)
const hasNextPage = computed(() => page.value < totalPages.value)

function goToPrevPage() {
  if (hasPrevPage.value) page.value -= 1
}
 
function goToNextPage() {
  if (hasNextPage.value) page.value += 1
}


let activeController: AbortController | null = null
async function loadItems(onCleanup: any) {
  if (activeController) {
    activeController.abort()
  }
  activeController = new AbortController()
  onCleanup(() => {
    activeController?.abort();
  })
  const { signal } = activeController

  isLoading.value = true;
  error.value = null;
 
  try {
    const url = `${API}/posts`;
    const { data } = await axios.get(url, {params: {_page: page.value, _limit: 10}, signal});
     items.value = data;
  } catch (err) {
    if (err instanceof Error) error.value = err.message;
  } finally {
    isLoading.value = false;
  }
}

watchEffect(loadItems);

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

    <div class="pagination">
      <button type="button" :disabled="!hasPrevPage" @click="goToPrevPage">
        Попередня
      </button>
      <span class="pagination__info">
        Сторінка {{ page }} з {{ totalPages }}
      </span>
      <button type="button" :disabled="!hasNextPage" @click="goToNextPage">
        Наступна
      </button>
    </div>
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