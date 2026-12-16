import { Waves } from '../components/Patterns';
import { drinks, drinkPrice as PRICE } from '../catalog.js';
import Catalog from '../components/Catalog';
import { sitePath } from '../sitePath';
import React, { useState } from 'react';
import { Art, Piece } from '../components/Art';
import Quantity from '../components/Quantity';
import { notify } from '../components/notify';
import { useCart } from '../components/CartContext';
import '../styles/cafe.css';

const img = name => sitePath('/images/cafe/' + name + '.webp');
const categories = drinks.map(([id, label]) => ({ id, label }));
const menuItems = drinks.flatMap(([category, , list]) =>
  list.map(([name, image]) => ({ id: category + '-' + name, category, name, image })));

function DrinkCard({ name, image }) {
  const [qty, setQty] = useState(1);
  const cart = useCart();
  function add() {
    cart.addItem({ category: 'Cafe', name, price: PRICE, image }, qty);
    notify(`Added ${qty} × ${name} to your cart · ${qty * PRICE}$`);
    setQty(1);
  }
  return <article className="drink hover-lift">
    <h3>{name}</h3>
    <img className="pop-img" src={img(image)} alt={name} loading="lazy" decoding="async"/>
    <Quantity value={qty} onChange={setQty} label={name + ' quantity'}/>
    <button className="button" onClick={add}>Add to Cart {PRICE}$</button>
  </article>;
}

export default function Menu() {
  return (
    <div className="cafe-page">
      <section className="cafe-hero">
        <Waves color="#bcdccd"/>
        <h1>Slow<span>Sips</span></h1>
        {/* Cups and polaroids keep the Figma composition and scale as one picture */}
        <Art w={1512} h={523} className="cafe-hero-art">
          <Piece src={img('polaroid-l')} x={34} y={-223} w={477} h={533} className="bob cafe-polaroid"/>
          <Piece src={img('polaroid-r')} x={1094} y={-109} w={384} h={384} className="bob bob-late cafe-polaroid"/>
          <Piece x={496} y={121} w={520} h={525} className="flower spin-slow" style={{ background: '#fff6be' }}/>
          <Piece src={img('cup-capp')} x={267} y={190} w={337} h={372} className="hover-straighten"/>
          <Piece src={img('cup-matcha')} x={382} y={35} w={474} h={621} className="hover-straighten"/>
          <Piece src={img('cup-latte')} x={558} y={-12} w={677} h={702} className="hover-straighten"/>
          <Piece src={img('cup-matchahot')} x={939} y={198} w={369} h={416} className="hover-straighten"/>
        </Art>
        <div className="paper-edge" aria-hidden="true"/>
      </section>

      <section className="cafe-drinks">
        <div className="pat pat-checker" style={{ '--c': '#fff5be' }}/>
        <div className="cafe-drinks-lower edge-wave-top"><Waves color="#d9f1e5"/></div>
        <Catalog type="cafe" categories={categories} items={menuItems}
          renderItem={item => <DrinkCard {...item}/>}/>
      </section>
    </div>
  );
}
