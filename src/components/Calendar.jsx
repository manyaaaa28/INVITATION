import { motion } from 'framer-motion';
import { EVENT } from '../config.js';
import { Stamp, Twine, Washi, tornClip } from './Decor.jsx';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function Calendar({ reduced, parts = 'all' }) {
  const { year, month, day } = EVENT;
  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const rows = Math.ceil((first + days) / 7);

  const cells = [];
  for (let i = 0; i < rows * 7; i++) {
    const d = i - first + 1;
    cells.push(d >= 1 && d <= days ? d : null);
  }

  // position of the special date, in 100×100 units per cell (for the overlay)
  const idx = first + day - 1;
  const col = idx % 7;
  const row = Math.floor(idx / 7);
  const cx = col * 100 + 50;
  const cy = row * 100 + 50;

  const draw = reduced
    ? { initial: { pathLength: 1 }, whileInView: { pathLength: 1 } }
    : {
        initial: { pathLength: 0, opacity: 0 },
        whileInView: { pathLength: 1, opacity: 1 },
        viewport: { once: true, amount: 0.6 },
      };

  // the annotation lives in the empty cells after the last day when there is room,
  // with the arrow travelling up the gap between two columns
  const lastIdx = first + days - 1;
  const lastRow = Math.floor(lastIdx / 7);
  const freeCols = 6 - (lastIdx % 7);
  const noteInGrid = freeCols >= 2 && lastRow > row && col <= 5;
  const noteX = (7 - freeCols) * 100 + 8;
  const noteY = lastRow * 100 + 6;
  const gapX = (col + 1) * 100;

  const weekdayName = WEEKDAY_NAMES[new Date(year, month, day).getDay()];

  const sheet = (
      <div className="calendar-wrap lift" style={{ '--rot': '-2.2deg' }}>
        <Washi variant="gingham" className="calendar__tape" />
        <div className="calendar paper-ivory" style={{ clipPath: tornClip(23, { depth: 1.6, step: 2 }) }}>
          <h2 className="calendar__month">
            {MONTHS[month]}
            <span className="calendar__year">{year}</span>
          </h2>

          <div className="calendar__weekdays" aria-hidden="true">
            {WEEKDAYS.map((w, i) => (
              <span key={i}>{w}</span>
            ))}
          </div>

          <div
            className="calendar__grid"
            style={{ aspectRatio: `7 / ${rows}`, gridTemplateRows: `repeat(${rows}, 1fr)` }}
            role="grid"
            aria-label={`${MONTHS[month]} ${year}. The ${day}th, a ${weekdayName}, is the farewell.`}
          >
            {cells.map((d, i) => (
              <span
                key={i}
                role="gridcell"
                className={`calendar__cell ${d === day ? 'is-date' : ''} ${i % 7 === 0 ? 'is-sun' : ''}`}
                aria-label={d ? (d === day ? `${d} December — the farewell` : `${d}`) : undefined}
              >
                {d ?? ''}
              </span>
            ))}

            <svg
              className="calendar__overlay"
              viewBox={`0 0 700 ${rows * 100}`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <motion.path
                d={`M${cx + 2} ${cy + 40} C ${cx - 18} ${cy + 22}, ${cx - 46} ${cy + 6}, ${cx - 42} ${cy - 20} C ${cx - 38} ${
                  cy - 42
                }, ${cx - 12} ${cy - 44}, ${cx} ${cy - 22} C ${cx + 10} ${cy - 44}, ${cx + 40} ${cy - 44}, ${cx + 42} ${
                  cy - 18
                } C ${cx + 44} ${cy + 4}, ${cx + 18} ${cy + 24}, ${cx - 4} ${cy + 44} C ${cx - 6} ${cy + 46}, ${cx - 9} ${
                  cy + 42
                }, ${cx - 3} ${cy + 38}`}
                fill="none"
                stroke="#8C293E"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                transition={{ duration: 1.6, ease: 'easeInOut', delay: 0.3 }}
                {...draw}
              />
              {noteInGrid && (
                <>
                  <motion.path
                    d={`M${noteX + 18} ${noteY - 2} C ${gapX + 16} ${noteY - 30}, ${gapX - 2} ${cy + 110}, ${gapX - 4} ${cy + 54}`}
                    fill="none"
                    stroke="#8C293E"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    transition={{ duration: 0.9, ease: 'easeOut', delay: 1.7 }}
                    {...draw}
                  />
                  <motion.path
                    d={`M${gapX - 22} ${cy + 72} L ${gapX - 4} ${cy + 52} L ${gapX + 10} ${cy + 76}`}
                    fill="none"
                    stroke="#8C293E"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    transition={{ duration: 0.4, ease: 'easeOut', delay: 2.5 }}
                    {...draw}
                  />
                </>
              )}
            </svg>

            {noteInGrid && (
              <motion.span
                className="calendar__note hand"
                style={{
                  left: `${(noteX / 700) * 100}%`,
                  top: `${(noteY / (rows * 100)) * 100}%`,
                  rotate: -6,
                }}
                initial={reduced ? false : { opacity: 0, y: 4 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.8, delay: 2.2 }}
              >
                mark your
                <br />
                calendars
              </motion.span>
            )}
          </div>
          {!noteInGrid && <p className="calendar__note calendar__note--below hand">mark your calendars ↑</p>}
        </div>
      </div>
  );

  const extras = (
      <div className="calendar-extras">
        <div className="tag lift" style={{ '--rot': '3deg' }}>
          <Twine className="tag__twine" />
          <div className="tag__body paper-kraft">
            <span className="tag__hole" aria-hidden="true" />
            <p className="tag__label">when</p>
            <p className="tag__value">{EVENT.timeLabel}</p>
            <p className="tag__label">where</p>
            <p className="tag__value">{EVENT.venue}</p>
            <p className="tag__small">{EVENT.venueCity}</p>
          </div>
        </div>
        <Stamp className="calendar__stamp lift" style={{ '--rot': '-5deg' }} />
      </div>
  );

  const srText = (
      <p className="sr-only">
        The farewell is on {weekdayName}, {EVENT.dateLabel}, {EVENT.timeLabel}, at {EVENT.venue}, {EVENT.venueCity}.
      </p>
  );

  if (parts === 'sheet') {
    return (
      <>
        {sheet}
        {srText}
      </>
    );
  }
  if (parts === 'extras') return extras;
  return (
    <div className="calendar-group">
      {sheet}
      {extras}
      {srText}
    </div>
  );
}
