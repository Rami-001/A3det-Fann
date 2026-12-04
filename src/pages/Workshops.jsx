import React from 'react';
import Photo from '../components/Photo';
import { ActivityPhoto } from './Activities';

export function WorkshopPhoto({className}) {
  return <Photo page="workshops" name="beading-class" label="Beading workshop" className={className}/>;
}
export default function Workshops() {
  return <><section className="hero pink split"><div className="bubble"><h1>Book<span>a Seat</span></h1><p>Small guided classes where you learn a craft, meet new people and leave with something you made.</p><a className="button" href="#featured">Workshops</a></div><div className="pair"><WorkshopPhoto/><WorkshopPhoto/></div></section>
  <section id="featured" className="feature yellow"><WorkshopPhoto/><div><h2>Beading &amp;<span>Keychains</span></h2><h3>December 2nd</h3><p>Make your own bracelet or keychain, bead by bead, with someone by your side the whole way.</p><ul><li>Basic Materials Included</li><li>Your Own Finished Piece</li><li>Guided Class with an Expert</li></ul><button onClick={()=>document.getElementById('booking').showModal()}>Book Now</button></div></section>
  <h2 className="mint band">Coming Up Next</h2>{['Tatreez Embroidery','Arabic Calligraphy','Candle Making','Galentine’s Craft Night'].map((name,i)=><section className="row" key={name}><ActivityPhoto index={[1,3,4,5][i]}/><h3>{name}</h3><button onClick={()=>document.getElementById('booking').showModal()}>Book Seat</button><details><summary>Take a Peek</summary>{name} workshop</details></section>)}</>;
}
