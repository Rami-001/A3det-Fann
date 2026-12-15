import { sitePath } from '../sitePath';
import React, { useState } from 'react';
import { Title } from '../components/Layout';
import { Art, Piece } from '../components/Art';
import { Polaroid } from '../components/Polaroid';
import { notify } from '../components/notify';
import '../styles/groups.css';

const img = name => sitePath('/images/groups/' + name + '.webp');
const WHATSAPP = 'https://wa.me/96181996558';

const groups = [
  ['Painting Circle', 'Slow paint sessions with canvases, plates and good company.', '#f8bdd7', 'img-coaster2'],
  ['Stitch & Tatreez', 'Share patterns and stories while your needle does its thing.', '#bbe6d1', 'img-mosaic2'],
  ['Analog Hobbies Club', 'Put the phone down and try something slow with your hands.', '#fff5be', 'img-mosaic2'],
  ['Birthdays & Events', 'Book the table for your people and celebrate by making.', '#ffe3ea', 'img-coaster2'],
];

const circles = [['Painting', 'white'], ['Tatreez', 'yellow'], ['Analog Hobbies', 'sage'], ['Events', 'white']];

function GroupCard([name, text, color, image]) {
  const message = encodeURIComponent(`Hi A3det Fann! I'd like to join the ${name}.`);
  return <article className="group-card hover-lift pop-parent" style={{ background: color }}>
    <img className="spin-slow" src={img(image)} alt="" loading="lazy" decoding="async"/>
    <div>
      <h3>{name}</h3>
      <p>{text}</p>
      <a className="button" href={`${WHATSAPP}?text=${message}`} target="_blank" rel="noreferrer">Join Group</a>
    </div>
  </article>;
}

export default function Groups() {
  const [circle, setCircle] = useState('Painting');
  function submit(event) {
    event.preventDefault();
    const name = new FormData(event.target).get('name').split(' ')[0];
    notify(`Thanks ${name}! We’ll message you about your ${circle} group.`);
    event.target.reset();
  }
  return (
    <div className="groups-page">
      <section className="groups-hero">
        <div className="pat pat-gingham" style={{ '--c': '#ffb3c96b' }}/>
        {/* Polaroids on both sides (large screens). The photos are already tilted, so they only grow on hover. */}
        <Art w={1512} h={855} className="groups-hero-photos">
          <Piece src={img('pol1')} x={65} y={85} w={291} className="hover-straighten" alt=""/>
          <Piece src={img('pol2')} x={140} y={236} w={303} className="hover-straighten" alt=""/>
          <Piece src={img('pol3')} x={1091} y={74} w={259} className="hover-straighten" alt=""/>
          <Piece src={img('pol4')} x={1123} y={247} w={303} className="hover-straighten" alt=""/>
        </Art>
        <div className="groups-intro">
          <h1>Find your<span>People</span></h1>
          <p>Creative circles that meet around our table in Saida to make, chat and unwind.</p>
          <div className="groups-actions">
            <a className="button" href="#communities">Join Groups</a>
            <a className="button light" href="#create">Make Group</a>
          </div>
          <div className="groups-phone-photos">
            <img className="hover-straighten" src={img('pol2')} alt=""/>
            <img className="hover-straighten" src={img('pol4')} alt=""/>
          </div>
        </div>
      </section>

      <section id="communities" className="groups-communities edge-wave-top">
        <div className="pat pat-waves-v" style={{ '--c': '#e0f9ec' }}/>
        <Title top="Pick your" bottom="Community"/>
        <ul>{groups.map(group => <li key={group[0]} data-reveal>{GroupCard(group)}</li>)}</ul>
      </section>

      <section id="create" className="groups-create">
        <div className="pat pat-checker" style={{ '--c': '#bdddcd', '--size': '142px' }}/>
        <div className="groups-create-lower edge-wave-top"><div className="pat pat-waves-v" style={{ '--c': '#fce1c6' }}/></div>
        <div className="groups-create-head">
          <Polaroid className="groups-print" src={img('photo-l')} alt="Guest holding her finished piece"
            tilt={-4} photoTilt={-9} scale={1.17}/>
          <div className="groups-note" data-reveal>
            <div className="hover-straighten" style={{ '--r': '-2deg' }}>
              <h2>Want to create<span>your own group?</span></h2>
              <p>Fill the details below!</p>
            </div>
          </div>
          <Polaroid className="groups-print" src={img('photo-r')} alt="Painted mini canvases on easels"
            tilt={4} photoTilt={8} scale={1.16}/>
        </div>
        <form className="groups-form" onSubmit={submit}>
          <div className="groups-form-card" data-reveal>
            <label>Name<input className="field" name="name" placeholder="Your name" autoComplete="name" required/></label>
            <label>Phone or WhatsApp<input className="field" name="phone" type="tel" placeholder="Your number" autoComplete="tel" required/></label>
            <label>Group Link<input className="field" name="link" type="url" placeholder="Your Link"/></label>
          </div>
          <fieldset className="groups-form-card" data-reveal>
            <legend>Which Circle?</legend>
            <div className="groups-circles">
              {circles.map(([label, color]) =>
                <button key={label} type="button" className={'pill circle-' + color} aria-pressed={circle === label} onClick={() => setCircle(label)}>{label}</button>)}
            </div>
          </fieldset>
          <button className="button" type="submit">Submit</button>
        </form>
      </section>
    </div>
  );
}
