import { sitePath } from '../sitePath';
import React from 'react';
import { Title } from '../components/Layout';
import '../styles/about.css';

const img = name => sitePath('/images/about/' + name + '.webp');

const offers = [
  ['Personalized Mugs', 'scallop-mint-md'],
  ['Mirrors', 'scallop-pink-md'],
  ['Accessories', 'scallop-pinklight-md'],
  ['Gift Boxes', 'scallop-yellow-md'],
];

function Print({ name, alt, tilt, className }) {
  return <figure className={'about-print hover-straighten ' + className} style={{ '--r': tilt + 'deg' }}>
    <img src={img(name)} alt={alt} loading="lazy" decoding="async"/>
  </figure>;
}

function ValueCard({ top, bottom, text, tilt }) {
  return <div className="about-value hover-straighten" style={{ '--r': tilt + 'deg' }} data-reveal>
    <h2>{top}<br/>{bottom}</h2>
    <p>{text}</p>
  </div>;
}

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="pat pat-waves-h" style={{ '--c': '#c7e6d5' }}/>
        <div className="about-hero-inner">
          <div className="about-intro">
            <img className="about-badge hover-wiggle" style={{ '--r': '-8deg' }} src={img('heart-badge')} alt=""/>
            <h1>Get to<span>Know us</span></h1>
            <p>Step into our creative world, a cozy space where you can sip, create, and enjoy!</p>
            <img className="about-toy bob" style={{ '--r': '10deg' }} src={img('mug-toy')} alt=""/>
          </div>
          <img className="about-hero-photo hover-straighten" src={img('hero')} alt="Inside the A3det Fann studio: craft tables, stools and a pegboard of supplies"/>
        </div>
      </section>

      <section className="about-story">
        <div className="pat pat-grid" style={{ '--c': '#fbccdf' }}/>
        <div className="about-story-inner">
          <div className="about-prints">
            <Print name="room" alt="The A3det Fann craft room" tilt={-3} className="is-room"/>
            <Print name="girls" alt="Two friends beading at A3det Fann" tilt={3} className="is-girls"/>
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

      <div className="about-strip" aria-hidden="true" style={{ backgroundImage: `url(${img('strip-pink')})` }}/>
      <section className="about-values">
        <div className="about-mission">
          <div className="pat pat-waves-v" style={{ '--c': '#fce1c6' }}/>
          <ValueCard top="Our" bottom="Mission" tilt={-1.5} text="To create unique, high-quality personalized gifts that bring joy and connection."/>
        </div>
        <div className="about-vision">
          <div className="pat pat-waves-v" style={{ '--c': '#fbccdf' }}/>
          <ValueCard top="Our" bottom="Vision" tilt={-1} text="To be the go-to destination for creative and meaningful gifting in Lebanon and beyond."/>
        </div>
      </section>

      <section className="about-offer edge-scallop-top">
        <div className="pat pat-gingham" style={{ '--c': '#9bc5ae42' }}/>
        <Title top="What" bottom="We Offer"/>
        <ul>
          {offers.map(([label, scallop], i) =>
            <li key={label} data-reveal style={{ transitionDelay: i * 80 + 'ms' }}>
              <div className="about-offer-badge pop-parent">
                <img src={img('circle-cream')} alt=""/>
                <img className="spin-slow" src={img(scallop)} alt=""/>
                <span>{label}</span>
              </div>
            </li>)}
        </ul>
      </section>
    </div>
  );
}
