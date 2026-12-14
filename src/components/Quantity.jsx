import React from 'react';

/** "- 1 +" quantity picker used on the Café menu and Shop cards. */
export default function Quantity({ value, onChange, min = 1, max = 20, label = 'Quantity' }) {
  return <div className="quantity" role="group" aria-label={label}>
    <button type="button" aria-label="Less" disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>−</button>
    <span aria-live="polite">{value}</span>
    <button type="button" aria-label="More" disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>+</button>
  </div>;
}
