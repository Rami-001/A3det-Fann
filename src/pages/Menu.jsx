import { sitePath } from '../sitePath';
import React, { useState } from 'react';
import { Art, Piece } from '../components/Art';
import Quantity from '../components/Quantity';
import { notify } from '../components/notify';
import { useCart } from '../components/CartContext';
import '../styles/cafe.css';

const PRICE = 3;
const img = name => sitePath('/images/cafe/' + name + '.webp');

const categories = [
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
  const [active, setActive] = useState('iced');
  function jump(id) {
    setActive(id);
    document.getElementById('drinks-' + id).scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  return (
    <div className="cafe-page">
      <section className="cafe-hero">
        <div className="pat pat-waves-v" style={{ '--c': '#bcdccd' }}/>
        <h1>Slow<span>Sips</span></h1>
        {/* Cups and polaroids keep the Figma composition and scale as one picture */}
        <Art w={1512} h={523} className="cafe-hero-art">
          <Piece src={img('polaroid-l')} x={34} y={-223} w={477} h={533} className="bob cafe-polaroid"/>
          <Piece src={img('polaroid-r')} x={1094} y={-109} w={384} h={384} className="bob bob-late cafe-polaroid"/>
          <Piece src={img('scallop-yellow-big')} x={496} y={121} w={520} h={525} className="spin-slow"/>
          <Piece src={img('cup-capp')} x={267} y={190} w={337} h={372} className="hover-straighten"/>
          <Piece src={img('cup-matcha')} x={382} y={35} w={474} h={621} className="hover-straighten"/>
          <Piece src={img('cup-latte')} x={607} y={0} w={677} h={702} className="hover-straighten"/>
          <Piece src={img('cup-matchahot')} x={1087} y={180} w={369} h={416} className="hover-straighten"/>
          <Piece src={sitePath('/images/shared/paper-edge.webp')} x={-50} y={437} w={1611} h={172}/>
        </Art>
      </section>

      <section className="cafe-drinks">
        <div className="pat pat-checker" style={{ '--c': '#fff5be' }}/>
        <div className="cafe-drinks-lower edge-wave-top"><div className="pat pat-waves-v" style={{ '--c': '#d9f1e5' }}/></div>
        <div className="cafe-tabs" role="tablist" aria-label="Drink categories">
          {categories.map(([id, label]) =>
            <button key={id} className={'pill tab-' + id} role="tab" aria-selected={active === id} onClick={() => jump(id)}>{label}</button>)}
        </div>
        {categories.map(([id, label, drinks]) =>
          <ul key={id} id={'drinks-' + id} className="cafe-grid" aria-label={label}>
            {drinks.map(([name, image]) => <li key={name} data-reveal><DrinkCard name={name} image={image}/></li>)}
          </ul>)}
      </section>
    </div>
  );
}
