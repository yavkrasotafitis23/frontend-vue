<script setup lang="ts">
const props = defineProps<{
  item: {
    id: number;
    title: string;
    done: boolean;
  };
}>()

const emit = defineEmits(['delete', 'toggle'])
</script>

<template>
<div class="item-row">
    <p>{{ props.item.title }}</p>
    <p>Status: {{ props.item.done ? 'Done' : 'Pending' }}</p>
    <button @click="emit('delete', props.item.id)">Delete</button>
    <button @click="emit('toggle', props.item.id)">Toggle</button>
</div>
</template>

<style scoped>
.item-row {
  padding: 10px;
  border-bottom: 1px solid #ddd;
}
</style>