/**
 * ─────────────────────────────────────────────────────────────
 *  Everything you may want to edit lives in this one file.
 * ─────────────────────────────────────────────────────────────
 */

export const EVENT = {
  society: 'Google Developer Groups',
  chapter: 'On Campus IGDTUW',
  title: 'A Farewell to Remember',
  tagline: 'Celebrating the journey, leadership and memories of our GDG Tenure 2025–26.',
  invited: 'You are warmly invited',
  dateLabel: '17 December 2026',
  shortDate: '17.12.2026',
  timeLabel: '1 PM onwards',
  venue: 'Sundar Nursery',
  venueCity: 'New Delhi',
  signoffLine: 'With gratitude and love,',
  signoffName: 'GDG Community',
  signoffYear: '2026–27',
  phrase: 'Some chapters end, but their stories stay with us.',

  // Used for the calendar + "Add to calendar". 1 PM IST = 07:30 UTC.
  // No end time is set on purpose.
  year: 2026,
  month: 11, // 0-based → December
  day: 17,
  startUTC: '20261217T073000Z',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sundar+Nursery%2C+New+Delhi',
};

/**
 * Society logo. Leave empty to use the small hand-inked bracket mark.
 * To use the real logo, put the file in /public (e.g. /public/gdg-logo.png)
 * and set: logoSrc: '/gdg-logo.png'
 */
export const LOGO = {
  logoSrc: '',
  alt: 'GDG On Campus IGDTUW',
};

/**
 * Polaroid photographs (2–3 look best).
 * Put images in /public/photos and list them here, e.g.
 *   { src: '/photos/seniors.jpg', caption: 'our first hackathon' },
 * If the list is empty the whole memories section is hidden.
 */
export const PHOTOS = [
  // { src: '/photos/senior-1.jpg', caption: 'day one ♡' },
  // { src: '/photos/team.jpg', caption: 'the core team' },
  // { src: '/photos/senior-2.jpg', caption: 'devfest chaos' },
];

export const PHOTOS_CAPTION = 'The people who made it feel like home.';

export const LETTER = {
  greeting: 'To our dearest GDG seniors,',
  paragraphs: [
    "From the very first event to the countless little moments in between, you've given us memories, lessons and a community that feels a little more like home.",
    'Thank you for leading the way, believing in us and making this journey so special.',
    "As you turn the page to your next chapter, we'd love to spend one more afternoon together — celebrating everything you've built and all the memories we've made.",
    "Here's to the laughter, the chaos, the friendships and the stories we'll carry with us.",
  ],
  closing: 'With lots of love,',
  from: 'Your GDG juniors ♡',
};

export const CLOSING = {
  line: 'Not a goodbye, just a little see you later.',
  seeYou: 'See you at Sundar Nursery ♡',
  withLove: 'With love,',
  from: 'GDG 2026–27',
};

/**
 * Background music (optional). It starts softly when the envelope is tapped,
 * and a little spinning record in the corner lets visitors pause it.
 * Put an audio file you have the rights to use in /public/music and set src, e.g.
 *   src: '/music/night-changes.mp3'
 * Leave src empty to turn music off entirely.
 */
export const MUSIC = {
  src: '/music/night-changes.mp3',
  title: 'Night Changes',
  artist: 'One Direction',
  volume: 0.45, // 0–1
  startAt: 0, // seconds into the song to begin from
};
