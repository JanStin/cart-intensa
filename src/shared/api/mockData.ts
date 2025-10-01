export interface Product {
  id: number;
  name: string;
  price: number;
  picture: string;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export const mockData: Product[] = [
  {
    id: 1,
    name: 'Lorem ipsum',
    price: 111,
    picture: '/images/mock.webp',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean condimentum dui sed velit molestie varius.'
  },
  {
    id: 2,
    name: 'Suspendisse interdum',
    price: 2323,
    picture: '/images/mock.webp',
    description: 'Suspendisse interdum risus id luctus placerat.'
  },
  {
    id: 3,
    name: 'Pellentesque venenatis',
    price: 123123,
    picture: '/images/mock.webp',
    description:
      'Pellentesque venenatis, augue vel semper commodo, sem dui sagittis nulla, in feugiat nibh sapien vel tellus.'
  },
  {
    id: 4,
    name: 'Maecenas',
    price: 1232,
    picture: '/images/mock.webp',
    description: 'Maecenas eleifend semper nulla ac ornare'
  },
  {
    id: 5,
    name: 'Ut ac lacinia nibh',
    price: 123213,
    picture: '/images/mock.webp',
    description: 'Ut ac lacinia nibh'
  },
  {
    id: 6,
    name: 'Praesent efficitur',
    price: 123213,
    picture: '/images/mock.webp',
    description: 'Praesent efficitur rutrum purus, quis fermentum nisi.'
  }
];
