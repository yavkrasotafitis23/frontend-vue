<script setup lang="ts">
import ItemRow from './ItemRow.vue'
import { useTaskStore } from '@/stores/taskStore';
const store = useTaskStore();
</script>

<template>
<select v-model="store.filter">
  <option value="all">All</option>
  <option value="active">Active</option>
  <option value="done">Done</option>
</select>
<div class="item-list">
    <h2>Список елементів</h2>
    <ItemRow v-for="item in store.filteredTasks" :key="item.id" :item="item" @delete="store.removeTask" @toggle="store.toggleTask"/>
</div>
</template>

<style scoped>

</style>