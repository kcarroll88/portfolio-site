// One place for the facts every page shares.
export const SITE_URL = 'https://keenancarroll.com';
export const SITE_NAME = 'Keenan Carroll';
export const SITE_TITLE = 'Keenan Carroll — AI Consulting & AI Engineering for Small Businesses';
export const SITE_DESCRIPTION =
  'Keenan Carroll is an AI engineer and consultant in Raleigh, NC. He helps small businesses find where AI pays off, then builds the automations, agents and assistants that do the work.';

export const EMAIL = 'hello@keenancarroll.com';
export const LINKEDIN = 'https://www.linkedin.com/in/keenanacarroll/';
export const GITHUB = 'https://github.com/kcarroll88';

const BOOK_SUBJECT = 'Intro call: AI for my business';
const BOOK_BODY = [
  'Hi Keenan,',
  '',
  'Business name:',
  'What we do:',
  'Team size:',
  'The work that eats the most time each week:',
  '',
  'A few times that work for a 30-minute call:',
].join('\n');

// The main "start a conversation" action. Mail for now; swap in a booking link
// (Calendly, Cal.com) here and every button on the site follows.
export const BOOK_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent(BOOK_SUBJECT)}&body=${encodeURIComponent(BOOK_BODY)}`;
export const BOOK_LABEL = 'Book a free intro call';

export const NAV_LINKS = [
  { href: '/#services', label: 'Services' },
  { href: '/#process', label: 'How it works' },
  { href: '/#work', label: 'Work' },
  { href: '/articles/', label: 'Articles' },
  { href: '/#about', label: 'About' },
];
