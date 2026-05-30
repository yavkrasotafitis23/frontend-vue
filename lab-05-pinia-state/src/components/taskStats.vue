<script setup lang="ts">
import { useTaskStore } from '@/stores/taskStore';

const store = useTaskStore();
</script>

<template>
<div>
    <p>Total: {{ store.totalCount }}</p>
    <p>Done: {{ store.doneCount }}</p>
    <p>Active: {{ store.activeCount }}</p>
</div>
</template>

<style scoped>

</style>