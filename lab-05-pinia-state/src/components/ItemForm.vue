<script setup lang="ts">
import { useTaskStore } from '@/stores/taskStore';

interface TaskFormElements extends HTMLFormControlsCollection {
  title: HTMLInputElement;
}

interface TaskForm extends HTMLFormElement {
  elements: TaskFormElements;
}

const store = useTaskStore();

function addItem(e: Event) {
    const target = e.currentTarget as TaskForm;
    const input = target.elements.title;
    if (input.value.trim() === '' || input.value.length <= 3) {
        return;
    }

    store.addTask(input.value);
    input.value = '';
}
</script>

<template>
  <form class="item-form" @submit.prevent="addItem">
    <h2>Додайте новий елемент</h2>
    <input name="title" type="text" placeholder="Назва елемента" />
    <button type="submit">Додати</button>
  </form>
</template>

<style scoped>

</style>