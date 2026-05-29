<script setup lang="ts">
const props = defineProps<{
  item: {
    id: number;
    title: string;
    status: boolean;
  };
}>()
</script>

<template>
  <div class="item-row">
    <p>{{ props.item.title }}</p>
    <p>Status: {{ props.item.status ? 'Done' : 'Pending' }}</p>
  </div>
</template>

<style scoped>
.item-row {
  padding: 10px;
  border-bottom: 1px solid #ddd;
}
</style>