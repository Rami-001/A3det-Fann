import { sitePath } from '../sitePath';
import { Polaroid } from '../components/Polaroid';
import React, { useState } from 'react';
import Calendar, { dayLabel } from '../components/Calendar';
import Ticket from '../components/Ticket';
import '../styles/components.css';
import '../styles/booking.css';

const img = name => sitePath('/images/booking/' + name + '.webp');
const times = ['12:00 pm', '2:00 pm', '4:00 pm'];
const WORKSHOP = new URLSearchParams(location.search).get('workshop')?.trim().slice(0, 60) || 'Beading & Keychains';
const splitAt = WORKSHOP.lastIndexOf(' ');
const MAX_SEATS = 8;

export default function Booking() {
  const [day, setDay] = useState(12);
  const [time, setTime] = useState('2:00 pm');
  const [seats, setSeats] = useState(1);
  function submit(event) {
    event.preventDefault();
    const booked = new URLSearchParams({ workshop: WORKSHOP, date: dayLabel(day), time, seats });
    location.assign(sitePath('/booking/confirmed?' + booked));
  }
  return (
    <div className="booking-page reservation">
      <section className="booking-hero">
        <div className="pat pat-checker" style={{ '--c': '#fce1c6' }}/>
        <div className="booking-hero-inner">
          <img className="booking-plate" src={img('scallop')} alt=""/>
          <div className="booking-title"><h1>{splitAt < 0 ? WORKSHOP : <>{WORKSHOP.slice(0, splitAt)}<span>{WORKSHOP.slice(splitAt + 1)}</span></>}</h1></div>
          <Polaroid className="booking-print" src={img('photo')} alt="Two friends at a beading workshop"
            tilt={4} photoTilt={4} scale={1.1} eager/>
        </div>
      </section>

      <section className="booking-form-area">
        <div className="pat pat-grid" style={{ '--c': '#ffffff99' }}/>
        <div className="torn-edge"/>
        <form id="booking-form" className="booking-form" onSubmit={submit}>
          <div className="panel" data-reveal>
            <div className="panel-head"><h2 className="panel-title">Pick a Date</h2><p>December 2026</p></div>
            <Calendar selected={day} onSelect={setDay} color="#fff9d9"/>
            <h2 className="panel-title booking-gap">Pick a Time</h2>
            <div className="choices">{times.map(t =>
              <button key={t} type="button" className="pill choice" aria-pressed={time === t} onClick={() => setTime(t)}>{t}</button>)}</div>
            <h2 className="panel-title booking-gap">Seats</h2>
            <div className="seats" role="group" aria-label="Seats">
              <button type="button" aria-label="Fewer seats" disabled={seats <= 1} onClick={() => setSeats(Math.max(1, seats - 1))}>−</button>
              <span aria-live="polite">{seats}</span>
              <button type="button" aria-label="More seats" disabled={seats >= MAX_SEATS} onClick={() => setSeats(Math.min(MAX_SEATS, seats + 1))}>+</button>
            </div>
          </div>
          <div className="panel" data-reveal>
            <h2 className="panel-title">Your Details</h2>
            <div className="booking-fields">
              <input className="field is-pink" name="name" placeholder="Full Name" aria-label="Full Name" autoComplete="name" required/>
              <input className="field is-pink" name="phone" type="tel" placeholder="Phone or WhatsApp" aria-label="Phone or WhatsApp" autoComplete="tel" required/>
              <input className="field is-pink is-wide" name="email" type="email" placeholder="Email" aria-label="Email" autoComplete="email"/>
              <textarea className="field is-pink is-wide" name="notes" rows={3} placeholder="Anything we should know? (optional)" aria-label="Anything we should know? (optional)"/>
            </div>
          </div>
        </form>
      </section>

      <section className="booking-ticket-area edge-scallop-top">
        <div className="pat pat-gingham" style={{ '--c': '#9bc5ae42' }}/>
        <Ticket subtitle="Workshop" notch="#d6ece2" className="booking-ticket" rows={[
          ['Workshop', WORKSHOP], ['Time', time], ['Day', dayLabel(day)], ['Seats', seats], ['Price', 'To Be Added'],
        ]}>
          <button className="button" type="submit" form="booking-form">Book Date</button>
        </Ticket>
      </section>
    </div>
  );
}
