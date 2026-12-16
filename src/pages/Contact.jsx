import { sitePath } from '../sitePath';
import React, { useState } from 'react';
import { notify } from '../components/notify';
import { instagram, tiktok, whatsapp } from '../social';
import '../styles/contact.css';

const img = name => sitePath('/images/contact/' + name + '.webp');
const MAPS = 'https://www.google.com/maps/search/?api=1&query=H95H%2BH84%20Saida%2C%20Lebanon';

const info = [
  ['Visit', '#fff5be', [['Saida (Sidon), South Lebanon', MAPS], ['Plus code H95H+H84']]],
  ['Open', '#ffb3c9', [['Tuesday to Sunday'], ['12:00 – 6:00 pm']]],
  ['Call or text', '#9ac6ae', [['81 996 558', 'tel:+96181996558'], ['A3det_Fan@gmail.com', 'mailto:A3det_Fan@gmail.com']]],
  ['Follow', '#ffdce5', [['Instagram @a3detfann', instagram], ['TikTok', tiktok], ['WhatsApp', whatsapp]]],
];

function Field({ label, wide, multiline, ...props }) {
  return <label className={wide ? 'is-wide' : ''}>{label}
    {multiline ? <textarea className="field" rows={4} {...props}/> : <input className="field" {...props}/>}
  </label>;
}

export default function Contact() {
  const [sending, setSending] = useState(false);
  function submit(event) {
    event.preventDefault();
    const form = event.target;
    setSending(true);
    // No server yet: thank the visitor and clear the form
    setTimeout(() => {
      setSending(false);
      form.reset();
      notify('Thank you! Your note is on its way. We’ll get back to you soon.');
    }, 600);
  }
  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="pat pat-checker" style={{ '--c': '#f8bdd78c', '--size': '141px' }}/>
        <h1>Say<span>Hello</span></h1>
        <img className="contact-heart hover-wiggle" src={sitePath('/images/shared/coaster-heart-half.webp')} alt=""/>
        <img className="contact-blanket bob" src={sitePath('/images/shop/products/pink-blanket.webp')} alt=""/>
        <img className="contact-flower hover-wiggle" src={img('coaster-flower-half')} alt=""/>
      </section>

      <section className="contact-main">
        <div className="pat pat-grid" style={{ '--c': '#f8bcd799' }}/>
        <div className="contact-columns">
          <form className="contact-form" onSubmit={submit} data-reveal>
            <h2>Send a Note</h2>
            <div className="contact-fields">
              <Field label="First Name" name="firstName" placeholder="Your first name" autoComplete="given-name" required/>
              <Field label="Last Name" name="lastName" placeholder="Your last name" autoComplete="family-name" required/>
              <Field label="Email" name="email" type="email" placeholder="you@email.com" autoComplete="email" required/>
              <Field label="Phone" name="phone" type="tel" placeholder="Your number" autoComplete="tel"/>
              <Field label="Subject" name="subject" placeholder="Booking, order, workshop…" wide/>
              <Field label="Message" name="message" placeholder="Tell us what you have in mind" wide multiline required/>
            </div>
            <button type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send Message'}</button>
          </form>
          <div className="contact-info">
            {info.map(([title, color, lines]) =>
              <div key={title} className="hover-lift" style={{ background: color }} data-reveal>
                <h3>{title}</h3>
                <p>{lines.map(([text, href]) => href
                  ? <a key={text} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{text}</a>
                  : <span key={text}>{text}</span>)}</p>
              </div>)}
          </div>
        </div>

        <div className="contact-map-area">
          <div className="contact-map" data-reveal>
            <img src={img('map-saida')} alt="Map of the streets around A3det Fann in Saida" loading="lazy"/>
            <a className="contact-pin bob" href={MAPS} target="_blank" rel="noreferrer" aria-label="Open A3det Fann in Google Maps">
              <img src={img('pin')} alt=""/>
              <img className="spin-slow" src={img('pin-flower')} alt=""/>
            </a>
            <div className="contact-place">
              <h3>A3det Fann</h3>
              <p>Saida · H95H+H84</p>
              <a className="button" href={MAPS} target="_blank" rel="noreferrer">View Maps</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
