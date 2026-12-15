import React from 'react';

/**
 * Yellow "YOUR TICKET" card with punched notches and a dashed tear line.
 * `notch` is the colour of the section behind the ticket.
 */
export default function Ticket({ subtitle, rows, notch, className = '', children }) {
  return <div className={'ticket ' + className} style={{ '--notch': notch }}>
    <h2>Your Ticket<span>{subtitle}</span></h2>
    <dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <div className="ticket-tear" aria-hidden="true"/>
    <div className="ticket-action">{children}</div>
  </div>;
}
