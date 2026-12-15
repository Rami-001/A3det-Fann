import { sitePath } from '../sitePath';
import React, { useState } from 'react';
import { Title } from '../components/Layout';
import { Art, Piece } from '../components/Art';
import Calendar, { dayLabel } from '../components/Calendar';
import StepCards from '../components/StepCards';
import '../styles/components.css';
import '../styles/blind-date.css';

const img = name => sitePath('/images/blind-date/' + name + '.webp');
const times = ['12:00 pm', '2:00 pm', '4:00 pm'];
const vibes = ['Cozy', 'Surprise Me', 'Colorful'];

/** Envelope with cupids, on an 840 x 560 board (Figma x 650, y 200). */
function Envelope() {
  return <Art w={840} h={560} className="envelope">
    <Piece x={5} y={48} w={436} h={585} className="envelope-arch"/>
    <Piece x={592} y={255} w={241} h={394} className="envelope-arch"/>
    <Piece src={img('env-flap')} x={154.6} y={7} w={534} h={193}/>
    <Piece x={154.6} y={198.3} w={534} h={297} className="envelope-inside"/>
    <Piece src={img('cupids')} x={264} y={53} w={424} h={404} className="envelope-cupids"/>
    <Piece src={img('env-front')} x={138} y={185.4} w={604} h={366}/>
    <Piece src={img('env-line')} x={150.1} y={346.2} w={544} h={154}/>
    <Piece x={383.5} y={353.1} w={76.3} h={76.3} className="envelope-seal"><span/></Piece>
    <Piece x={98.4} y={112.2} w={141.1} h={87.9} className="envelope-tag">
      <span className="hover-straighten" style={{ '--r': '-17.39deg' }}>From: Fate</span>
    </Piece>
    <Piece x={591.7} y={112.2} w={124.1} h={82.8} className="envelope-tag is-yellow">
      <span className="hover-straighten" style={{ '--r': '21.17deg' }}>To: you</span>
    </Piece>
  </Art>;
}

export default function BlindDate() {
  const [day, setDay] = useState(12);
  const [time, setTime] = useState('2:00 pm');
  const [vibe, setVibe] = useState('Surprise Me');
  function submit(event) {
    event.preventDefault();
    const booked = new URLSearchParams({ workshop: 'Blind Date · ' + vibe, date: dayLabel(day), time, seats: 1 });
    location.assign(sitePath('/booking/confirmed?' + booked));
  }
  return (
    <div className="blind-page">
      <section className="blind-hero">
        <img className="blind-blob" src={img('blob-hero')} alt=""/>
        <div className="blind-hero-inner">
          <div className="blind-intro">
            <h1>Blind<span>Date</span></h1>
            <p>You never know what you’ll fall in love with. Let fate pick your next favorite.</p>
            <img className="blind-heart hover-wiggle" src={sitePath('/images/shared/coaster-heart-half.webp')} alt=""/>
            <img className="blind-heart is-small hover-wiggle" src={sitePath('/images/shared/coaster-heart-half.webp')} alt=""/>
          </div>
          <div className="blind-envelope"><Envelope/></div>
        </div>
      </section>

      <section className="blind-booking">
        <div className="pat pat-grid" style={{ '--c': '#ffffff99' }}/>
        <div className="torn-edge"/>
        <form className="blind-form" onSubmit={submit}>
          <div className="panel" data-reveal>
            <div className="panel-head"><h2 className="panel-title">Pick a Date</h2><p>December 2026</p></div>
            <Calendar selected={day} onSelect={setDay}/>
            <h2 className="panel-title blind-gap">Pick a Time</h2>
            <div className="choices">{times.map(t =>
              <button key={t} type="button" className="pill choice" aria-pressed={time === t} onClick={() => setTime(t)}>{t}</button>)}</div>
            <h2 className="panel-title blind-gap">Pick a Vibe</h2>
            <div className="choices">{vibes.map(v =>
              <button key={v} type="button" className="pill choice" aria-pressed={vibe === v} onClick={() => setVibe(v)}>{v}</button>)}</div>
          </div>
          <div className="panel blind-details" data-reveal>
            <h2 className="panel-title">Your Details</h2>
            <div className="blind-fields">
              <input className="field is-pink" name="name" placeholder="Full Name" aria-label="Full Name" autoComplete="name" required/>
              <input className="field is-pink" name="phone" type="tel" placeholder="Phone or WhatsApp" aria-label="Phone or WhatsApp" autoComplete="tel" required/>
              <input className="field is-pink is-wide" name="email" type="email" placeholder="Email" aria-label="Email" autoComplete="email"/>
              <textarea className="field is-pink is-wide" name="notes" rows={3} placeholder="Anything we should know? (optional)" aria-label="Anything we should know? (optional)"/>
            </div>
            <p className="blind-summary">{dayLabel(day)} · {time} · {vibe}</p>
            <button className="button" type="submit">Book Date</button>
          </div>
        </form>
      </section>

      <section className="blind-steps edge-scallop-top">
        <div className="pat pat-gingham" style={{ '--c': '#9bc5ae42' }}/>
        <Title top="Blind Date" bottom="Steps"/>
        <StepCards labels={['Pick a Day', 'Pick a Vibe', 'Get Matched', 'Show Up']}/>
      </section>
    </div>
  );
}
