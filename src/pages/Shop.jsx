import { Waves } from '../components/Patterns';
import { products, categories, featured } from '../catalog.js';
import Catalog from '../components/Catalog';
import { sitePath } from '../sitePath';
import React, { useState } from 'react';
import { Title } from '../components/Layout';
import { Art, Piece } from '../components/Art';
import Quantity from '../components/Quantity';
import { notify } from '../components/notify';
import { useCart } from '../components/CartContext';
import '../styles/shop.css';

const img = id => sitePath('/images/shop/products/' + id + '.webp');

const heroCoasters = [
  // Design, centre X/Y and size on the 1512 x 386 board, back to front.
  ['pink-heart', 133, 208, 465],
  ['striped-heart', 451, 245, 417],
  ['checker', 1080, 286, 443],
  ['gold-heart', 1466, 282, 452],
  ['daisy', 730, 333, 374],
];

/** Product card. Featured cards on the pin board have no quantity picker. */
function Product({ id, name, price, bg, isFeatured }) {
  const [qty, setQty] = useState(1);
  const cart = useCart();
  function add() {
    const count = isFeatured ? 1 : qty;
    cart.addItem({ category: 'Shop', name, price, image: 'products/' + id }, count);
    notify(`Added ${count} × ${name} to your cart · $${price * count}`);
    setQty(1);
  }
  return <article className={'product pop-parent' + (isFeatured ? ' is-featured' : '')}>
    <div className="product-photo" style={{ background: bg }}>
      <img className="pop-img" src={img(id)} alt={name} loading="lazy" decoding="async"/>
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
  return (
    <div className="shop-page">
      <section className="shop-hero">
        <div className="pat pat-checker" style={{ '--c': '#fce1c6' }}/>
        <h1>Our<span>Shop</span></h1>
        <Art w={1512} h={386} className="shop-hero-art">
          {heroCoasters.map(([design, x, y, size]) =>
            <Piece key={design} src={img(design + '-coaster')}
              x={x - size / 2} y={y - size / 2} w={size} h={size}/>)}
        </Art>
        <div className="paper-edge" aria-hidden="true"/>
      </section>

      <section className="shop-featured edge-wave-bottom">
        <Waves color="#f9cbd7"/>
        <Title top="Featured" bottom="Items"/>
        <ul className="shop-board">
          {featured.map(item =>
            <li key={item.id} className="hover-straighten" style={{
              '--x': item.x / 1184 * 100 + '%', '--y': item.y / 621 * 100 + '%',
              '--width': item.width / 1184 * 100 + '%', '--r': item.r + 'deg',
              '--photo-tilt': (item.photoTilt ?? 0) + 'deg',
            }}>
              <Product {...item} isFeatured/>
            </li>)}
        </ul>
      </section>

      <section className="shop-products">
        <div className="pat pat-checker" style={{ '--c': '#fff5be' }}/>
        <div className="shop-products-upper"><Waves color="#d9f1e5"/></div>
        <Catalog type="shop" allPageSize={15} categories={categories} items={products}
          renderItem={item => <Product {...item}/>}/>
      </section>
    </div>
  );
}
