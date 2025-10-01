<script setup lang="ts">
import { useSeoMeta } from 'nuxt/app';
import { onMounted } from 'vue';
import { useCartStore } from '@/entities/cart/model/cart.store';

const className = 'cart-page';
const cartStore = useCartStore();

useSeoMeta({
  title: 'Корзина - Магазин',
  description: 'Товары в вашей корзине'
});

onMounted(() => {
  cartStore.loadFromLocalStorage();
});

const handleQuantityChange = (productId: number, newQuantity: number) => {
  cartStore.updateQuantity(productId, newQuantity);
};

const handleRemoveItem = (productId: number) => {
  cartStore.removeFromCart(productId);
};

const handleClearCart = () => {
  if (confirm('Очистить всю корзину?')) {
    cartStore.clearCart();
  }
};
</script>

<template>
  <div :class="className">
    <main :class="`${className}__main`">
      <div class="container">
        <div :class="`${className}__header`">
          <h1 :class="`${className}__title`">Корзина</h1>
        </div>

        <div v-if="cartStore.totalItems === 0" :class="`${className}__empty`">
          <h2 :class="`${className}__empty-title`">Корзина пуста</h2>
          <NuxtLink to="/" :class="`${className}__empty-button`"> Перейти в каталог </NuxtLink>
        </div>

        <div v-else :class="`${className}__content`">
          <div :class="`${className}__items`">
            <EntityCartItem
              v-for="item in cartStore.items"
              :key="item.product.id"
              :item="item"
              @quantity-change="handleQuantityChange(item.product.id, $event)"
              @remove="handleRemoveItem(item.product.id)"
            />
          </div>

          <EntityCartSummary
            :total-items="cartStore.totalItems"
            :total-price="cartStore.totalPrice"
            @clear-cart="handleClearCart"
          />
        </div>
      </div>
    </main>
  </div>
</template>

<style lang="scss">
$class-name: 'cart-page';

.#{$class-name} {
  min-height: 100vh;
  background: #f8fafc;

  &__main {
    padding: 20px 0;
  }

  &__header {
    margin-bottom: 20px;
  }

  &__title {
    font-size: 20px;
    font-weight: 700;
    color: #333;
  }

  &__empty {
    padding: 4rem 20px;
    border: 2px dashed #e0e0e0;
    border-radius: 15px;
    text-align: center;
    background: #fff;
  }

  &__empty-title {
    margin-bottom: 10px;
    font-size: 15px;
    font-weight: 600;
    color: #333;
  }

  &__empty-button {
    display: inline-block;
    padding: 15px 20px;
    border-radius: 10px;
    text-decoration: none;
    font-weight: 600;
    color: #fff;
    background: #2c5aa0;
    transition: background-color 0.3s ease;

    &:hover {
      opacity: 0.8;
    }
  }

  &__content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: start;
    gap: 20px;
    width: 100%;

    @media screen and (max-width: 1024px) {
      grid-template-columns: 1fr;
    }
  }

  &__items {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
}
</style>
