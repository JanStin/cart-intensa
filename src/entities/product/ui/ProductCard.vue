<script setup lang="ts">
import type { Product } from '@/shared/api/mockData';
import { useCartStore } from '@/entities/cart/model/cart.store';

interface Props {
  product: Product;
}

const props = defineProps<Props>();
const className = 'product-card';
const cartStore = useCartStore();

const handleAddToCart = () => {
  cartStore.addToCart(props.product);
};
</script>

<template>
  <div :class="className">
    <div :class="`${className}__image-container`">
      <img :class="`${className}__image`" :src="product.picture" alt="" />
    </div>
    <div :class="`${className}__content`">
      <h3 :class="`${className}__title`">{{ product.name }}</h3>
      <p :class="`${className}__description`">{{ product.description }}</p>
      <div :class="`${className}__footer`">
        <span :class="`${className}__price`">{{ product.price.toLocaleString() }} ₽</span>
        <button :class="`${className}__button`" @click="handleAddToCart">
          В корзину
          <span
            v-if="cartStore.getItemQuantity(product.id) > 0"
            :class="`${className}__button-count`"
          >
            {{ cartStore.getItemQuantity(product.id) }}
          </span>
        </button>
        <button
          v-if="cartStore.getItemQuantity(product.id) > 0"
          :class="`${className}__button`"
          @click="cartStore.updateQuantity(product.id, cartStore.getItemQuantity(product.id) - 1)"
        >
          −
        </button>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
$class-name: 'product-card';

.#{$class-name} {
  overflow: hidden;
  height: 100%;
  border: 1px solid #e0e0e0;
  border-radius: 15px;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }

  &__image-container {
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 200px;
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__content {
    display: flex;
    flex-direction: column;
    height: calc(100% - 200px);
    padding: 15px;
  }

  &__title {
    margin-bottom: 10px;
    font-size: 15px;
    font-weight: 600;
    color: #333;
  }

  &__description {
    flex-grow: 1;
    margin-bottom: 15px;
    font-size: 12px;
    line-height: 1.5;
    color: #666;
  }

  &__footer {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-top: auto;
  }

  &__price {
    font-size: 15px;
    font-weight: 700;
    color: #2c5aa0;
  }

  &__button {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px;
    border: none;
    border-radius: 20px;
    font-weight: 600;
    color: #fff;
    background-color: #2c5aa0;
    transition: all 0.3s ease;
    cursor: pointer;

    &:hover {
      opacity: 0.8;
    }
  }

  &__button-count {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    font-size: 15px;
    font-weight: 700;
    background: #fff;
    color: #2c5aa0;
  }
}
</style>
