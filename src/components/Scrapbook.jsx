import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import InviteCard from './InviteCard.jsx';
import Calendar from './Calendar.jsx';
import LetterEnvelope from './LetterEnvelope.jsx';
import Polaroids, { PolaroidStack } from './Polaroids.jsx';
import ClosingNote from './ClosingNote.jsx';
import { PressedFlower, Sprig } from './Decor.jsx';

function useWide() {
  const q = '(min-width: 1080px)';
  const [wide, setWide] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setWide(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return wide;
}

const ease = [0.22, 1, 0.36, 1];

/* a gentle paper reveal as each piece scrolls in */
function Reveal({ children, reduced, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 22, rotate: -0.6 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduced ? 0.3 : 1.1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/* Desktop: a styled flat lay of stationery on the gingham table */
function Collage({ onReplay, reduced }) {
  // each piece is "set down" on the table in turn, settling into its tilt
  const place = (delay, rot) =>
    reduced
      ? { initial: { opacity: 0, rotate: rot }, animate: { opacity: 1, rotate: rot }, transition: { duration: 0.4 } }
      : {
          initial: { opacity: 0, y: -18, scale: 1.04, rotate: rot - 2.5 },
          animate: { opacity: 1, y: 0, scale: 1, rotate: rot },
          transition: { duration: 1.1, ease, delay: 0.2 + delay },
        };

  return (
    <main className="surface surface--collage" id="scrapbook">
      <div className="collage">
        <motion.div className="c-piece c-card" {...place(0, -1.4)}>
          <InviteCard />
        </motion.div>

        <motion.div className="c-piece c-photo" {...place(0.75, -6)}>
          <PolaroidStack fallback={<PressedFlower size={104} className="c-photo__flower" />} />
        </motion.div>

        <motion.div className="c-piece c-calendar" {...place(0.45, 4.5)}>
          <Calendar reduced={reduced} parts="sheet" />
        </motion.div>

        <motion.div className="c-piece c-letter" {...place(0.95, -5)}>
          <p className="c-letter__annot hand" aria-hidden="true">
            psst… open me
          </p>
          <LetterEnvelope reduced={reduced} floating />
        </motion.div>

        <motion.div className="c-piece c-extras" {...place(1.15, 2.5)}>
          <Calendar reduced={reduced} parts="extras" />
        </motion.div>
      </div>

      <Reveal reduced={reduced} className="c-closing">
        <ClosingNote onReplay={onReplay} />
      </Reveal>

      <p className="colophon">made with love by the juniors of GDG On Campus IGDTUW</p>
    </main>
  );
}

export default function Scrapbook({ onReplay, reduced }) {
  const wide = useWide();
  if (wide) return <Collage onReplay={onReplay} reduced={reduced} />;

  // On wide screens the side panels unfold from the centre like a tri-fold;
  // on phones each sheet settles into place as it scrolls into view.
  const panel = (side) => {
    if (reduced) {
      return { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.4 } };
    }
    if (wide) {
      if (side === 'center') {
        return {
          initial: { opacity: 0, scale: 0.94, y: 30 },
          animate: { opacity: 1, scale: 1, y: 0 },
          transition: { duration: 1.1, ease },
        };
      }
      return {
        initial: { rotateY: side === 'left' ? 96 : -96, opacity: 0 },
        animate: { rotateY: 0, opacity: 1 },
        transition: {
          rotateY: { duration: 1.5, ease: [0.5, 0.05, 0.2, 1], delay: 0.7 + (side === 'right' ? 0.18 : 0) },
          opacity: { duration: 0.3, delay: 0.7 + (side === 'right' ? 0.18 : 0) },
        },
      };
    }
    if (side === 'center') {
      return {
        initial: { opacity: 0, scale: 0.94, y: 24 },
        animate: { opacity: 1, scale: 1, y: 0 },
        transition: { duration: 1.1, ease },
      };
    }
    return {
      initial: { opacity: 0, rotateX: -24, y: 40, rotate: 0 },
      whileInView: { opacity: 1, rotateX: 0, y: 0, rotate: side === 'left' ? -0.9 : 0.8 },
      viewport: { once: true, amount: 0.15 },
      transition: { duration: 1.2, ease },
    };
  };

  return (
    <main className="surface" id="scrapbook">
      <Sprig width={120} className="surface__sprig surface__sprig--tl" />
      <Sprig width={110} className="surface__sprig surface__sprig--br" flip />

      <div className="trifold">
        <motion.section
          className="panel panel--left paper-blush"
          aria-label="A little letter"
          style={{ transformOrigin: 'right center' }}
          {...panel('left')}
        >
          <div className="panel__gingham" aria-hidden="true" />
          <Reveal reduced={reduced}>
            <p className="panel__annot hand">psst… open me</p>
          </Reveal>
          <Reveal reduced={reduced} delay={0.1}>
            <LetterEnvelope reduced={reduced} />
          </Reveal>
          <Reveal reduced={reduced} delay={0.1}>
            <Polaroids />
          </Reveal>
          <PressedFlower size={58} className="panel__flower" />
        </motion.section>

        <motion.section className="panel panel--center" aria-label="The invitation" {...panel('center')}>
          <InviteCard />
        </motion.section>

        <motion.section
          className="panel panel--right paper-ivory-2"
          aria-label="Date, time and venue"
          style={{ transformOrigin: 'left center' }}
          {...panel('right')}
        >
          <Reveal reduced={reduced}>
            <p className="panel__annot panel__annot--right hand">save the date ♡</p>
          </Reveal>
          <Reveal reduced={reduced} delay={0.1}>
            <Calendar reduced={reduced} />
          </Reveal>
        </motion.section>
      </div>

      <Reveal reduced={reduced}>
        <ClosingNote onReplay={onReplay} />
      </Reveal>

      <p className="colophon">made with love by the juniors of GDG On Campus IGDTUW</p>
    </main>
  );
}
