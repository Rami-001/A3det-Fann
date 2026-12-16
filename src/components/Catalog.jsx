import React, { useLayoutEffect, useRef, useState } from 'react';
import '../styles/catalog.css';

function columnsForWidth(width) {
  if (width >= 1000) return 5;
  if (width >= 790) return 4;
  if (width >= 560) return 3;
  return width >= 310 ? 2 : 1;
}

export default function Catalog({ type, categories, items, renderItem, allPageSize = 30 }) {
  const container = useRef(null);
  const [active, setActive] = useState('all');
  const [anchor, setAnchor] = useState(0);
  const [columns, setColumns] = useState(1);
  const noun = type === 'cafe' ? 'drinks' : 'products';

  useLayoutEffect(() => {
    const element = container.current;
    const resize = () => setColumns(columnsForWidth(element.clientWidth));
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const filtered = active === 'all' ? items : items.filter(item => item.category === active);
  const capacity = active === 'all' ? allPageSize : columns;
  // Keep the current item on screen when the number of columns changes.
  const start = Math.floor(anchor / capacity) * capacity;
  const end = Math.min(start + capacity, filtered.length);
  const visible = new Set(filtered.slice(start, end));
  const filters = [{ id: 'all', label: 'All' }, ...categories];

  function changePage(next) {
    setAnchor(next);
    if (active === 'all') {
      container.current.querySelector('.tab-all').focus({ preventScroll: true });
      container.current.scrollIntoView({ block: 'start' });
    }
  }

  return (
    <div className="catalog" ref={container} style={{ '--columns': columns }}>
      <div className={type + '-tabs catalog-filters'} role="group" aria-label={'Filter ' + noun}>
        {filters.map(({ id, label }) => (
          <button type="button" key={id} className={'pill tab-' + id}
            aria-pressed={active === id} onClick={() => { setActive(id); setAnchor(0); }}>
            {label}
          </button>
        ))}
      </div>
      <ul className={type + '-grid catalog-list'} aria-label={noun}>
        {/* Keep each quantity picker mounted when its card leaves the visible page. */}
        {items.map(item => (
          <li key={item.id} hidden={!visible.has(item)} className={type === 'shop' ? 'hover-lift' : undefined}>
            {renderItem(item)}
          </li>
        ))}
      </ul>
      {filtered.length > capacity && (
        <div className="catalog-pagination">
          <button type="button" aria-label={'Previous ' + noun} disabled={start === 0}
            onClick={() => changePage(start - capacity)}/>
          <span aria-live="polite" aria-atomic="true">
            {start + 1 === end ? end : `${start + 1}–${end}`} of {filtered.length}
          </span>
          <button type="button" aria-label={'Next ' + noun} disabled={end === filtered.length}
            onClick={() => changePage(end)}/>
        </div>
      )}
    </div>
  );
}
