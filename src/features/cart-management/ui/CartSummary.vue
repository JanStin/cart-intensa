<script setup lang="ts">
import { useCartStore } from '@/entities/cart/model/cart.store';

const className = 'cart-summary';
const cartStore = useCartStore();

const handleClearCart = () => {
  if (confirm('Очистить всю корзину?')) {
    cartStore.clearCart();
  }
};
</script>

<template>
  <div :class="className">
    <div :class="`${className}__item`">
      <span :class="`${className}__label`">Товаров:</span>
      <span :class="`${className}__value`">{{ cartStore.totalItems }} шт.</span>
    </div>

    <div :class="`${className}__item`">
      <span :class="`${className}__label`">Общая стоимость:</span>
      <span :class="`${className}__value ${className}__value--total`">
        {{ cartStore.totalPrice.toLocaleString() }} ₽
      </span>
    </div>

    <div :class="`${className}__actions`">
      <button
        v-if="cartStore.totalItems > 0"
        :class="`${className}__button`"
        @click="handleClearCart"
      >
        Очистить корзину
      </button>

      <button
        v-if="cartStore.totalItems > 0"
        :class="`${className}__button ${className}__button--primary`"
      >
        Оформить заказ
      </button>
    </div>
  </div>
</template>

<style lang="scss">
$class-name: 'cart-summary';

.#{$class-name} {
  padding: 15px;
  border: 1px solid #e0e0e0;
  border-radius: 15px;
  background: #fff;

  &__item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 0;
    border-bottom: 1px solid #f0f0f0;

    &:last-of-type {
      border-bottom: none;
    }
  }

  &__label {
    font-size: 15px;
    color: #666;
  }

  &__value {
    font-size: 12px;
    font-weight: 600;
    color: #333;

    &--total {
      font-size: 15px;
      color: #2c5aa0;
    }
  }

  &__actions {
    display: flex;
    gap: 15px;
    margin-top: 15px;
  }

  &__button {
    flex: 1;
    padding: 15px 15px;
    border: none;
    border-radius: 10px;
    font-weight: 600;
    font-size: 15px;
    transition: all 0.3s ease;
    cursor: pointer;

    &:hover {
      opacity: 0.7;
    }

    &--primary {
      background-color: #2c5aa0;
      color: #fff;
    }
  }
}
</style>
