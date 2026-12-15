import React from 'react';

// The source photos include transparent corners and their own rotation.
// Straighten the photo inside the crop, then tilt the entire print.
export function Polaroid({ className, src, alt, tilt, photoTilt, scale, eager = false }) {
  return (
    <figure className={`polaroid hover-straighten ${className}`} style={{ '--r': tilt + 'deg' }}>
      <div className="polaroid-window">
        <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
          style={{ transform: `rotate(${-photoTilt}deg) scale(${scale})` }}/>
      </div>
    </figure>
  );
}
