<script setup lang="ts">
import { useRoute } from 'vue-router';
import { products } from '../assets/product';

const route = useRoute();
const product = products.find((el) => el.id === route.params.id)!;
</script>

<template>
  <div class="page">
    <div class="card product-details">
        <img :src="product.image" class="product-details__image" />
        <div>
          <h1>{{ product.name }}</h1>
          <p class="product-details__category">{{ product.category }}</p>
          <p class="product-details__price">{{ product.price }} ₴</p>
          <p>{{ product.description }}</p>
          <p class="product-details__id">ID товару: {{ route.params.id }}</p>
        </div>
      </div>
  </div>
</template>

<style scoped>

</style>