<script setup lang="ts">

</script>

<template>
    <header class="navbar">
    <div class="navbar__inner">
      <nav class="navbar__links">
        <RouterLink :to="{name: 'home'}" class="navbar__link" exact-active-class="navbar__link--active">
          Home
        </RouterLink>
        <RouterLink :to="{name: 'catalog'}" class="navbar__link" exact-active-class="navbar__link--active">
          Catalog
        </RouterLink>
        <RouterLink :to="{name: 'about'}" class="navbar__link" exact-active-class="navbar__link--active">
          About
        </RouterLink>
        <RouterLink :to="{name: 'profile'}" class="navbar__link" exact-active-class="navbar__link--active">
          Profile
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  background: #1e293b;
  border-bottom: 1px solid #334155;
  position: sticky;
  top: 0;
  z-index: 10;
}

.navbar__inner {
  max-width: 1000px;
  margin: 0 auto;
  padding: 14px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.navbar__links {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.navbar__link {
  padding: 8px 14px;
  border-radius: 10px;
  color: var(--color-text-dim);
  font-weight: 500;
}
 
.navbar__link:hover {
  background: #273449;
  color: #e2e8f0;
  text-decoration: none;
}
 
.navbar__link--active {
  background: #38bdf8;
  color: #0f172a;
}
 
.navbar__link--active:hover {
  background: #0ea5e9;
  color: #0f172a;
}
</style>