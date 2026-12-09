import { sitePath } from '../sitePath';
import React, { useState } from 'react';

export default function Photo({ page, name, label, className = '' }) {
  const [missing, setMissing] = useState(false);
  return missing
    ? <span className={'photo placeholder ' + className} role="img" aria-label={label}>{label}</span>
    : <img className={'photo ' + className} src={sitePath('/images/' + page + '/' + name + '.webp')} alt={label} onError={() => setMissing(true)} />;
}
