<script setup lang="ts">
import { products } from '../assets/product';
</script>

<template>
  <div class="page">
    <h1>Catalog</h1> 
    <div class="catalog-grid">
      <div v-for="product in products" :key="product.id" class="card product-card">
        <div class="product-card__image">
          <img :src="product.image" :alt="product.name" />
        </div>
        <h3 class="product-card__name">{{ product.name }}</h3>
        <p class="product-card__category">{{ product.category }}</p>
        <p class="product-card__price">{{ product.price }} ₴</p>
        <RouterLink
          :to="{ name: 'product-details', params: { id: product.id } }"
          class="btn btn-primary product-card__btn"
        >
          More
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.catalog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 16px;
  margin-top: 24px;
}
 
.product-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
 
.product-card__image img {
  width: 250px;
  aspect-ratio: 1;
  font-size: 2.5rem;
  margin-bottom: 4px;
}
 
.product-card__name {
  margin: 0;
  font-size: 1.05rem;
}
 
.product-card__category {
  margin: 0;
  color: var(--color-text-dim);
  font-size: 0.85rem;
}
 
.product-card__price {
  margin: 4px 0 10px;
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--color-accent);
}
 
.product-card__btn {
  text-align: center;
  margin-top: auto;
}
</style>