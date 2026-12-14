import React, { createContext, useContext } from 'react';

/*
 * Keeps a Figma composition (cups, polaroids, coasters…) together and
 * scales it with the screen. Pieces use the Figma frame's own pixel
 * coordinates; they are turned into percentages of the board.
 */
const Size = createContext({ w: 1, h: 1 });

export function Art({ w, h, className = '', children }) {
  return <div className={'art ' + className} style={{ aspectRatio: `${w} / ${h}` }}>
    <Size.Provider value={{ w, h }}>{children}</Size.Provider>
  </div>;
}

export function Piece({ x, y, w, h, src, alt = '', className = '', style, children }) {
  const size = useContext(Size);
  const box = {
    position: 'absolute', maxWidth: 'none',
    left: `${(x / size.w) * 100}%`, top: `${(y / size.h) * 100}%`,
    width: `${(w / size.w) * 100}%`, height: h == null ? 'auto' : `${(h / size.h) * 100}%`,
    ...style,
  };
  return src
    ? <img src={src} alt={alt} draggable={false} className={className} style={box} decoding="async"/>
    : <div className={className} style={box}>{children}</div>;
}
