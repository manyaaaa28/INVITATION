import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import Envelope from './components/Envelope.jsx';
import Scrapbook from './components/Scrapbook.jsx';

export default function App() {
  const reduced = useReducedMotion();
  const [opened, setOpened] = useState(false);
  const [round, setRound] = useState(0);

  // keep the page still while the envelope is on the table
  useEffect(() => {
    document.documentElement.classList.toggle('is-sealed', !opened);
  }, [opened]);

  const handleOpened = useCallback(() => {
    window.scrollTo(0, 0);
    setOpened(true);
  }, []);

  const replay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    setTimeout(
      () => {
        setOpened(false);
        setRound((r) => r + 1);
      },
      reduced ? 0 : 450
    );
  }, [reduced]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {!opened && <Envelope key={`env-${round}`} onOpened={handleOpened} reduced={!!reduced} />}
      </AnimatePresence>
      {opened && <Scrapbook key={`book-${round}`} onReplay={replay} reduced={!!reduced} />}
    </MotionConfig>
  );
}
