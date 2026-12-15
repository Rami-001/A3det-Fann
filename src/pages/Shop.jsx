import { sitePath } from '../sitePath';
import React, { useState } from 'react';
import { Title } from '../components/Layout';
import { Art, Piece } from '../components/Art';
import Quantity from '../components/Quantity';
import { notify } from '../components/notify';
import { useCart } from '../components/CartContext';
import '../styles/shop.css';

const img = name => sitePath('/images/shop/' + name + '.webp');

// Featured items on the pin board: x / y = card centre on the 1184 x 621 board, r = tilt
const featured = [
  { name: 'Moon Snowglobe', price: 12, image: 'snowglobe-rot', bg: '#fff5be', x: 213, y: 229, r: 6 },
  { name: 'Handmade Coaster', price: 14, image: 'coaster', bg: '#ffb3c9', x: 460, y: 432, r: -8 },
  { name: 'Beige Blanket', price: 20, image: 'blanket-beige-rot', bg: '#9ac6ae', x: 733, y: 222, r: -2 },
  { name: 'Yellow Mug', price: 5, image: 'yellow-mug', bg: '#e9fff7', x: 1056, y: 362, r: 7 },
];

const categories = [
  { id: 'snowglobes', label: 'Snowglobes', count: 5, item: { name: 'Moon Snowglobe', price: 12, image: 'snowglobe', bg: '#fff5be' } },
  { id: 'coasters', label: 'Coasters', count: 5, item: { name: 'Heart Coaster', price: 7, image: 'coaster', bg: '#ffb3c9' } },
  { id: 'mugs', label: 'Mugs', count: 5, item: { name: 'Flowers Mug', price: 7, image: 'flowers-mug-rot', bg: '#b9dcc9', big: true } },
  { id: 'blankets', label: 'Blankets', count: 4, item: { name: 'Pink Blanket', price: 7, image: 'blanket-pink', bg: '#ffdce5' } },
];

/** Product card. Featured cards on the pin board have no quantity picker. */
function Product({ name, price, image, bg, big, isFeatured }) {
  const [qty, setQty] = useState(1);
  const cart = useCart();
  function add() {
    const count = isFeatured ? 1 : qty;
    cart.addItem({ category: 'Shop', name, price, image }, count);
    notify(`Added ${count} × ${name} to your cart · $${price * count}`);
    setQty(1);
  }
  return <article className={'product pop-parent' + (isFeatured ? ' is-featured' : '')}>
    <div className="product-photo" style={{ background: bg }}>
      <img className={'pop-img' + (big ? ' is-big' : '')} src={img(image)} alt={name} loading="lazy" decoding="async"/>
    </div>
    <h3>{name}</h3>
    <p className="product-price">${price}</p>
    <div className="product-actions">
      {!isFeatured && <Quantity value={qty} onChange={setQty} label={name + ' quantity'}/>}
      <button className="button" onClick={add}>Add to Cart</button>
    </div>
  </article>;
}

export default function Shop() {
  const [active, setActive] = useState('snowglobes');
  function jump(id) {
    setActive(id);
    document.getElementById('shop-' + id).scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  return (
    <div className="shop-page">
      <section className="shop-hero">
        <div className="pat pat-checker" style={{ '--c': '#fce1c6' }}/>
        <h1>Our<span>Shop</span></h1>
        <Art w={1512} h={386} className="shop-hero-art">
          <Piece src={img('coasters')} x={0} y={0} w={1512} h={669} alt=""/>
          <Piece src={sitePath('/images/shared/paper-edge.webp')} x={-64} y={335} w={1611} h={172}/>
        </Art>
      </section>

      <section className="shop-featured edge-wave-bottom">
        <div className="pat pat-waves-v" style={{ '--c': '#f9cbd7' }}/>
        <Title top="Featured" bottom="Items"/>
        {/* Desktop: the pin board from Figma */}
        <Art w={1184} h={621} className="shop-board">
          <Piece src={img('board-grid')} x={0} y={0} w={1184} h={621}/>
          <Piece src={img('board-border')} x={0} y={0} w={1184} h={621}/>
          {featured.map(item =>
            <Piece key={item.name} x={item.x - 125} y={item.y - 162} w={249} h={323} className="hover-straighten" style={{ '--r': item.r + 'deg' }}>
              <Product {...item} isFeatured/>
            </Piece>)}
        </Art>
        {/* Tablet and phone: the same cards in a grid */}
        <ul className="shop-board-list">
          {featured.map(item =>
            <li key={item.name} className="hover-straighten" style={{ '--r': item.r * .6 + 'deg' }}><Product {...item} isFeatured/></li>)}
        </ul>
      </section>

      <section className="shop-products">
        <div className="pat pat-checker" style={{ '--c': '#fff5be' }}/>
        <div className="shop-products-upper"><div className="pat pat-waves-v" style={{ '--c': '#d9f1e5' }}/></div>
        <div className="shop-tabs" role="tablist" aria-label="Product categories">
          {categories.map(({ id, label }) =>
            <button key={id} className={'pill tab-' + id} role="tab" aria-selected={active === id} onClick={() => jump(id)}>{label}</button>)}
        </div>
        {categories.map(({ id, label, count, item }) =>
          <ul key={id} id={'shop-' + id} className="shop-grid" aria-label={label}>
            {Array.from({ length: count }, (_, i) => <li key={i} className="hover-lift" data-reveal><Product {...item}/></li>)}
          </ul>)}
      </section>
    </div>
  );
}
