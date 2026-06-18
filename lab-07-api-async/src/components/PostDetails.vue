<script setup lang="ts">
import axios from 'axios';
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const API = 'https://jsonplaceholder.typicode.com';

const post = ref();
const isLoading = ref(true);
const error = ref<string | null>(null);

const route = useRoute();

async function loadItem() {
  isLoading.value = true;
  error.value = null;
 
  try {
    const url = `${API}/posts/${route.params.id}`;
    const { data } = await axios.get(url);
     post.value = data;
  } catch (err) {
    if (err instanceof Error) error.value = err.message;
  } finally {
    isLoading.value = false;
  }
}

onMounted(loadItem)
 
</script>

<template>
  <div class="post-details">
    <RouterLink :to="{name: 'home'}" class="post-details__back">
      ← Назад до списку
    </RouterLink>
 
    <div v-if="isLoading" class="state-box loading">Завантаження деталей…</div>
 
    <div v-else-if="error" class="state-box error">Помилка: {{ error }}</div>
 
    <div v-else-if="!post" class="state-box empty">
      Елемент не знайдено
    </div>
 
    <article v-else class="post-details__card">
      <h2>{{ post.title }}</h2>
      <p>{{ post.body }}</p>
      <p class="post-details__meta">ID поста: {{ post.id }}, userId: {{ post.userId }}</p>
    </article>
  </div>
</template>

<style scoped>
.post-details__back {
  border: none;
  background: none;
  color: #4f46e5;
  padding: 0;
  margin-bottom: 16px;
  font-size: 0.95rem;
}
 
.post-details__card {
  margin-top: 50px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 20px;
}
 
.post-details__meta {
  color: #9ca3af;
  font-size: 0.85rem;
}
</style>