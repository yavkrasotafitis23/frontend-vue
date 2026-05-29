<script setup lang="ts">
import { ref } from 'vue';
import ItemForm from './components/ItemForm.vue'
import ItemList from './components/ItemList.vue'

interface Task {
  id: number;
  title: string;
  status: boolean;
}

const items = ref<Task[]>([
  {
    id: 1,
    title: 'Complete Vue homework',
    status: false
  },
  {
    id: 2,
    title: 'Read Java documentation',
    status: true
  },
  {
    id: 3,
    title: 'Prepare database report',
    status: false
  }
])

</script>

<template>
  <div class="app">
    <ItemForm />
    <ItemList :items="items" />
  </div>
</template>

<style scoped>
</style>
