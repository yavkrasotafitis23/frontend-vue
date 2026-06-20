<script setup lang="ts">
import ItemRow from './ItemRow.vue'

const props = defineProps<{
  items: {
    id: number;
    title: string;
    status: boolean;
  }[];
}>()

const emit = defineEmits(['delete-item', 'toggle-item'])
</script>

<template>
<div class="item-list">
    <h2>Список елементів</h2>

    <ItemRow v-for="item in props.items" :key="item.id" :item="item" 
    @delete-item="emit('delete-item', $event)" 
    @toggle-item="emit('toggle-item', $event)" />
</div>
</template>

<style scoped>

</style>