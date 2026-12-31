// One place for the facts every page shares.
export const SITE_URL = 'https://keenancarroll.com';
export const SITE_NAME = 'Keenan Carroll';
export const SITE_TITLE = 'Keenan Carroll — AI Engineer & AI Contractor in Raleigh, NC';
export const SITE_DESCRIPTION =
  'Keenan Carroll is an AI engineer, contractor and consultant in Raleigh, NC, available remotely. One engineer working with a team of AI agents: Raleigh and Triangle small businesses hire him for done-for-you AI setups (intake and booking assistants, inbox triage, follow-ups, small internal tools), and companies hire him on contract to build AI agents, RAG assistants and automations.';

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
export const BOOK_HREF = process.env.NEXT_PUBLIC_BOOK_URL || `mailto:${EMAIL}?subject=${encodeURIComponent(BOOK_SUBJECT)}&body=${encodeURIComponent(BOOK_BODY)}`;
export const BOOK_LABEL = 'Book a free intro call';

const HIRE_SUBJECT = 'Contract work: AI engineer';
const HIRE_BODY = [
  'Hi Keenan,',
  '',
  'Company:',
  'The role or project (paste the job post or brief):',
  'Part-time, full-time or fixed scope:',
  'Start date and length:',
  '',
  'A few times that work for a 30-minute call:',
].join('\n');

// Companies hiring an AI contractor. Same mailbox, its own subject line, so
// contract leads are easy to spot.
export const HIRE_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent(HIRE_SUBJECT)}&body=${encodeURIComponent(HIRE_BODY)}`;
export const HIRE_LABEL = 'Hire me on contract';

export const NAV_LINKS = [
  { href: '/raleigh/', label: 'Raleigh' },
  { href: '/#hire', label: 'Hire me' },
  { href: '/#services', label: 'Services' },
  { href: '/#process', label: 'How it works' },
  { href: '/#work', label: 'Work' },
  { href: '/articles/', label: 'Articles' },
  { href: '/#about', label: 'About' },
];
