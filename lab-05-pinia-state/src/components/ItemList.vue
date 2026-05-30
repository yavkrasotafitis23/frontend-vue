<script setup lang="ts">
import ItemRow from './ItemRow.vue'
import { useTaskStore } from '@/stores/taskStore';
const store = useTaskStore();
</script>

<template>
<div class="item-list">
    <h2>Список елементів</h2>
    <ItemRow v-for="item in store.tasks" :key="item.id" :item="item" />
</div>
</template>

<style scoped>

</style>