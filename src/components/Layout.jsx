import { sitePath, currentPage } from '../sitePath';
import React, { useEffect, useRef, useState } from 'react';
import { useCart } from './CartContext';

const links = [
  ['Activities', '/activities'], ['Workshops', '/workshops'], ['Café', '/cafe'],
  ['Shop', '/shop'], ['Groups', '/groups'], ['About', '/about'], ['Contact', '/contact']
];

function Brand() {
  return <a className="brand" href={sitePath('/')}>
    <img src={sitePath('/images/brand/logo.svg')} alt="A3det Fann" width="55" height="31"/>
  </a>;
}

export function Header() {
  const menuDialog = useRef(null);
  const cartDialog = useRef(null);
  const cart = useCart();
  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 54rem)');
    function closeOnDesktop() {
      if (!mobile.matches) menuDialog.current?.close();
    }
    mobile.addEventListener('change', closeOnDesktop);
    return () => mobile.removeEventListener('change', closeOnDesktop);
  }, []);
  const orderMessage = [
    'Hello, I would like to confirm this order:',
    ...cart.items.map(item =>
      `- ${item.category || 'Shop'}: ${item.quantity} x ${item.name} ($${item.price} each; $${item.quantity * item.price} total)`
    ),
    `Subtotal: $${cart.subtotal}`,
    'Please confirm my order.',
  ].join('\n');
  const link = ([label, url]) => <a key={label} href={sitePath(url)}
    aria-current={currentPage === url ? 'page' : undefined}>{label}</a>;
  return <header className="site-header">
    <button className="menu-toggle" type="button" aria-label="Menu" aria-haspopup="dialog"
      aria-controls="mobile-menu" onClick={() => menuDialog.current.showModal()}><span>Menu</span></button>
    <dialog id="mobile-menu" ref={menuDialog} aria-label="Menu"
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
      <div className="menu-panel">
        <div className="menu-heading">
          <Brand/>
          <form method="dialog"><button aria-label="Close menu">×</button></form>
        </div>
        <nav aria-label="Categories" onClick={() => menuDialog.current.close()}>{links.map(link)}</nav>
      </div>
    </dialog>
    <Brand/>
    <nav id="explore-links" aria-label="Explore">{links.slice(0,4).map(link)}</nav>
    <div className="header-end">
      <nav id="studio-links" aria-label="Studio">{links.slice(4).map(link)}</nav>
      <div className="header-buttons">
        <a className="button" href={sitePath('/activities#menu')}>Book Now</a>
        <button className="button header-cart" type="button" aria-haspopup="dialog"
          aria-label={`Cart, ${cart.itemCount} ${cart.itemCount === 1 ? 'item' : 'items'}`}
          onClick={() => cartDialog.current?.showModal()}>
          Cart ({cart.itemCount})
        </button>
      </div>
    </div>
    <dialog id="cart" className="cart-dialog" ref={cartDialog} aria-labelledby="cart-title">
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
    ['All products', '/shop'], ['Cart', null, 'cart'], ['Order help', '/contact'],
  ]],
  ['A3det Fann', [
    ['About us', '/about'], ['FAQ', null, 'faq'], ['Contact', '/contact'],
  ]],
];

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 300);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  function returnToTop() {
    document.querySelector('.site-header > .brand')?.focus({ preventScroll: true });
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
  }

  return <button type="button" className="back-to-top" aria-label="Back to top"
    hidden={!visible} onClick={returnToTop}>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 11l7-7 7 7M12 4v16"/>
    </svg>
  </button>;
}

export function Footer() {
  return <footer id="footer">
    <BackToTop/>
    <div className="footer-brand">
      <Brand/>
      <ul>{['Instagram', 'TikTok', 'WhatsApp'].map(name => <li key={name}>{name}</li>)}</ul>
    </div>
    {footerGroups.map(([title, items]) => <div key={title}>
      <strong>{title}</strong>
      <ul>{items.map(([label, href, dialog]) => <li key={label}>
        {href ? <a href={sitePath(href)}>{label}</a> :
          <button type="button" aria-haspopup="dialog" aria-controls={dialog}
            onClick={() => document.getElementById(dialog).showModal()}>{label}</button>}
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
    <dialog id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">FAQ</h2>
      <h3>When can I visit?</h3>
      <p>Tuesday through Sunday, noon to 6 pm in Saida, Lebanon.</p>
      <h3>What can I make?</h3>
      <p>Explore <a href={sitePath('/activities#menu')}>Today’s Menu</a> for projects like mosaic trays and painted mugs.</p>
      <h3>How do I order?</h3>
      <p>Add items from the <a href={sitePath('/shop')}>shop</a> to your cart, review them, then confirm your order on WhatsApp.</p>
      <form method="dialog"><button>Close</button></form>
    </dialog>
  </footer>;
}

export function Title({ top, bottom }) {
  return <h2>{top}<span>{bottom}</span></h2>;
}
