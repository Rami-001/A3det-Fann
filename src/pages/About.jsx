import { Waves } from '../components/Patterns';
import { sitePath } from '../sitePath';
import React from 'react';
import { Title } from '../components/Layout';
import { Polaroid } from '../components/Polaroid';
import '../styles/about.css';

const img = name => sitePath('/images/about/' + name + '.webp');

const offers = [
  ['Personalized Mugs', '#c1ded0'],
  ['Mirrors', '#ffb4c9'],
  ['Accessories', '#ffdce6'],
  ['Gift Boxes', '#fff6be'],
];

function ValueCard({ top, bottom, text }) {
  return <div className="about-value" data-reveal>
    <h2>{top}<br/>{bottom}</h2>
    <p>{text}</p>
  </div>;
}

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <Waves horizontal color="#c7e6d5"/>
        <div className="about-hero-inner">
          <div className="about-intro">
            <img className="about-badge hover-wiggle" style={{ '--r': '-8deg' }} src={img('heart-badge')} alt=""/>
            <h1>Get to<span>Know us</span></h1>
            <p>Step into our creative world, a cozy space where you can sip, create, and enjoy!</p>
            <img className="about-toy bob" style={{ '--r': '10deg' }} src={img('mug-toy')} alt=""/>
          </div>
          <img className="about-hero-photo" src={img('hero')} alt="Inside the A3det Fann studio: craft tables, stools and a pegboard of supplies"/>
        </div>
      </section>

      <section className="about-story">
        <div className="pat pat-grid" style={{ '--c': '#fbccdf' }}/>
        <div className="about-story-inner">
          <div className="about-prints">
            <Polaroid className="about-print is-room" src={img('room')} alt="The A3det Fann craft room"
              tilt={-6} photoTilt={-6} scale={1.12}/>
            <Polaroid className="about-print is-girls" src={img('girls')} alt="Two friends beading at A3det Fann"
              tilt={7} photoTilt={7} scale={1.15}/>
          </div>
          <div className="about-story-card" data-reveal>
            <div className="hover-lift">
              <h2>Our <span>Story</span></h2>
              <p className="about-lead">It all started with a love for personalized, feel-good gifts.</p>
              <p>That love grew into a space in Saida where you can paint, bead and sip, and where an ordinary mug becomes something that feels like you. Come for the craft and stay for the company.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="about-strip" aria-hidden="true"/>
      <section className="about-values">
        <div className="about-mission">
          <Waves color="#fce1c6"/>
          <ValueCard top="Our" bottom="Mission" text="To create unique, high-quality personalized gifts that bring joy and connection."/>
        </div>
        <div className="about-vision">
          <Waves color="#fbccdf"/>
          <ValueCard top="Our" bottom="Vision" text="To be the go-to destination for creative and meaningful gifting in Lebanon and beyond."/>
        </div>
      </section>

      <section className="about-offer edge-scallop-top">
        <div className="pat pat-gingham" style={{ '--c': '#9bc5ae42' }}/>
        <Title top="What" bottom="We Offer"/>
        <ul>
          {offers.map(([label, color], i) =>
            <li key={label} data-reveal style={{ transitionDelay: i * 80 + 'ms' }}>
              <div className="about-offer-badge pop-parent">
                <i aria-hidden="true" className="flower spin-slow" style={{ background: color }}/>
                <span>{label}</span>
              </div>
            </li>)}
        </ul>
      </section>
    </div>
  );
}
