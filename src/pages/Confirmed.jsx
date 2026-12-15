import { sitePath } from '../sitePath';
import React from 'react';
import '../styles/components.css';
import '../styles/booking.css';

/** Shown after Booking or Blind Date. The choices arrive in the address (?workshop=…&date=…). */
export default function Confirmed() {
  const params = new URLSearchParams(location.search);
  const booking = {
    workshop: params.get('workshop') || 'Beading & Keychains',
    date: params.get('date') || 'Sat 12 December',
    time: params.get('time') || '2:00 pm',
    seats: params.get('seats') || '1',
  };
  return (
    <div className="booking-page confirmed-page">
      <section className="confirmed-hero">
        <div className="pat pat-gingham" style={{ '--c': '#9bc5ae42' }}/>
        <h1>You’re<span>Booked!</span></h1>
        <p>We saved you a seat. See you at the table.</p>
      </section>
      <section className="confirmed-body">
        <div className="pat pat-grid" style={{ '--c': '#ffffff99' }}/>
        <div className="torn-edge"/>
        <div className="confirmed-ticket" data-reveal>
          <h2>{booking.workshop}</h2>
          <dl>
            <div><dt>Date</dt><dd>{booking.date}</dd></div>
            <div><dt>Time</dt><dd>{booking.time}</dd></div>
            <div><dt>Seats</dt><dd>{booking.seats}</dd></div>
          </dl>
        </div>
        <div className="confirmed-actions">
          <a className="button" href={sitePath('/booking')}>Back to Booking</a>
          <a className="button light" href={sitePath('/cafe')}>See Café Menu</a>
        </div>
      </section>
    </div>
  );
}
