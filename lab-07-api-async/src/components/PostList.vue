<script setup lang="ts">
defineProps({
  items: {
    type: Array<any>,
    required: true,
  },
})
</script>

<template>
  <ul class="post-list">
    <li v-for="item in items" :key="item.id">
      <span>{{ item.title }}</span>
      <RouterLink :to="{name: 'post-details', params: {id: item.id}}" class="link">Деталі</RouterLink>
    </li>
  </ul>
</template>

<style scoped>
.post-list li {
    padding: 5px 25px;
    display: flex;
    gap: 30px;
}

.link {
  color: blue;
  text-decoration: underline;
  cursor: pointer;
}
</style>