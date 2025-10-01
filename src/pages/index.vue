<script setup lang="ts">
import { useSeoMeta } from 'nuxt/app';
import { mockData } from '@/shared/api/mockData';

const className = "catalog-page";
const mockProducts = mockData;

useSeoMeta({
  title: 'Каталог товаров - Магазин',
  description: 'Лучшие товары по выгодным ценам'
});
</script>

<template>
  <div :class="className">
    <main :class="`${className}__main`">
      <div class="container">
        <div :class="`${className}__header`">
          <h1 :class="`${className}__title`">Каталог товаров</h1>
        </div>

        <div :class="`${className}__grid`">
          <EntityProductCard
            v-for="product in mockProducts"
            :key="product.id"
            :product="product"
          />
        </div>
      </div>
    </main>
  </div>
</template>

<style lang="scss">
$class-name: "catalog-page";

.#{$class-name} {
  min-height: 100vh;
  background: #f8fafc;

  &__main {
    padding: 20px 0;
  }

  &__header {
    margin-bottom: 30px;
    text-align: center;
  }

  &__title {
    margin-bottom: 10px;
    font-size: 20px;
    font-weight: 700;
    color: #333;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 20px;
  }
}
</style>
