import React from 'react';

const COLORS = [['#ffb3c9', 'white', -4], ['#ffe3ea', 'var(--wine)', 3], ['#9ac6ae', 'white', -3], ['#fff5be', 'var(--wine)', 4]];

/** Four tilted, numbered step cards (Blind Date and Mug Drawing). Each straightens on hover. */
export default function StepCards({ labels }) {
  return <ol className="step-cards">
    {labels.map((label, i) => {
      const [background, color, tilt] = COLORS[i];
      return <li key={label} data-reveal style={{ transitionDelay: i * 90 + 'ms' }}>
        <div className="hover-straighten" style={{ '--r': tilt + 'deg' }}>
          <span style={{ background, color }}>{i + 1}</span>
          <p>{label}</p>
        </div>
      </li>;
    })}
  </ol>;
}
