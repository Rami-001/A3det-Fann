import { Waves } from '../components/Patterns';
import { bookingPath, sitePath } from '../sitePath';
import { Polaroid } from '../components/Polaroid';
import React, { useEffect, useRef, useState } from 'react';
import { Title } from '../components/Layout';

const gallery = [
  ['mosaic', 'Colorful mosaic tray', 472, 476],
  ['clay-makers', 'Guests showing their clay creations', 374, 510],
  ['strawberry-box', 'Strawberry clay box', 510, 425],
  ['beading', 'Guests at the beading table', 391, 510],
  ['flower-plate', 'Hand-painted floral plate', 544, 459],
  ['canvases', 'Two painted mini canvases', 527, 442],
  ['floral-glass', 'Glass painted with pink flowers', 374, 510],
  ['coaster', 'Colorful bead coaster', 510, 459],
  ['glass-maker', 'Guest showing her decorated glass', 374, 510],
  ['goose-painting', 'Two guests holding their goose paintings', 391, 510],
];

const board = [
  ['board-painting', 'Guests with matching goose paintings'], ['board-clay', 'Guests showing their clay creations'],
  ['board-beading', 'Guests at the beading table'], ['review-shop', 'Guest shares a photo of their shop purchase and says thank you'],
  ['board-glass', 'Guest holding her finished glass'], ['review-visit', 'Guest thanks the studio and says they enjoyed making necklaces'],
  ['review-embroidery', 'Guest enjoyed learning embroidery and hopes to return'],
  ['review-thanks', 'Guest thanks the studio and says they will be back'],
];

function HomeImage({ name, alt, eager = false, className, width, height, ...rest }) {
  return <img {...rest} className={className} width={width} height={height} src={sitePath('/images/home/originals/' + name + '.webp')} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async"/>;
}

function PhotoBoard() {
  const boardRef = useRef(null);
  useEffect(() => {
    const element = boardRef.current;
    // The browser can resolve the URL fragment before React mounts the board.
    if (window.location.hash === '#board') element.closest('section').scrollIntoView();
    if (!('IntersectionObserver' in window)) return;
    // Start once the photos are in view. Only reset after the whole board leaves.
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= .4) element.dataset.motion = 'playing';
        else if (!entry.isIntersecting) element.dataset.motion = 'waiting';
      }
    }, { threshold: [0, .4] });
    element.dataset.motion = 'waiting';
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={boardRef} className="home-board">
    {board.map(([name, alt], index) => (
      <HomeImage key={name} name={name} alt={alt} className={name} style={{ '--board-order': index }}
        onLoad={event => event.currentTarget.classList.add('loaded')}/>
    ))}
  </div>;
}

export default function HomePage() {
const [galleryPaused, setGalleryPaused] = useState(false);
return <div className="home-page"><section id="about" className="hero pink split home-hero"><div className="bubble"><h1>A Place<span>to Create</span></h1><p>Step into our creative world, a cozy space where you can sip, create, and enjoy!</p><div className="home-hero-actions"><a className="button" href={sitePath('/activities')}>Book Activity</a><a className="button light" href={sitePath('/about')}>About Us</a></div></div>
    <div className="home-hero-art">
      <HomeImage name="studio" width={1654} height={1591} alt="Craft tables inside the A3det Fann studio" eager/>
      <Polaroid className="hero-matcha" src={sitePath('/images/home/originals/matcha-polaroid.webp')}
        alt="" tilt={26} photoTilt={26} scale={1.38} eager/>
      <Polaroid className="hero-bottles" src={sitePath('/images/home/originals/bottles-polaroid.webp')}
        alt="" tilt={-24} photoTilt={-24} scale={1.55} eager/>
      <span className="home-hero-heart" aria-hidden="true"/>
      <span className="home-hero-cup" aria-hidden="true"/>
    </div>
  </section>
  <section id="mood" className="stripes"><div><Title top="Ready to" bottom="make something?"/><strong>Featured</strong><h3>Walk-in Activities</h3><p>No plan needed. Grab a seat, pick a project from the shelf and make something with your own hands.</p></div>
    <div className="home-mood-art">
      <HomeImage name="walk-in-matcha" alt="Guest holding an iced matcha"/>
      <HomeImage name="walk-in-matcha" alt=""/>
      <HomeImage name="walk-in-matcha" alt=""/>
    </div>
    <a className="mood-next" href={sitePath('/activities')} aria-label="Explore walk-in activities"></a>
  </section>
  <div className="home-mood-rows">{['Workshops','Café','Concept Shop','Groups'].map((name,i)=><details className="mood-row" key={name} id={i === 2 ? 'concept-shop' : i === 3 ? 'groups' : undefined}><summary><span>{name}</span>
    {i === 0 && <HomeImage data-reveal name="workshops-row" alt="Guests with their workshop creations"/>}
    {i === 1 && <HomeImage data-reveal name="cafe-row" alt="Hot and iced drinks from the café"/>}
    {i === 2 && <HomeImage data-reveal name="shop" alt="Decorative mugs, lamps and a beaded heart"/>}
    {i === 3 && <HomeImage data-reveal name="groups" alt="Guests at a craft table"/>}</summary><a href={sitePath(['/workshops','/cafe','/shop','/groups'][i])}>Explore {name}</a></details>)}</div>
  <section className="grid-paper home-gallery-section">
    <Title top="Our" bottom="Gallery"/>
    <button className="gallery-toggle" type="button" aria-label={galleryPaused ? 'Play gallery' : 'Pause gallery'}
      onClick={() => setGalleryPaused(paused => !paused)}>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d={galleryPaused ? 'M5 2L18 10 5 18Z' : 'M4 3H8V17H4ZM12 3H16V17H12Z'}/>
      </svg>
    </button>
    <div className="home-gallery" data-paused={galleryPaused}>
      {[gallery.slice(0, 5), gallery.slice(5)].map(row => (
        <div className="home-gallery-row" key={row[0][0]}>
          {[0, 1].map(copy => (
            <div className="gallery-set" key={copy} aria-hidden={copy ? true : undefined}>
              {row.map(([name, alt, width, height]) => (
                <React.Fragment key={name}>
                  <HomeImage name={name} alt={copy ? '' : alt} width={width} height={height} eager/>
                  <span className="gallery-diamond" aria-hidden="true"/>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
    <a className="button" href={sitePath('/activities')}>Check Out</a>
  </section>
  <section id="drinks" className="mint home-drinks"><Waves tall/><Title top="Sip" bottom="Our Drinks"/><div className="feature"><div className="home-drinks-art">
    <HomeImage name="iced-matcha" width={909} height={1184} alt="Iced matcha"/>
    <HomeImage name="iced-latte" width={671} height={1124} alt="Iced latte"/>
  </div><article id="drink-menu"><em>The drink list</em><h3>Favorites</h3>{['Iced Latte','Matcha','Iced Cappuccino','Hot Chocolate','Lemonade','Espresso'].map((v,i)=><p key={v}><span>{v}</span><span>${[4,5,4,3,4,2][i]}</span></p>)}<a className="button" href={sitePath('/cafe')}>Check Menu</a></article></div></section>
  <section className="yellow home-workshops"><Title top="Join Recent" bottom="Workshops"/><div className="cards">{['Beading & Keychains','Tatreez Embroidery','Candle Making'].map((name,i)=><article key={name} className="home-workshop"><em>{["all levels","Thread by thread","Smells so good"][i]}</em><HomeImage name="workshop" alt=""/><h3>{name}</h3><p className="workshop-description">{["Make your own bracelet or keychain, bead by bead.","Learn cross-stitch patterns passed down through generations.","Pour, scent and decorate a candle to light at home."][i]}</p><p>{['December 4th','December 12th','January 3rd'][i]}</p><a className="button" href={bookingPath(name)}>Book Seat</a></article>)}</div></section>
  <section className="feature grid-paper home-blind"><i className="torn-edge" aria-hidden="true"/><div><Title top="Blind" bottom="Date"/><p>You never know what you’ll fall in love with.<br/>Let fate pick your next favorite.</p><a className="button" href={sitePath('/blind-date')}>Pick Date</a></div>
    <img className="home-blind-heart hover-wiggle" src={sitePath('/images/shared/coaster-heart-half.webp')} alt=""/>
    <img className="home-blind-heart is-small hover-wiggle" src={sitePath('/images/shared/coaster-heart-half.webp')} alt=""/><figure><HomeImage name="blind-date" width={1333} height={1203} alt="Pink envelope with illustrated cupids"/><span>From: Fate</span><span>To: you</span></figure></section>
  <section className="feature mint home-mug"><div><HomeImage name="pink-mug" width={1026} height={1026} alt="Illustrated pink mug"/></div><div><Title top="Your Mug," bottom="Your Rules"/><ol><li><span>Pick Your Mug</span></li><li><span>Paint Your Design Digitally</span></li><li><span>Post it and Tag Us!</span></li></ol><a className="button" href={sitePath('/mug-drawing')}>Start Designing</a></div></section>
  <section id="board" className="stripes">
    <Title top="Our" bottom="Board"/>
    <PhotoBoard/>
  </section></div>;
}
