<script setup lang="ts">
const emit = defineEmits(['add-item'])

interface TaskFormElements extends HTMLFormControlsCollection {
  title: HTMLInputElement;
}

interface TaskForm extends HTMLFormElement {
  elements: TaskFormElements;
}

function addItem(e: Event) {
    const target = e.currentTarget as TaskForm;
    const input = target.elements.title;
    if (input.value.trim() === '' || input.value.length <= 3) {
        return;
    }

    emit('add-item', {
        title: input.value,
        status: false
    });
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