import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LETTER } from '../config.js';
import { Heart, Posy, WaxSeal, Washi } from './Decor.jsx';

export default function LetterEnvelope({ reduced, floating = false }) {
  const [open, setOpen] = useState(false);
  const d = (s) => (reduced ? 0.01 : s);
  const envRef = useRef(null);
  const closeRef = useRef(null);
  const wasOpen = useRef(false);

  // floating (desktop collage) letter: Esc closes, focus moves into it and back
  useEffect(() => {
    if (!floating) return undefined;
    if (open) {
      wasOpen.current = true;
      const t = setTimeout(() => closeRef.current?.focus({ preventScroll: true }), reduced ? 30 : 1100);
      const onKey = (e) => e.key === 'Escape' && setOpen(false);
      window.addEventListener('keydown', onKey);
      return () => {
        clearTimeout(t);
        window.removeEventListener('keydown', onKey);
      };
    }
    if (wasOpen.current) envRef.current?.focus({ preventScroll: true });
    return undefined;
  }, [open, floating]);

  const letter = (
    <motion.div
      className="letter paper-ivory"
      initial={reduced ? false : { rotateX: -78, scaleY: 0.34, y: -30 }}
      animate={{ rotateX: 0, scaleY: 1, y: 0 }}
      exit={reduced ? { opacity: 0 } : { rotateX: -70, scaleY: 0.4, opacity: 0, transition: { duration: 0.55, ease: [0.45, 0.05, 0.25, 1] } }}
      transition={{ duration: d(1.2), ease: [0.22, 1, 0.36, 1], delay: d(0.75) }}
    >
      <span className="letter__crease letter__crease--1" aria-hidden="true" />
      <span className="letter__crease letter__crease--2" aria-hidden="true" />
      <div className="letter__text">
        <p className="letter__greeting">{LETTER.greeting}</p>
        {LETTER.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <p className="letter__closing">{LETTER.closing}</p>
        <p className="letter__from">{LETTER.from}</p>
      </div>
    </motion.div>
  );

  return (
    <div className="note">
      <div className="note-env-wrap lift" style={{ '--rot': '2deg' }}>
        <Washi variant="sage" className="note-env__tape" />
        <button
          type="button"
          ref={envRef}
          className={`note-env ${open && !floating ? 'is-open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="little-letter"
        >
          <span className="note-env__back" aria-hidden="true" />
          <motion.span
            className="note-env__paper paper-ivory"
            aria-hidden="true"
            animate={{ y: open ? '-38%' : '0%' }}
            transition={{ duration: d(0.8), ease: [0.45, 0.05, 0.25, 1], delay: open ? d(0.45) : 0 }}
          />
          <span className="note-env__pocket" aria-hidden="true">
            <svg viewBox="0 0 300 200" preserveAspectRatio="none">
              <path d="M0 2 L144 108 L0 198 Z" fill="#D2AE82" />
              <path d="M300 2 L156 108 L300 198 Z" fill="#CDA97C" />
              <path d="M0 200 L150 92 L300 200 Z" fill="#D9BA90" />
              <path d="M2 198 L150 93 L298 198" fill="none" stroke="#B48E62" strokeWidth="0.8" opacity="0.6" />
            </svg>
          </span>
          <motion.span
            className="note-env__flap"
            aria-hidden="true"
            animate={{ rotateX: open ? 180 : 0 }}
            transition={{ duration: d(0.7), ease: [0.6, 0.02, 0.3, 1], delay: open ? 0 : d(0.4) }}
            style={{ zIndex: open ? 1 : 4 }}
          >
            <svg viewBox="0 0 300 120" preserveAspectRatio="none">
              <path d="M0 0 H300 L160 110 Q150 118 140 110 Z" fill="#DCC09A" stroke="#B9946A" strokeWidth="0.8" />
            </svg>
          </motion.span>
          <motion.span
            className="note-env__seal"
            aria-hidden="true"
            animate={{ opacity: open ? 0 : 1, scale: open ? 0.7 : 1, y: open ? 10 : 0 }}
            transition={{ duration: d(0.35) }}
          >
            <Posy className="note-env__posy" />
            <WaxSeal size="100%" className="note-env__wax" />
          </motion.span>
          <span className="note-env__label hand">
            {open && !floating ? 'fold it back' : 'A little note for you'}{' '}
            <Heart size={12} filled={false} strokeWidth={8} />
          </span>
        </button>
      </div>

      {floating &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                id="little-letter"
                className="letter-overlay"
                role="dialog"
                aria-modal="true"
                aria-label="A little note for you"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: d(0.5), delay: d(0.45) } }}
                exit={{ opacity: 0, transition: { duration: d(0.45), delay: d(0.15) } }}
                onClick={() => setOpen(false)}
              >
                <div className="letter-overlay__inner" onClick={(e) => e.stopPropagation()}>
                  {letter}
                  <button ref={closeRef} type="button" className="ink-link letter-overlay__close" onClick={() => setOpen(false)}>
                    fold it back <Heart size={10} filled={false} strokeWidth={8} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      <AnimatePresence initial={false}>
        {open && !floating && (
          <motion.div
            id="little-letter"
            className="letter-holder"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: d(0.9), ease: [0.45, 0.05, 0.25, 1], delay: open ? d(0.6) : 0 }}
          >
            {letter}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
