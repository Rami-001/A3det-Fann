import { Waves } from '../components/Patterns';
import { sitePath } from '../sitePath';
import React from 'react';
import { Title } from '../components/Layout';
import '../styles/activities.css';

export const activities = [
  ['Mosaic Trays', 'Calm & Satisfying', 'Press colorful tiles into a tray you will actually use at home.'],
  ['Mini Canvas', 'Great for first timers', 'A tiny canvas on a tiny easel. Moons, ducks, anything goes.'],
  ['Clay Boxes', 'Hands-on', 'Shape and paint a little box with a strawberry on top.'],
  ['Plate Painting', 'A Lovely Gift', 'Flowers, words or patterns on a keepsake plate.'],
  ['Bead Coasters', 'Color Therapy', 'String bright beads around your own painted coaster.'],
  ['Mug Painting', 'Our Signature', 'Design the mug that gets your morning coffee.']
];


const cardImages = ['mosaic-trays', 'mini-canvas', 'clay-boxes', 'plate-painting', 'bead-coasters', 'mug-painting'];

const steps = [
  ['Pick a Project', 'Choose from the shelf. Not sure? We help you decide.'],
  ['Sit and Create', 'Take your time, order a drink and make it yours.'],
  ['Take It Home', 'Leave with your piece, or collect it once it is ready.'],
];

function ActivityImage({ name, alt = '', eager = false, className }) {
  return <img className={className} src={sitePath('/images/activities/originals/' + name + '.webp')} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async"/>;
}

function FramedPhoto({ name }) {
  return <div className="activity-polaroid">
    <div className="activity-photo-window"><ActivityImage name={name} eager/></div>
  </div>;
}

function openBooking() {
  document.getElementById('booking').showModal();
}

export default function Activities() {
  React.useEffect(() => {
    if (window.location.hash === '#menu') document.getElementById('menu').scrollIntoView();
  }, []);

  return (
    <div className="activities-page">
      <section className="hero activity-hero">
        <div className="activity-collage activity-collage-left" aria-hidden="true">
          <FramedPhoto name="mosaic-polaroid"/>
          <ActivityImage name="clay-boxes" eager/>
        </div>
        <div className="activity-intro">
          <h1>Activities<span>to Try</span></h1>
          <p>Pick what you feel like making, grab a seat and we bring everything to your table.</p>
          <div className="activity-actions">
            <button className="scalloped" onClick={openBooking}>Book Table</button>
            <a className="button light" href="#how">How it Works</a>
          </div>
        </div>
        <div className="activity-collage activity-collage-right" aria-hidden="true">
          <ActivityImage name="mini-canvas" eager/>
          <FramedPhoto name="canvas-polaroid"/>
        </div>
      </section>

      <section id="menu" className="grid-paper">
        <Title top="Today’s" bottom="Menu"/>
        <div className="cards">
          {activities.map(([name, tag, description], index) => {
            const [first, last] = name.split(' ');
            return (
              <article key={name} className="hover-lift">
                <ActivityImage className="pop-img" name={cardImages[index]} alt={name}/>
                <em>{tag}</em>
                <h3><span>{first}</span> {last}</h3>
                <p>{description}</p>
                <button className="scalloped" onClick={openBooking}>Book Activity</button>
              </article>
            );
          })}
        </div>
      </section>

      <section id="how" className="steps mint">
        <Waves tall/>
        <Title top="How it" bottom="Works"/>
        <div>
          {steps.map(([title, copy], index) => (
            <article key={title}>
              <h3><span>{index + 1}</span>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
