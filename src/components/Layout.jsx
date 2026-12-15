import { sitePath, currentPage } from '../sitePath';
import React, { useRef, useState } from 'react';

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
      <a className="button" href={sitePath('/booking')} onClick={() => setOpen(false)}>Book Now</a>
    </div>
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
    <strong>Ready to make something?</strong>
  </footer>;
}

export function Title({ top, bottom }) {
  return <h2>{top}<span>{bottom}</span></h2>;
}
