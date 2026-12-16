export const drinks = [
  ['iced', 'Iced Coffee', [
    ['Cold Brew', 'coldbrew'], ['Iced Americano', 'icedamericano'], ['Iced Cappuccino', 'icedcapp'],
    ['Iced Latte', 'icedlatte'], ['Iced Macchiato', 'icedmacchiato'],
  ]],
  ['hot', 'Hot Coffee', [
    ['Espresso', 'espresso'], ['Americano', 'americano'], ['Cappuccino', 'cappuccino'],
    ['Café Latte', 'cafelatte'], ['Latte Macchiato', 'lattemacchiato'],
  ]],
  ['others', 'Others', [
    ['Matcha', 'matcha'], ['Hot Chocolate', 'hotchoc'], ['Lemonade', 'lemonade'], ['Tea', 'tea'], ['Water', 'water'],
  ]],
];

export const drinkPrice = 3;

export const categories = [
  { id: 'lamps', label: 'Crystal Lamps' },
  { id: 'coasters', label: 'Coasters' },
  { id: 'mugs', label: 'Mugs' },
  { id: 'blankets', label: 'Blankets' },
];

// Keep a mix of designs in a stable order across pages.
export const products = [
  { id: 'moon-lamp', category: 'lamps', name: 'Moon Snowglobe', price: 12, bg: '#fff5be' },
  { id: 'pink-heart-coaster', category: 'coasters', name: 'Handmade Coaster', price: 14, bg: '#ffcedb' },
  { id: 'pink-blanket', category: 'blankets', name: 'Pink Blanket', price: 7, bg: '#b9dcc9' },
  { id: 'pink-bow-mug', category: 'mugs', name: 'Pink Bow Mug', price: 7, bg: '#e3faf1' },
  { id: 'striped-heart-coaster', category: 'coasters', name: 'Striped Heart Coaster', price: 7, bg: '#ffe1c5' },
  { id: 'red-bow-mug', category: 'mugs', name: 'Red Bow Mug', price: 7, bg: '#fff5be' },
  { id: 'snowman-lamp', category: 'lamps', name: 'Snowman Lamp', price: 12, bg: '#ffcedb' },
  { id: 'charcoal-blanket', category: 'blankets', name: 'Charcoal Blanket', price: 7, bg: '#b9dcc9' },
  { id: 'yellow-bow-mug', category: 'mugs', name: 'Yellow Mug', price: 5, bg: '#e3faf1' },
  { id: 'gold-heart-coaster', category: 'coasters', name: 'Gold Heart Coaster', price: 7, bg: '#ffe1c5' },
  { id: 'birthday-lamp', category: 'lamps', name: 'Birthday Lamp', price: 12, bg: '#fff5be' },
  { id: 'bear-mug', category: 'mugs', name: 'Bear Mug', price: 7, bg: '#ffcedb' },
  { id: 'beige-blanket', category: 'blankets', name: 'Beige Blanket', price: 20, bg: '#b9dcc9' },
  { id: 'skyline-lamp', category: 'lamps', name: 'Skyline Lamp', price: 12, bg: '#e3faf1' },
  { id: 'daisy-coaster', category: 'coasters', name: 'Daisy Coaster', price: 7, bg: '#ffe1c5' },
  { id: 'rain-cloud-lamp', category: 'lamps', name: 'Rain Cloud Lamp', price: 12, bg: '#fff5be' },
  { id: 'red-flower-mug', category: 'mugs', name: 'Red Flower Mug', price: 7, bg: '#ffcedb' },
  { id: 'peppermint-coaster', category: 'coasters', name: 'Peppermint Coaster', price: 7, bg: '#b9dcc9' },
  { id: 'royal-blue-blanket', category: 'blankets', name: 'Royal Blue Blanket', price: 7, bg: '#e3faf1' },
  { id: 'solar-system-lamp', category: 'lamps', name: 'Solar System Lamp', price: 12, bg: '#ffe1c5' },
  { id: 'checker-coaster', category: 'coasters', name: 'Checker Coaster', price: 7, bg: '#fff5be' },
  { id: 'blue-flower-mug', category: 'mugs', name: 'Blue Flower Mug', price: 7, bg: '#ffcedb' },
  { id: 'galaxy-lamp', category: 'lamps', name: 'Galaxy Lamp', price: 12, bg: '#b9dcc9' },
  { id: 'lemon-coaster', category: 'coasters', name: 'Lemon Coaster', price: 7, bg: '#e3faf1' },
  { id: 'heart-mug', category: 'mugs', name: 'Heart Mug', price: 7, bg: '#ffe1c5' },
  { id: 'ivory-blanket', category: 'blankets', name: 'Ivory Blanket', price: 7, bg: '#fff5be' },
  { id: 'ferris-wheel-lamp', category: 'lamps', name: 'Ferris Wheel Lamp', price: 12, bg: '#ffcedb' },
  { id: 'orange-coaster', category: 'coasters', name: 'Orange Coaster', price: 7, bg: '#b9dcc9' },
  { id: 'heart-cloud-lamp', category: 'lamps', name: 'Heart Cloud Lamp', price: 12, bg: '#e3faf1' },
  { id: 'yellow-flower-mug', category: 'mugs', name: 'Yellow Flower Mug', price: 7, bg: '#ffe1c5' },
  { id: 'watermelon-coaster', category: 'coasters', name: 'Watermelon Coaster', price: 7, bg: '#fff5be' },
  { id: 'moon-bunny-lamp', category: 'lamps', name: 'Moon Bunny Lamp', price: 12, bg: '#ffcedb' },
  { id: 'strawberry-coaster', category: 'coasters', name: 'Strawberry Coaster', price: 7, bg: '#b9dcc9' },
];

// Centres, card widths and rotations on the 1184 x 621 pin board.
export const featured = [
  { id: 'moon-lamp', x: 177, y: 256, width: 249, r: 8, bg: '#fff5be' },
  { id: 'pink-heart-coaster', x: 458, y: 396, width: 245, r: -9, bg: '#ffb2ca' },
  { id: 'beige-blanket', x: 724, y: 222, width: 228, r: 2, bg: '#95bea9', photoTilt: -28 },
  { id: 'yellow-bow-mug', x: 1002, y: 354, width: 269, r: 8, bg: '#e6faf3' },
].map(position => ({ ...products.find(item => item.id === position.id), ...position }));
