<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();
function handleBack() {
  router.back();
}
</script>

<template>
  <div class="page not-found">
    <div class="not-found__code">404</div>
    <h1>Page Not Found</h1>

    <div class="not-found__actions">
      <a @click.prevent="handleBack">Back</a>
      <RouterLink :to="{name: 'home'}" class="btn btn-primary">Home</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  text-align: center;
  padding-top: 64px;
}
 
.not-found__code {
  font-size: 5rem;
  font-weight: 800;
  color: var(--color-accent);
  line-height: 1;
}
 
.not-found__actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 24px;
}
</style>