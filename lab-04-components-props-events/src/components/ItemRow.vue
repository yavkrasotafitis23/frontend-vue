<script setup lang="ts">
const props = defineProps<{
  item: {
    id: number;
    title: string;
    status: boolean;
  };
}>()
const emit = defineEmits(['delete-item', 'toggle-item'])
</script>

<template>
<div class="item-row">
    <p>{{ props.item.title }}</p>
    <p>Status: {{ props.item.status ? 'Done' : 'Pending' }}</p>
    <button @click="$emit('delete-item', props.item.id)">Delete</button>
    <button @click="$emit('toggle-item', props.item.id)">Toggle</button>
</div>
</template>

<style scoped>
.item-row {
  padding: 10px;
  border-bottom: 1px solid #ddd;
}
</style>