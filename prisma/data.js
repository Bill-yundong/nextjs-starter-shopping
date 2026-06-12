const categories = [
  {
    id: 1,
    name: 'Hats',
    description: 'Things you can wear on your head',
  },
  {
    id: 2,
    name: 'Socks',
    description: 'Things you can wear on your feet',
  },
  {
    id: 3,
    name: 'Shirts',
    description: 'Things you wear on the top half of your body',
  },
];

const products = [
  {
    id: 1,
    name: 'Cool helmet.',
    description: 'A nice helmet to wear on your head',
    price: '19.95',
    image: '/images/helmet.jpg',
    category_id: 1,
    stock: 50,
  },
  {
    id: 2,
    name: 'Grey T-Shirt',
    description: 'A nice shirt that you can wear on your body',
    price: '22.95',
    image: '/images/shirt.jpg',
    category_id: 3,
    stock: 3,
  },
  {
    id: 3,
    name: 'Socks',
    description: 'Cool socks that you can wear on your feet',
    price: '12.95',
    image: '/images/socks.jpg',
    category_id: 2,
    stock: 0,
  },
  {
    id: 4,
    name: 'Sweatshirt',
    description: 'Cool sweatshirt that you can wear on your body',
    price: '12.95',
    image: '/images/sweatshirt.jpg',
    category_id: 3,
    stock: 20,
  },
];

module.exports = {
  products,
  categories,
};
