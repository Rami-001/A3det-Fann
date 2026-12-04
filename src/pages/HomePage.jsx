import React from 'react';
import Photo from '../components/Photo';
import { Title } from '../components/Layout';
import { ActivityPhoto } from './Activities';
import { WorkshopPhoto } from './Workshops';

export default function HomePage() {
  return <><section className="hero pink split"><div className="bubble"><h1>A Place<span>to Create</span></h1><p>Step into our creative café, a cozy space where you can sit, create, and relax!</p><a className="button" href="/activities">Book Activity</a> <a className="button light" href="#board">About Us</a></div><Photo page="home" name="studio" label="A3det Fann creative café"/></section>
  <section id="mood" className="stripes"><Title top="What’s your" bottom="mood today?"/><strong>Featured</strong><h3>Walk-in Activities</h3><p>No plan needed. Grab a seat, pick a project from the shelf and make something with your own hands.</p><a href="/activities">Explore activities →</a></section>
  {['Workshops','Café','Concept Shop','Groups'].map((name,i)=><details className="mood-row" key={name}><summary>{name}</summary><a href={['/workshops','#drinks','/activities','#board'][i]}>Explore {name}</a></details>)}
  <section className="grid-paper"><Title top="Our" bottom="Gallery"/><div className="gallery">{[0,3,2,1,4,5].map(i=><ActivityPhoto key={i} index={i}/>)}</div></section>
  <section id="drinks" className="mint"><Title top="Sip" bottom="Our Drinks"/><div className="feature"><Photo page="home" name="iced-drinks" label="Iced drinks"/><article><h3>Favorites</h3>{['Iced Latte','Matcha','Iced Cappuccino','Hot Chocolate','Lemonade','Espresso'].map((v,i)=><p key={v}>{v} ·········· ${[4,3,4,3,4,2][i]}</p>)}</article></div></section>
  <section className="yellow"><Title top="Join Recent" bottom="Workshops"/><div className="cards">{['Beading & Keychains','Tatreez Embroidery','Candle Making'].map((name,i)=><article key={name}><WorkshopPhoto/><h3>{name}</h3><p>{['December 4th','December 12th','January 3rd'][i]}</p><a className="button" href="/workshops">Book Seat</a></article>)}</div></section>
  <section className="feature grid-paper"><div><Title top="Blind" bottom="Date"/><p>Your next favorite read, wrapped in mystery.</p></div><Photo page="home" name="blind-date" label="Blind date envelope"/></section>
  <section className="feature mint"><Photo page="home" name="pink-mug" label="Pink mug"/><div><Title top="Your Mug," bottom="Your Rules"/><ol><li>Pick Your Mug</li><li>Paint Your Design Digitally</li><li>Post it and Tag Us!</li></ol></div></section>
  <section id="board" className="stripes"><Title top="Our" bottom="Board"/><Photo page="home" name="community-board" label="Community photo board"/></section></>;
}
