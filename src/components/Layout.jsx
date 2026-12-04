import React from 'react';

const links = [
  ['Activities', '/activities'], ['Workshops', '/workshops'], ['Café', '/#drinks'],
  ['Shop', '/#mood'], ['Groups', '/#mood'], ['About', '/#board'], ['Contact', '/#footer']
];

export function Header() {
  const link = ([label, url]) => <a key={label} href={url} aria-current={location.pathname === url ? 'page' : undefined}>{label}</a>;
  return <header><nav>{links.slice(0,4).map(link)}</nav><a className="brand" href="/">A3det Fann</a><nav>{links.slice(4).map(link)}<a className="button" href="/workshops#featured">Book Now</a></nav></header>;
}

export function Footer() {
  return <footer id="footer"><a className="brand" href="/">A3det Fann</a><div><strong>Visit</strong>{links.slice(0,3).map(([label,url]) => <a key={label} href={url}>{label}</a>)}</div><div><strong>Shop</strong><a href="/#mood">All products</a></div><div><strong>A3det Fann</strong><a href="/#board">About us</a></div><strong>Ready to make something?</strong></footer>;
}

export function Title({ top, bottom }) {
  return <h2>{top}<span>{bottom}</span></h2>;
}
