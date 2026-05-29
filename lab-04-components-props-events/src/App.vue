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

function addItem(newItem: Omit<Task, 'id'>) {
  const id = items.value.length > 0 ? items.value[items.value.length - 1]!.id + 1 : 1;
  items.value.push({ id, ...newItem });
}

</script>

<template>
  <div class="app">
    <ItemForm @add-item="addItem" />
    <ItemList :items="items" />
  </div>
</template>

<style scoped>
</style>
