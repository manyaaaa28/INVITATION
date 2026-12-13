import { EVENT } from './config.js';

const summary = `${EVENT.title} — GDG On Campus IGDTUW`;
const location = `${EVENT.venue}, ${EVENT.venueCity}`;
const details = `${EVENT.tagline}\n${EVENT.invited} — ${EVENT.timeLabel}.\nWith love, GDG ${EVENT.signoffYear}`;

// Only a start time is given (1 PM IST); no end time is invented.
export function googleCalendarUrl() {
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: summary,
    dates: `${EVENT.startUTC}/${EVENT.startUTC}`,
    ctz: 'Asia/Kolkata',
    details,
    location,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}

const esc = (s) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

export function downloadIcs() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//GDG On Campus IGDTUW//Farewell 2026//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:farewell-2026@gdg-oncampus-igdtuw',
    'DTSTAMP:20261201T000000Z',
    `DTSTART:${EVENT.startUTC}`,
    `SUMMARY:${esc(summary)}`,
    `LOCATION:${esc(location)}`,
    `DESCRIPTION:${esc(details)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'gdg-farewell-17-dec-2026.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
