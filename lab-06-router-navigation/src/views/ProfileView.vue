<script setup lang="ts">
import { RouterLink } from 'vue-router';


</script>

<template>
  <div class="page">
    <h1>Profile</h1>
 
    <nav class="profile-tabs">
      <RouterLink
        :to="{name: 'info'}"
        class="profile-tabs__link"
        active-class="profile-tabs__link--active"
      >
        Info
      </RouterLink>
      <RouterLink
         :to="{name: 'settings'}"
        class="profile-tabs__link"
        active-class="profile-tabs__link--active"
      >
        Settings
      </RouterLink>
    </nav>

    <div class="card">
      <router-view />
    </div>
  </div>
</template>

<style scoped>

</style>