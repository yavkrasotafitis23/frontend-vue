<script setup lang="ts">
import { ref } from 'vue';

const isPanelVisible = ref(false);
</script>

<template>
<button @click="isPanelVisible = !isPanelVisible">Показати/Сховати панель</button>
<div v-if="isPanelVisible">
  <p>Panel v-if</p>
</div>
<div v-show="isPanelVisible">
  <p>Panel v-show</p>
</div>


</template>

<style scoped></style>
