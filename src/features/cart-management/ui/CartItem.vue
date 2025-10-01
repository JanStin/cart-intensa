<script setup lang="ts">
import { useCartStore } from '@/entities/cart/model/cart.store';
import type { CartItem } from '@/shared/api/mockData';

interface Props {
  item: CartItem;
}

const props = defineProps<Props>();
const className = 'cart-item';
const cartStore = useCartStore();

const handleQuantityChange = (newQuantity: number) => {
  cartStore.updateQuantity(props.item.product.id, newQuantity);
};

const handleRemove = () => {
  cartStore.removeFromCart(props.item.product.id);
};
</script>

<template>
  <div :class="className">
    <div :class="`${className}__image-container`">
      <img :class="`${className}__image`" :src="item.product.picture" alt="" />
    </div>

    <div :class="`${className}__info`">
      <h4 :class="`${className}__title`">{{ item.product.name }}</h4>
      <p :class="`${className}__description`">{{ item.product.description }}</p>
    </div>

    <div :class="`${className}__controls`">
      <div :class="`${className}__quantity`">
        <button
          :class="`${className}__quantity-btn`"
          :disabled="item.quantity <= 1"
          @click="handleQuantityChange(item.quantity - 1)"
        >
          −
        </button>
        <span :class="`${className}__quantity-value`">{{ item.quantity }}</span>
        <button
          :class="`${className}__quantity-btn`"
          @click="handleQuantityChange(item.quantity + 1)"
        >
          +
        </button>
      </div>

      <div :class="`${className}__price`">
        {{ (item.product.price * item.quantity).toLocaleString() }} ₽
      </div>
    </div>

    <button :class="`${className}__remove`" title="Удалить товар" @click="handleRemove">×</button>
  </div>
</template>

<style lang="scss">
$class-name: 'cart-item';

.#{$class-name} {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  border: 1px solid #e0e0e0;
  border-radius: 15px;
  background: #fff;

  &__image-container {
    flex-shrink: 0;
    overflow: hidden;
    height: 100px;
    width: 100px;

    @media screen and (max-width: 520px) {
      display: none;
    }
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__info {
    flex-grow: 1;
  }

  &__title {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 5px;
    color: #333;

    @media screen and (max-width: 520px) {
      font-size: 16px;
    }
  }

  &__description {
    font-size: 10px;
    line-height: 1.4;
    color: #666;
  }

  &__controls {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  &__quantity {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 5px;
    background: #f8fafc;
  }

  &__quantity-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border: none;
    font-size: 12px;
    font-weight: 600;
    background: #fff;
    transition: all 0.3s ease;
    cursor: pointer;

    &:hover:not(:disabled) {
      color: #fff;
      background: #2c5aa0;
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    @media screen and (max-width: 520px) {
      width: 20px;
      height: 20px;
    }
  }

  &__quantity-value {
    min-width: 30px;
    font-weight: 600;
    text-align: center;
  }

  &__price {
    font-size: 15px;
    font-weight: 700;
    color: #2c5aa0;
  }

  &__remove {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    min-width: 32px;
    height: 32px;
    border: none;
    border-radius: 5px;
    font-size: 15px;
    font-weight: 600;
    color: #dc2626;
    background: #fee2e2;
    transition: all 0.3s ease;
    cursor: pointer;

    &:hover {
      background: #dc2626;
      color: #fff;
    }
  }
}
</style>
