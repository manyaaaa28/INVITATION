import { useState } from 'react';
import { PHOTOS, PHOTOS_CAPTION } from '../config.js';
import { Washi } from './Decor.jsx';

const TILTS = ['-4deg', '3deg', '-1.5deg'];
const TAPES = ['blush', 'sage', 'gingham'];

function Polaroid({ photo, i, onFail }) {
  return (
    <figure className="polaroid lift" style={{ '--rot': TILTS[i % 3] }}>
      <Washi variant={TAPES[i % 3]} className="polaroid__tape" />
      <div className="polaroid__img">
        <img src={photo.src} alt={photo.alt || photo.caption || 'GDG memories'} loading="lazy" onError={onFail} />
      </div>
      {photo.caption && <figcaption className="hand">{photo.caption}</figcaption>}
    </figure>
  );
}

export default function Polaroids() {
  const [failed, setFailed] = useState([]);
  const photos = PHOTOS.filter((p) => p && p.src && !failed.includes(p.src)).slice(0, 3);
  if (photos.length === 0) return null; // hide gracefully

  return (
    <section className="memories" aria-label="Memories">
      <div className={`memories__row memories__row--${photos.length}`}>
        {photos.map((p, i) => (
          <Polaroid key={p.src} photo={p} i={i} onFail={() => setFailed((f) => [...f, p.src])} />
        ))}
      </div>
      <p className="memories__caption hand">{PHOTOS_CAPTION}</p>
    </section>
  );
}

/* Collage version: one or two overlapping Polaroids, or a fallback when no photos */
export function PolaroidStack({ fallback = null }) {
  const [failed, setFailed] = useState([]);
  const photos = PHOTOS.filter((p) => p && p.src && !failed.includes(p.src)).slice(0, 2);
  if (photos.length === 0) return fallback;

  return (
    <section className="polaroid-stack" aria-label="Memories">
      <div className="polaroid-stack__pile">
        {photos.map((p, i) => (
          <Polaroid key={p.src} photo={p} i={i} onFail={() => setFailed((f) => [...f, p.src])} />
        ))}
      </div>
      <p className="memories__caption hand">{PHOTOS_CAPTION}</p>
    </section>
  );
}
