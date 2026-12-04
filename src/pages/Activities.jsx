import React from 'react';
import Photo from '../components/Photo';
import { Title } from '../components/Layout';

export const activities = [
  ['Mosaic Trays', 'Calm & Satisfying', 'Press colorful tiles into a tray you will actually use at home.'],
  ['Mini Canvas', 'Great for first timers', 'A tiny canvas on a tiny easel. Moons, ducks, anything goes.'],
  ['Clay Boxes', 'Hands-on', 'Shape and paint a little box with a strawberry on top.'],
  ['Plate Painting', 'A Lovely Gift', 'Flowers, words or patterns on a keepsake plate.'],
  ['Bead Coasters', 'Color Therapy', 'String bright beads around your own painted coaster.'],
  ['Mug Painting', 'Our Signature', 'Design the mug that gets your morning coffee.']
];

export function ActivityPhoto({ index, className }) {
  const label = activities[index][0];
  return <Photo page="activities" name={label.toLowerCase().replaceAll(' ', '-')} label={label} className={className}/>;
}

export default function Activities() {
  return <><section className="hero activity-hero"><div className="stack"><ActivityPhoto index={0}/><ActivityPhoto index={2}/></div><div><h1>Activities<span>Menu</span></h1><p>Pick what you feel like making, grab a seat and we bring everything to your table.</p><a className="button" href="#menu">Book Table</a> <a className="button light" href="#menu">Take a Peek</a></div><div className="stack"><ActivityPhoto index={1}/><ActivityPhoto index={1}/></div></section>
  <section id="menu" className="grid-paper"><Title top="Today’s" bottom="Menu"/><div className="cards">{activities.map(([name, tag, description], i) => <article key={name}><ActivityPhoto index={i}/><em>{tag}</em><h3>{name}</h3><p>{description}</p><button onClick={() => document.getElementById('booking').showModal()}>Book Activity</button></article>)}</div></section>
  <section className="steps mint"><Title top="How it" bottom="Works"/><div>{[['Pick a Project','Choose from the shelf. Not sure? We help you decide.'],['Sit and Create','Take your time, order a drink and make it yours.'],['Take It Home','Leave with your piece, or collect it once it is ready.']].map(([title,copy],i)=><article key={title}><h3>{i+1}　{title}</h3><p>{copy}</p></article>)}</div></section></>;
}
