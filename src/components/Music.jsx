import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MUSIC } from '../config.js';

/**
 * Background music. Browsers only allow sound after a tap, so the song
 * starts on the same tap that opens the envelope, fading in gently.
 */
export function useMusic() {
  const audio = useRef(null);
  const fade = useRef(null);
  const [available, setAvailable] = useState(!!MUSIC.src);
  const [wanted, setWanted] = useState(true); // the visitor hasn't turned it off
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!MUSIC.src) return undefined;
    const a = new Audio(MUSIC.src);
    a.loop = true;
    a.preload = 'auto';
    a.volume = 0;
    if (MUSIC.startAt) a.currentTime = MUSIC.startAt;
    const onErr = () => setAvailable(false);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    a.addEventListener('error', onErr);
    a.addEventListener('play', onPlay);
    a.addEventListener('pause', onPause);
    audio.current = a;
    return () => {
      clearInterval(fade.current);
      a.pause();
      a.removeEventListener('error', onErr);
      a.removeEventListener('play', onPlay);
      a.removeEventListener('pause', onPause);
      audio.current = null;
    };
  }, []);

  const fadeTo = useCallback((target, ms, done) => {
    const a = audio.current;
    if (!a) return;
    clearInterval(fade.current);
    const steps = Math.max(1, Math.round(ms / 50));
    const from = a.volume;
    let i = 0;
    fade.current = setInterval(() => {
      i += 1;
      a.volume = Math.min(1, Math.max(0, from + ((target - from) * i) / steps));
      if (i >= steps) {
        clearInterval(fade.current);
        done?.();
      }
    }, 50);
  }, []);

  const play = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    const p = a.play();
    if (p?.catch) p.catch(() => {}); // blocked or missing file: stay quiet
    fadeTo(MUSIC.volume ?? 0.5, 2600);
  }, [fadeTo]);

  const pause = useCallback(() => {
    fadeTo(0, 500, () => audio.current?.pause());
  }, [fadeTo]);

  // called from the envelope tap (a real user gesture)
  const start = useCallback(() => {
    if (wanted) play();
  }, [wanted, play]);

  const toggle = useCallback(() => {
    if (playing) {
      setWanted(false);
      pause();
    } else {
      setWanted(true);
      play();
    }
  }, [playing, play, pause]);

  // hush when the phone is locked or the tab is hidden, resume on return
  useEffect(() => {
    const onVis = () => {
      const a = audio.current;
      if (!a) return;
      if (document.hidden && !a.paused) {
        a.pause();
        a.dataset.resume = '1';
      } else if (!document.hidden && a.dataset.resume) {
        delete a.dataset.resume;
        if (wanted) a.play().catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [wanted]);

  return { available, playing, wanted, start, toggle };
}

/* a tiny vinyl record that spins while the song plays */
export function MusicToggle({ music, reduced }) {
  if (!music.available) return null;
  const { playing, toggle } = music;
  const label = MUSIC.title ? `${MUSIC.title}${MUSIC.artist ? ` · ${MUSIC.artist}` : ''}` : 'our song';

  return (
    <button
      type="button"
      className={`music-tag ${playing ? 'is-playing' : ''}`}
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? `Pause music: ${label}` : `Play music: ${label}`}
    >
      <motion.span
        className="music-tag__disc"
        animate={playing && !reduced ? { rotate: 360 } : { rotate: 0 }}
        transition={playing && !reduced ? { duration: 7, repeat: Infinity, ease: 'linear' } : { duration: 0.6 }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" width="100%" height="100%">
          <circle cx="20" cy="20" r="19" fill="#3E2F27" />
          <g fill="none" stroke="#6A564A" strokeWidth="0.6" opacity="0.8">
            <circle cx="20" cy="20" r="16" />
            <circle cx="20" cy="20" r="13.5" />
            <circle cx="20" cy="20" r="11" />
          </g>
          <path d="M8 13 A 14 14 0 0 1 16 7" stroke="#FAF5E9" strokeWidth="1.2" fill="none" opacity="0.25" strokeLinecap="round" />
          <circle cx="20" cy="20" r="7" fill="#8C293E" />
          <g transform="translate(16.2 16.6) scale(0.076)">
            <path
              d="M50 86 C 30 70, 8 54, 10 32 C 12 16, 30 8, 42 18 C 46 22, 49 27, 50 31 C 52 24, 57 16, 66 13 C 80 9, 93 20, 90 36 C 87 56, 66 72, 50 86 Z"
              fill="#E9C4C6"
            />
          </g>
          <circle cx="20" cy="20" r="1" fill="#FAF5E9" />
        </svg>
      </motion.span>
      <span className="music-tag__text" aria-hidden="true">
        <span className="music-tag__state hand">{playing ? 'now playing ♪' : 'tap for music ♪'}</span>
        <span className="music-tag__title">{label}</span>
      </span>
    </button>
  );
}
