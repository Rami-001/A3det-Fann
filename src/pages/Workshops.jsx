import { sitePath } from '../sitePath';
import { Polaroid } from '../components/Polaroid';
import React from 'react';
import { Title } from '../components/Layout';
import '../styles/workshops.css';

const upcoming = [
  ['Tatreez Embroidery', 'tatreez'],
  ['Arabic Calligraphy', 'arabic-calligraphy'],
  ['Candle Making', 'candle-making'],
  ['Galentine’s Craft Night', 'galentines'],
];

const benefits = ['Basic Materials Included', 'Your Own Finished Piece', 'Guided Class with an Expert'];

function WorkshopImage({ name, alt = '', eager = false }) {
  return <img src={sitePath(`/images/workshops/originals/${name}.webp`)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async"/>;
}

function bookSeat() {
  document.getElementById('booking').showModal();
}

export default function Workshops() {
  return (
    <div className="workshops-page">
      <section className="workshops-hero">
        <div className="workshops-intro">
          <h1>Book<span>a Seat</span></h1>
          <p>Small guided classes where you learn a craft, meet new people and leave with something you made.</p>
          <a className="button workshop-scalloped" href="#featured">Workshops</a>
        </div>
        <div className="workshops-hero-art">
          <div className="workshop-flower"><WorkshopImage name="hero-beading" alt="Two guests at the beading workshop" eager/></div>
          <div className="workshop-flower"><WorkshopImage name="hero-beading" eager/></div>
        </div>
      </section>

      <section id="featured" className="workshop-feature yellow">
        <figure className="workshop-feature-art">
          <WorkshopImage name="featured-beading" alt="Two guests working at the beading table"/>
          <span className="workshop-scalloped">Up First</span>
          <Polaroid className="workshop-polaroid" src={sitePath('/images/workshops/originals/featured-coaster.webp')}
            alt="A finished colorful bead coaster" tilt={8} photoTilt={9.5} scale={1.18}/>
        </figure>
        <div className="workshop-feature-copy">
          <Title top="Beading &" bottom="Keychains"/>
          <h3>December 2nd</h3>
          <p>Make your own bracelet or keychain, bead by bead, with someone by your side the whole way.</p>
          <ul>{benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
          <button className="workshop-scalloped" onClick={bookSeat}>Book Now</button>
        </div>
      </section>

      <section className="workshop-upcoming" aria-labelledby="upcoming-title">
        <h2 id="upcoming-title" className="band">Coming Up Next</h2>
        {upcoming.map(([name, image]) => (
          <article className="workshop-row" key={image}>
            <WorkshopImage name={image}/>
            <h3>{name}</h3>
            <div className="workshop-row-actions">
              <button className="workshop-scalloped" onClick={bookSeat}>Book Seat</button>
              <details>
                <summary>More Info</summary>
                <p>{name} workshop</p>
              </details>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
