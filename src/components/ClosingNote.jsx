import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CLOSING, EVENT } from '../config.js';
import { downloadIcs, googleCalendarUrl } from '../calendarLinks.js';
import { Heart, PressedFlower, Washi, WaxSeal, tornClip } from './Decor.jsx';

export default function ClosingNote({ onReplay }) {
  const [calOpen, setCalOpen] = useState(false);

  return (
    <section className="closing" aria-label="See you later">
      <div className="closing-note-wrap lift" style={{ '--rot': '-1deg' }}>
        <Washi variant="blush" className="closing__tape" />
        <div className="closing-note paper-ivory" style={{ clipPath: tornClip(41, { top: false, depth: 3, step: 2 }) }}>
          <div className="closing-note__gingham" aria-hidden="true" />
          <PressedFlower size={36} className="closing__flower" />
          <p className="closing__line">{CLOSING.line}</p>
          <p className="closing__date">{EVENT.shortDate}</p>
          <p className="closing__see hand">{CLOSING.seeYou}</p>
          <p className="closing__love">{CLOSING.withLove}</p>
          <p className="closing__from">{CLOSING.from}</p>

          <nav className="closing__links" aria-label="Plan your visit">
            <a className="ink-link" href={EVENT.mapsUrl} target="_blank" rel="noopener noreferrer">
              get directions <span aria-hidden="true">→</span>
            </a>
            <span className="closing__sep" aria-hidden="true">
              <Heart size={7} />
            </span>
            <button
              type="button"
              className="ink-link"
              aria-expanded={calOpen}
              aria-controls="cal-options"
              onClick={() => setCalOpen((o) => !o)}
            >
              add to calendar
            </button>
          </nav>

          <AnimatePresence initial={false}>
            {calOpen && (
              <motion.div
                id="cal-options"
                className="closing__cal"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45 }}
              >
                <span className="hand">pencil us in ~</span>
                <a className="ink-link ink-link--small" href={googleCalendarUrl()} target="_blank" rel="noopener noreferrer">
                  Google Calendar
                </a>
                <span aria-hidden="true">·</span>
                <button type="button" className="ink-link ink-link--small" onClick={downloadIcs}>
                  Apple / Outlook (.ics)
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <button type="button" className="reseal" onClick={onReplay}>
        <span className="reseal__seal" aria-hidden="true">
          <WaxSeal size={26} />
        </span>
        <span className="hand">seal the letter again</span>
      </button>
    </section>
  );
}
