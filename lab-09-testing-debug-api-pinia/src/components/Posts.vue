<script setup lang="ts">
import axios from 'axios';
import { onMounted, ref, watchEffect } from 'vue';
import PostList from './PostList.vue';
import { usePostsStore } from '../stores/postsStore.ts';

const store = usePostsStore();
store.fetchItems();
const query = ref("");
watchEffect(()=>{
  store.setQuery(query.value);
})


onMounted(() => {
  store.fetchItems();
});

</script>

<template>
  <input
    v-model.trim="query"
    type="text"
  />
  <div v-if="store.isLoading" class="state-box loading">Завантаження…</div>
 
  <div v-else-if="store.error" class="state-box error">Помилка: {{ store.error }}</div>
 
  <div v-else-if="!store.hasItems" class="state-box empty">
    Немає даних
  </div>
  <div v-else-if="store.filteredItems.length === 0" class="state-box empty">
    Нічого не знайдено
  </div>
  <div v-else>
    <PostList :items="store.filteredItems"/>

    <div class="pagination">
      <button type="button" :disabled="!store.hasPrevPage" @click="store.prevPage">
        Попередня
      </button>
      <span class="pagination__info">
        Сторінка {{ store.page }} з 10
      </span>
      <button type="button" :disabled="!store.hasNextPage" @click="store.nextPage">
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