import React, { useId } from 'react';

// Unit coordinates let one outline scale to any card, photo or button.
const petals = Array.from({ length: 20 }, (_, i) => {
  const a = i * Math.PI / 10;
  const point = (angle, radius) =>
    [0.5 + radius * Math.cos(angle), 0.5 + radius * Math.sin(angle)].map(n => n.toFixed(5)).join(' ');
  return 'Q' + point(a + Math.PI / 20, .54) + ' ' + point(a + Math.PI / 10, .46);
}).join(' ');

const buttonEdge = 'q5 -5 10 0 '.repeat(10);
const buttonReturn = 'q-5 5 -10 0 '.repeat(10);

// A fixed irregular edge keeps the paper consistent across renders.
const tears = Array.from({ length: 240 }, (_, i) =>
  (i / 239).toFixed(5) + ',' + (.22 + .11 * Math.sin(i * .57) + .11 * Math.sin(i * 2.31)).toFixed(4)
).join(' ');

export function ShapeDefinitions() {
  return <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
    <defs>
      <clipPath id="flower" clipPathUnits="objectBoundingBox">
        <path d={'M.96 .5 ' + petals + 'Z'}/>
      </clipPath>
      <clipPath id="torn" clipPathUnits="objectBoundingBox">
        <polygon points={tears + ' 1,1 0,1'}/>
      </clipPath>
      <clipPath id="button-edge" clipPathUnits="objectBoundingBox">
        <path transform="scale(.007142857 .025)" d={`M20 2.6 ${buttonEdge}
          Q126 -.4 129.4 5.2 Q136.1 5.4 136.6 12.1 Q142 15.3 138.9 20 Q142 24.7 136.6 27.9
          Q136.1 34.6 129.4 34.8 Q126 40.4 120 37.4 ${buttonReturn}
          Q14 40.4 10.6 34.8 Q3.9 34.6 3.4 27.9 Q-2 24.7 1.1 20 Q-2 15.3 3.4 12.1
          Q3.9 5.4 10.6 5.2 Q14 -.4 20 2.6Z`}/>
      </clipPath>
    </defs>
  </svg>;
}

export function Waves({ color = '#b8d9ca', horizontal = false, tall = false }) {
  const id = useId();
  const width = horizontal ? 330 : 124;
  const height = horizontal ? 124 : tall ? 440 : 192;
  return <svg aria-hidden="true" className={'pat wave-stripes' + (tall ? ' tall' : '')}>
    <defs>
      <pattern id={id} patternUnits="userSpaceOnUse" width={width} height={height}
        viewBox="0 0 124 192" preserveAspectRatio="none">
        <path fill={color} transform={horizontal ? 'matrix(0 1.54839 .64516 0 0 0)' : undefined}
          d="M31 0 C48 64 14 128 31 192 H93 C76 128 110 64 93 0Z"/>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`}/>
  </svg>;
}
