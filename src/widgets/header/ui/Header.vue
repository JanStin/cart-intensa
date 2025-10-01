<script setup lang="ts">
import { onMounted } from 'vue';
import { useCartStore } from '~/entities/cart/model/cart.store';

const className = "header";
const cartStore = useCartStore();

onMounted(() => {
  cartStore.loadFromLocalStorage();
});
</script>

<template>
  <header :class="className">
    <div :class="`${className}__container`">
      <NuxtLink :to="'/'" :class="`${className}__logo`">
        Магазин
      </NuxtLink>
      <nav :class="`${className}__nav`">
        <NuxtLink :to="'/'" :class="`${className}__link`">
          Каталог
        </NuxtLink>
        <NuxtLink :to="'/cart'" :class="`${className}__link ${className}__link--cart`">
          Корзина
          <span v-if="cartStore.totalItems > 0" :class="`${className}__cart-count`">
            {{ cartStore.totalItems }}
          </span>
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>

<style lang="scss">
$class-name: "header";

.#{$class-name} {
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid #000;
  background-color: #fff;

  &__container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px;
  }

  &__logo {
    color: #2c5aa0;
    text-decoration: none;
  }

  &__nav {
    display: flex;
    gap: 20px;
    align-items: center;
  }

  &__link {
    position: relative;
    font-weight: 500;
    color: #666;
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: #2c5aa0;
    }

    &--cart {
      display: flex;
      align-items: center;
      gap: 10px;
    }
  }

  &__cart-count {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    font-size: 12px;
    font-weight: 600;
    color: #fff;
    background: #2c5aa0;
  }
}
</style>
