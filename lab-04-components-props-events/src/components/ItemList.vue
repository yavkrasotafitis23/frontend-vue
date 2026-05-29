<script setup lang="ts">
import ItemRow from './ItemRow.vue'

const props = defineProps<{
  items: {
    id: number;
    title: string;
    status: boolean;
  }[];
}>()
</script>

<template>
<div class="item-list">
    <h2>Список елементів</h2>

    <ItemRow v-for="item in props.items" :key="item.id" :item="item" />
</div>
</template>

<style scoped>

</style>