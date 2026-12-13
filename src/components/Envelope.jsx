import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, WaxSeal, InkBorder, Posy, Petal, HeartDivider, Stamp } from './Decor.jsx';
import { EVENT } from '../config.js';

const ORDER = ['closed', 'seal', 'flap', 'slide', 'rise', 'done'];

// [phase, ms after tap]
const TIMELINE = [
  ['seal', 0],
  ['flap', 700],
  ['slide', 1650],
  ['rise', 3050],
  ['done', 4350],
];
const TIMELINE_REDUCED = [
  ['seal', 0],
  ['flap', 0],
  ['slide', 0],
  ['rise', 0],
  ['done', 650],
];

const soft = [0.45, 0.05, 0.25, 1];
const settle = [0.22, 1, 0.36, 1];

function MiniCard() {
  return (
    <div className="mini-card scallop paper-cream">
      <InkBorder inset={9} />
      <div className="mini-card__inner">
        <p className="mini-card__society">
          {EVENT.society} · {EVENT.chapter}
        </p>
        <p className="mini-card__script">A Farewell</p>
        <p className="mini-card__serif">
          <em>to</em> Remember
        </p>
        <p className="mini-card__date">
          17 <Heart size={9} /> 12 <Heart size={9} /> 2026
        </p>
      </div>
    </div>
  );
}

const PETALS = [
  { x: '6%', d: 0, dur: 26, s: 14, sw: 34 },
  { x: '21%', d: 8, dur: 31, s: 10, sw: -26 },
  { x: '37%', d: 3.5, dur: 24, s: 12, sw: 22 },
  { x: '64%', d: 13, dur: 29, s: 11, sw: -30 },
  { x: '79%', d: 1.5, dur: 33, s: 15, sw: 28 },
  { x: '92%', d: 10, dur: 27, s: 10, sw: -20 },
];

/* a few blush petals drifting down very slowly */
function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {PETALS.map((p, i) => (
        <motion.span
          key={i}
          className="petal"
          style={{ left: p.x }}
          initial={{ y: '-6vh', x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: '106vh',
            x: [0, p.sw, -p.sw / 2, p.sw / 3, 0],
            rotate: [0, 90, 200, 280, 360],
            opacity: [0, 0.75, 0.75, 0.6, 0],
          }}
          transition={{ duration: p.dur, delay: p.d, repeat: Infinity, ease: 'linear' }}
        >
          <Petal size={p.s} />
        </motion.span>
      ))}
    </div>
  );
}

const HEARTS = [
  { x: '22%', d: 0.0, s: 12, drift: -18 },
  { x: '40%', d: 0.25, s: 9, drift: 10 },
  { x: '62%', d: 0.1, s: 13, drift: 16 },
  { x: '78%', d: 0.4, s: 8, drift: -8 },
  { x: '52%', d: 0.55, s: 10, drift: -4 },
];

export default function Envelope({ onOpened, onOpenStart, reduced }) {
  const [phase, setPhase] = useState('closed');
  const timers = useRef([]);
  const at = (p) => ORDER.indexOf(phase) >= ORDER.indexOf(p);

  const open = () => {
    if (phase !== 'closed') return;
    onOpenStart?.();
    (reduced ? TIMELINE_REDUCED : TIMELINE).forEach(([p, t]) => {
      timers.current.push(setTimeout(() => setPhase(p), t));
    });
  };

  useEffect(() => {
    if (phase === 'done') onOpened();
  }, [phase, onOpened]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const onKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open();
    }
  };

  const dur = (s) => (reduced ? 0.01 : s);

  // the envelope "shell" (everything except the card) sinks away once the card rises
  const shell = at('rise')
    ? { y: '26%', opacity: 0, transition: { duration: dur(1.1), ease: soft } }
    : { y: '0%', opacity: 1 };

  let card = { y: '0%', scale: 1, rotate: 0 };
  if (at('slide')) card = { y: '-104%', scale: 1, rotate: -0.6 };
  if (at('rise')) card = { y: '-14%', scale: 1.14, rotate: 0.4 };

  const cardTransition = at('rise')
    ? { duration: dur(1.2), ease: settle }
    : { duration: dur(1.35), ease: soft };

  return (
    <motion.section
      className="env-stage"
      aria-label="A sealed envelope"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: reduced ? 0.2 : 0.9, ease: soft } }}
      transition={{ duration: 0.8 }}
    >
      {!reduced && <Petals />}
      <motion.div
        className="env-kicker"
        animate={{ opacity: phase === 'closed' ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        aria-hidden="true"
      >
        <span>GDG On Campus IGDTUW</span>
        <HeartDivider width={120} />
      </motion.div>
      <motion.div
        className="env-float"
        animate={
          phase === 'closed' && !reduced
            ? { y: [0, -7, 0], rotate: [-0.7, 0.35, -0.7] }
            : { y: at('slide') ? '16%' : 0, rotate: 0 }
        }
        transition={
          phase === 'closed' && !reduced
            ? { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }
            : { duration: dur(1.2), ease: soft }
        }
      >
        <div
          className={`envelope ${phase === 'closed' ? 'is-closed' : ''}`}
          role="button"
          tabIndex={0}
          aria-label="Tap to open the envelope addressed to our dearest GDG seniors"
          aria-pressed={phase !== 'closed'}
          onClick={open}
          onKeyDown={onKey}
        >
          <motion.div className="env-ground" animate={shell} aria-hidden="true" />

          {/* back of the envelope with its gingham liner */}
          <motion.div className="env-layer env-back" animate={shell} aria-hidden="true">
            <svg viewBox="0 0 400 280" preserveAspectRatio="none">
              <defs>
                <pattern id="gingham" width="14" height="14" patternUnits="userSpaceOnUse">
                  <rect width="14" height="14" fill="#F6EDE6" />
                  <rect width="7" height="14" fill="#E9C4C6" opacity="0.55" />
                  <rect width="14" height="7" fill="#E9C4C6" opacity="0.55" />
                </pattern>
              </defs>
              <rect width="400" height="280" rx="4" fill="#EBDDC4" />
              <path d="M12 8 H388 L200 158 Z" fill="url(#gingham)" />
              <path d="M12 8 H388 L200 158 Z" fill="none" stroke="#D9C7AA" strokeWidth="1" />
            </svg>
          </motion.div>

          {/* the invitation card tucked inside */}
          <motion.div
            className="env-card"
            style={{ zIndex: at('rise') ? 8 : 2 }}
            animate={card}
            transition={cardTransition}
            aria-hidden="true"
          >
            <MiniCard />
          </motion.div>

          {/* front pocket: two side folds + bottom fold */}
          <motion.div className="env-layer env-pocket" animate={shell} aria-hidden="true">
            <svg viewBox="0 0 400 280" preserveAspectRatio="none">
              <defs>
                <filter id="fold-shadow" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="-1.2" stdDeviation="1.6" floodColor="#6B5338" floodOpacity="0.18" />
                </filter>
              </defs>
              <path d="M0 2 L192 150 Q197 154 192 158 L0 278 Z" fill="#F1E7D4" filter="url(#fold-shadow)" />
              <path d="M400 2 L208 150 Q203 154 208 158 L400 278 Z" fill="#EFE4CF" filter="url(#fold-shadow)" />
              <path d="M0 280 L190 132 Q200 124 210 132 L400 280 Z" fill="#F6EEDF" filter="url(#fold-shadow)" />
              <path d="M2 278 L190 133" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1" />
            </svg>
            <p className="env-address">
              To our dearest <span className="env-address__gdg">GDG</span> seniors
            </p>
            <p className="env-from">With love, from your juniors</p>
          </motion.div>

          {/* top flap — hinged at the top edge, with an outer and inner face */}
          <motion.div
            className="env-flap"
            style={{ zIndex: at('slide') ? 1 : 5 }}
            initial={false}
            animate={{ rotateX: at('flap') ? 180 : 0, ...(at('rise') ? shell : {}) }}
            transition={{ duration: dur(0.95), ease: [0.6, 0.02, 0.3, 1] }}
            aria-hidden="true"
          >
            <div className="env-flap__face env-flap__face--out">
              <svg viewBox="0 0 400 170" preserveAspectRatio="none">
                <path d="M0 0 H400 L216 156 Q200 168 184 156 Z" fill="#F8F1E3" />
                <path d="M2 1 L184 155" stroke="#E4D5BB" strokeWidth="1" />
                <path d="M398 1 L216 155" stroke="#E4D5BB" strokeWidth="1" />
              </svg>
            </div>
            <div className="env-flap__face env-flap__face--in">
              <svg viewBox="0 0 400 170" preserveAspectRatio="none">
                <path d="M0 170 H400 L216 14 Q200 2 184 14 Z" fill="#EADCC3" />
                <path d="M14 168 H386 L208 22 Q200 16 192 22 Z" fill="url(#gingham)" opacity="0.9" />
              </svg>
            </div>
          </motion.div>

          <motion.div className="env-stamp" animate={shell} aria-hidden="true">
            <Stamp />
          </motion.div>

          {/* heart wax seal */}
          <motion.div
            className="env-seal"
            initial={false}
            animate={
              at('seal')
                ? { scale: [1, 1.1, 0.85], y: [0, -8, 34], rotate: [0, -10, 22], opacity: [1, 1, 0] }
                : { scale: 1, y: 0, rotate: 0, opacity: 1 }
            }
            transition={{ duration: dur(0.75), times: [0, 0.35, 1], ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <Posy className="env-seal__posy" />
            <WaxSeal size="100%" className="env-seal__wax" />
          </motion.div>

          {/* a few tiny hand-drawn hearts escape as the card slides out */}
          {!reduced &&
            at('slide') &&
            !at('done') &&
            HEARTS.map((h, i) => (
              <motion.span
                key={i}
                className="env-heart"
                style={{ left: h.x }}
                initial={{ y: 0, x: 0, opacity: 0, scale: 0.6 }}
                animate={{ y: -150 - i * 14, x: h.drift, opacity: [0, 0.9, 0], scale: 1, rotate: h.drift / 2 }}
                transition={{ duration: 2.4, delay: 0.3 + h.d, ease: 'easeOut' }}
                aria-hidden="true"
              >
                <Heart size={h.s} filled={i % 2 === 0} strokeWidth={7} />
              </motion.span>
            ))}
        </div>
      </motion.div>

      <motion.div
        className="env-hint"
        animate={{ opacity: phase === 'closed' ? 1 : 0, y: phase === 'closed' ? 0 : 10 }}
        transition={{ duration: 0.6 }}
        aria-hidden={phase !== 'closed'}
      >
        <p className="env-hint__line">There's a little something for you…</p>
        <button type="button" className="env-hint__tap" onClick={open} tabIndex={-1}>
          Tap to open <Heart size={11} filled={false} strokeWidth={8} />
        </button>
      </motion.div>
    </motion.section>
  );
}
