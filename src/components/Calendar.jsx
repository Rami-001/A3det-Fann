import React from 'react';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const FIRST_COLUMN = 1; // 1 December 2026 is a Tuesday
const DAYS_IN_MONTH = 31;

/** "Sat 12 December" */
export function dayLabel(day) {
  return `${WEEKDAYS[new Date(2026, 11, day).getDay()]} ${day} December`;
}

/**
 * December 2026 calendar used on Booking and Blind Date.
 * Mondays are closed (we open Tuesday to Sunday) so they can't be picked.
 * `marked` days get a pink circle (spots left), the selected day a teal one.
 */
export default function Calendar({ selected, onSelect, marked = [5, 19], color = '#ffdce5' }) {
  const cells = [...Array(FIRST_COLUMN).fill(null), ...Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1)];
  return <div className="calendar" style={{ background: color }}>
    {DAYS.map(day => <span key={day} className="calendar-weekday">{day}</span>)}
    {cells.map((day, i) => {
      if (day === null) return <span key={'empty' + i}/>;
      const closed = i % 7 === 0;
      const state = day === selected ? 'is-selected' : marked.includes(day) ? 'is-marked' : '';
      return <span key={day} className="calendar-cell">
        <button type="button" className={state} disabled={closed} aria-pressed={day === selected}
          aria-label={`${day} December${closed ? ' (closed)' : ''}`} onClick={() => onSelect(day)}>{day}</button>
      </span>;
    })}
  </div>;
}
