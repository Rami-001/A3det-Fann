import { sitePath, currentPage } from '../sitePath';
import React, { useRef, useState } from 'react';
import { useCart } from './CartContext';

const links = [
  ['Activities', '/activities'], ['Workshops', '/workshops'], ['Café', '/cafe'],
  ['Shop', '/shop'], ['Groups', '/groups'], ['About', '/about'], ['Contact', '/contact']
];

function Brand() {
  return <a className="brand" href={sitePath('/')}>{["/", "/activities", "/workshops", "/cafe", "/shop", "/groups", "/about", "/contact", "/blind-date", "/mug-drawing", "/booking", "/booking/confirmed"].includes(currentPage) ? <img src={sitePath('/images/brand/logo.webp')} alt="A3det Fann"/> : "A3det Fann"}</a>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const cartDialog = useRef(null);
  const cart = useCart();
  const orderMessage = [
    'Hello, I would like to confirm this order:',
    ...cart.items.map(item =>
      `- ${item.category || 'Shop'}: ${item.quantity} x ${item.name} ($${item.price} each; $${item.quantity * item.price} total)`
    ),
    `Subtotal: $${cart.subtotal}`,
    'Please confirm my order.',
  ].join('\n');
  function closeOnEscape(event) {
    if (open && event.key === 'Escape') {
      setOpen(false);
      toggle.current?.focus();
    }
  }
  const link = ([label, url]) => <a key={label} href={sitePath(url)} onClick={() => setOpen(false)}
    aria-current={currentPage === url ? 'page' : undefined}>{label}</a>;
  return <header className="site-header" data-open={open} onKeyDown={closeOnEscape}>
    <button className="menu-toggle" ref={toggle} aria-expanded={open}
      aria-controls="explore-links studio-links" onClick={() => setOpen(!open)}>Menu</button>
    <Brand/>
    <nav id="explore-links" aria-label="Explore">{links.slice(0,4).map(link)}</nav>
    <div className="header-end">
      <nav id="studio-links" aria-label="Studio">{links.slice(4).map(link)}</nav>
      <div className="header-buttons">
        <a className="button" href={sitePath('/booking')} onClick={() => setOpen(false)}>Book Now</a>
        <button className="button header-cart" type="button" aria-haspopup="dialog"
          aria-label={`Cart, ${cart.itemCount} ${cart.itemCount === 1 ? 'item' : 'items'}`}
          onClick={() => cartDialog.current?.showModal()}>
          Cart ({cart.itemCount})
        </button>
      </div>
    </div>
    <dialog className="cart-dialog" ref={cartDialog} aria-labelledby="cart-title">
      <div className="cart-dialog-header">
        <h2 id="cart-title">Your Cart</h2>
        <form method="dialog"><button className="cart-close">Close</button></form>
      </div>
      {cart.items.length === 0
        ? <p className="cart-empty">Your cart is empty. Add something from the shop to see it here.</p>
        : <>
          <ul className="cart-items">
            {cart.items.map(item => <li className="cart-item" key={item.name}>
              <img src={sitePath((item.category === 'Cafe' ? '/images/cafe/' : '/images/shop/') + item.image + '.webp')} alt={item.name}/>
              <div className="cart-item-details">
                <strong>{item.name}</strong>
                <span className="cart-item-category">{item.category || 'Shop'}</span>
                <span>{item.quantity} × ${item.price} · Item total: ${item.quantity * item.price}</span>
              </div>
              <button className="cart-remove" type="button" onClick={() => cart.removeItem(item.name)}>
                Remove
              </button>
            </li>)}
          </ul>
          <p className="cart-subtotal"><strong>Subtotal</strong><strong>${cart.subtotal}</strong></p>
          <a className="button cart-whatsapp"
            href={`https://api.whatsapp.com/send?phone=96170284871&text=${encodeURIComponent(orderMessage)}`}
            target="_blank" rel="noopener noreferrer">
            Confirm Order on WhatsApp
          </a>
        </>}
    </dialog>
  </header>;
}

const footerGroups = [
  ['Visit', [
    ['Activities', '/activities'], ['Workshops', '/workshops'],
    ['Café', '/cafe'], ['Groups & events', '/groups'],
  ]],
  ['Shop', [
    ['All products', '/shop'], ['Cart'], ['Order help'],
  ]],
  ['A3det Fann', [
    ['About us', '/about'], ['FAQ'], ['Contact', '/contact'],
  ]],
];

export function Footer() {
  return <footer id="footer">
    <div className="footer-brand">
      <Brand/>
      <ul>{['Instagram', 'TikTok', 'WhatsApp'].map(name => <li key={name}>{name}</li>)}</ul>
    </div>
    {footerGroups.map(([title, items]) => <div key={title}>
      <strong>{title}</strong>
      <ul>{items.map(([label, href]) => <li key={label}>
        {href ? <a href={sitePath(href)}>{label}</a> : label}
      </li>)}</ul>
    </div>)}
    <div className="footer-cta">
      <strong>Ready to make something?</strong>
      <nav className="footer-actions" aria-label="Start making something">
        <a className="button footer-action footer-action--pink" href={sitePath('/blind-date')}>Blind Date</a>
        <a className="button footer-action footer-action--teal" href={sitePath('/mug-drawing')}>Design Your Mug</a>
        <a className="button footer-action footer-action--cream" href={sitePath('/workshops')}>Book a Workshop</a>
      </nav>
    </div>
  </footer>;
}

export function Title({ top, bottom }) {
  return <h2>{top}<span>{bottom}</span></h2>;
}
