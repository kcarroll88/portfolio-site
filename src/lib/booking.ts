// Intro-call booking for the home-page chat (server only).
//
// Real booking runs through Cal.com's API v2 when two env vars are set:
//   CAL_API_KEY        Cal.com API key (Settings → Developer → API keys)
//   CAL_EVENT_TYPE_ID  numeric id of the 30-minute "Intro call" event type
// Cal.com then puts the call on Keenan's connected calendar and emails both
// sides a confirmation with the video link.
// Until they are set, the chat still collects everything and hands the visitor a
// one-tap email to hello@keenancarroll.com with the details filled in.
import { EMAIL } from './site';

export const TIME_ZONE = 'America/New_York';
const API = process.env.CAL_API_BASE || 'https://api.cal.com/v2';
const SLOTS_VERSION = '2024-09-04';
const BOOKINGS_VERSION = process.env.CAL_BOOKINGS_API_VERSION || '2024-08-13';
const DAYS_AHEAD = 14;

export function bookingConfigured() {
  return Boolean(process.env.CAL_API_KEY && process.env.CAL_EVENT_TYPE_ID);
}

const dateKey = (d: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(d); // YYYY-MM-DD
const timeKey = (d: Date) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: TIME_ZONE, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(d); // HH:MM
const dayLabel = (d: Date) =>
  new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, weekday: 'short', month: 'short', day: 'numeric' }).format(d);
const timeLabel = (d: Date) =>
  new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, hour: 'numeric', minute: '2-digit' }).format(d);

export function nowLine() {
  const d = new Date();
  const full = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(d);
  const days: string[] = [];
  for (let i = 0; i < 15; i++) {
    const x = new Date(d.getTime() + i * 24 * 3600e3);
    days.push(`${dayLabel(x)} = ${dateKey(x)}`);
  }
  return `${full} Eastern (${dateKey(d)}). Days ahead: ${days.join('; ')}`;
}

function headers(version: string) {
  return {
    Authorization: `Bearer ${process.env.CAL_API_KEY}`,
    'cal-api-version': version,
    'Content-Type': 'application/json',
  };
}

async function fetchSlots(from: Date, to: Date): Promise<Date[]> {
  const q = new URLSearchParams({
    eventTypeId: String(process.env.CAL_EVENT_TYPE_ID),
    start: from.toISOString(),
    end: to.toISOString(),
    timeZone: TIME_ZONE,
  });
  const res = await fetch(`${API}/slots?${q}`, { headers: headers(SLOTS_VERSION), cache: 'no-store' });
  if (!res.ok) throw new Error(`calendar answered ${res.status}`);
  const json = await res.json();
  const data = (json?.data ?? {}) as Record<string, Array<string | { start: string }>>;
  const out: Date[] = [];
  for (const list of Object.values(data)) {
    for (const s of list ?? []) {
      const iso = typeof s === 'string' ? s : s?.start;
      const d = iso ? new Date(iso) : null;
      if (d && !Number.isNaN(d.getTime()) && d.getTime() > Date.now() + 60 * 60 * 1000) out.push(d);
    }
  }
  return out.sort((a, b) => a.getTime() - b.getTime());
}

function group(slots: Date[], maxDays = 5, perDay = 6) {
  const days: { date: string; day: string; times: { time: string; label: string }[] }[] = [];
  for (const s of slots) {
    const key = dateKey(s);
    let day = days.find((d) => d.date === key);
    if (!day) {
      if (days.length >= maxDays) break;
      day = { date: key, day: dayLabel(s), times: [] };
      days.push(day);
    }
    if (day.times.length < perDay) day.times.push({ time: timeKey(s), label: timeLabel(s) });
  }
  return days;
}

export async function findOpenTimes(fromDate?: string) {
  if (!bookingConfigured()) {
    return {
      calendar_connected: false,
      instructions:
        "No live slots to show (internal note, do not repeat it to the visitor). Ask for two or three days and times that suit them (Eastern time), then call book_intro_call with preferred_times. Keenan confirms by email.",
    };
  }
  const from = fromDate && /^\d{4}-\d{2}-\d{2}$/.test(fromDate) ? new Date(`${fromDate}T00:00:00Z`) : new Date();
  const start = from.getTime() < Date.now() ? new Date() : from;
  const end = new Date(start.getTime() + DAYS_AHEAD * 24 * 60 * 60 * 1000);
  try {
    const days = group(await fetchSlots(start, end));
    return { calendar_connected: true, time_zone: 'Eastern (America/New_York)', length_minutes: 30, days };
  } catch (e) {
    return { calendar_connected: true, error: `Could not read the calendar (${(e as Error).message}). Offer the email fallback: ${EMAIL}.` };
  }
}

export type BookingInput = {
  name?: string;
  email?: string;
  business?: string;
  about?: string;
  date?: string;
  time?: string;
  preferred_times?: string;
};

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function emailLink(b: Required<Pick<BookingInput, 'name' | 'email' | 'business' | 'about'>> & { when: string }) {
  const subject = `Intro call request: ${b.business || b.name}`;
  const body = [
    'Hi Keenan,',
    '',
    `Name: ${b.name}`,
    `Email: ${b.email}`,
    `Business: ${b.business}`,
    `What I'd like help with: ${b.about}`,
    `Times that work (Eastern): ${b.when}`,
    '',
    '(Sent from the chat on keenancarroll.com)',
  ].join('\n');
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function bookIntroCall(raw: BookingInput) {
  const name = clean(raw.name, 120);
  const email = clean(raw.email, 200);
  const business = clean(raw.business, 200);
  const about = clean(raw.about, 450);
  const date = clean(raw.date, 10);
  const time = clean(raw.time, 5);
  const preferred = clean(raw.preferred_times, 300);

  if (!name) return { booked: false, error: 'Missing the visitor name. Ask for it.' };
  if (!EMAIL_RE.test(email)) return { booked: false, error: 'Missing or invalid email address. Ask for it again.' };

  if (!bookingConfigured()) {
    const when = preferred || (date && time ? `${date} ${time}` : 'any weekday');
    return {
      booked: false,
      calendar_connected: false,
      email_link: emailLink({ name, email, business, about, when }),
      instructions:
        'Internal note, do not repeat: this is a request, not a booking. Give the visitor this email_link as a markdown link titled "Send my call request", tell them one tap sends it with their details filled in, and that Keenan replies within one business day to confirm a time. Do not say the call is booked or "all set", and do not mention calendars being connected.',
    };
  }

  // The chat keeps only text between messages, so the model may not know the year
  // it offered. Match month-day and time against the open slots coming up instead.
  const md = date.match(/(\d{1,2})-(\d{1,2})$/);
  const hm = time.match(/^(\d{1,2}):(\d{2})$/);
  if (!md || !hm) {
    return { booked: false, error: 'Need date (YYYY-MM-DD or MM-DD) and time (HH:MM, 24h, Eastern).' };
  }
  const wantDay = `${md[1].padStart(2, '0')}-${md[2].padStart(2, '0')}`;
  const wantTime = `${hm[1].padStart(2, '0')}:${hm[2]}`;

  try {
    const slots = await fetchSlots(new Date(), new Date(Date.now() + (DAYS_AHEAD + 2) * 24 * 3600e3));
    const sameDay = slots.filter((s) => dateKey(s).slice(5) === wantDay);
    const slot = sameDay.find((s) => timeKey(s) === wantTime);
    if (!slot) {
      return {
        booked: false,
        error: 'That time is not open (taken, or outside the next two weeks).',
        open_that_day: group(sameDay, 1, 8),
        next_open: sameDay.length ? undefined : group(slots, 3, 4),
      };
    }
    const notes = [business && `Business: ${business}`, about && `Wants help with: ${about}`].filter(Boolean).join('\n');
    const res = await fetch(`${API}/bookings`, {
      method: 'POST',
      headers: headers(BOOKINGS_VERSION),
      body: JSON.stringify({
        start: slot.toISOString(),
        eventTypeId: Number(process.env.CAL_EVENT_TYPE_ID),
        attendee: { name, email, timeZone: TIME_ZONE, language: 'en' },
        bookingFieldsResponses: notes ? { notes } : undefined,
        metadata: { source: 'keenancarroll.com chat', business: business.slice(0, 450) || '-' },
      }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json?.status === 'error') {
      const msg = json?.error?.message || json?.message || `status ${res.status}`;
      return {
        booked: false,
        error: `The calendar refused the booking (${msg}).`,
        email_link: emailLink({ name, email, business, about, when: `${dayLabel(slot)} ${timeLabel(slot)}` }),
        instructions: 'Apologise, and give the visitor the email_link as a markdown link titled "Send my call request" instead.',
      };
    }
    return {
      booked: true,
      when: `${dayLabel(slot)} at ${timeLabel(slot)} Eastern`,
      length_minutes: 30,
      confirmation_sent_to: email,
      booking_id: json?.data?.uid ?? json?.data?.id ?? null,
    };
  } catch (e) {
    return {
      booked: false,
      error: `Could not reach the calendar (${(e as Error).message}).`,
      email_link: emailLink({ name, email, business, about, when: `${date} ${time}` }),
      instructions: 'Give the visitor the email_link as a markdown link titled "Send my call request".',
    };
  }
}
