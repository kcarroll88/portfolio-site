// Raleigh small-business offer: one place for the copy the /raleigh/ page, the
// home-page Raleigh section and the chat context share. Facts only: no invented
// clients, results or prices (prices are agreed on the intro call).
import { EMAIL } from './site';

export const LOCAL_TOWNS = [
  'Raleigh',
  'Cary',
  'Durham',
  'Apex',
  'Morrisville',
  'Wake Forest',
  'Garner',
  'Holly Springs',
  'Fuquay-Varina',
  'Knightdale',
  'Chapel Hill',
  'Clayton',
];

// Done-for-you setups: small, clearly scoped jobs a local business can say yes to.
export const SETUPS = [
  {
    title: 'Intake & booking assistant',
    lead: 'Every call, form and website message answered and booked, even after hours.',
    points: [
      'Answers common questions from your own services, hours and policies',
      'Collects the job details you always ask for, then books or hands off',
      'New leads land in your calendar or CRM, not a sticky note',
    ],
  },
  {
    title: 'Inbox triage',
    lead: 'Your inbox sorted and drafted before you open it.',
    points: [
      'Sorts leads, customers, vendors and junk as mail arrives',
      'Drafts replies in your voice for you to approve and send',
      'Flags what needs you today, so nothing slips for a week',
    ],
  },
  {
    title: 'Quotes, invoices & follow-ups',
    lead: 'The paperwork after the job, done from what you already have.',
    points: [
      'Quotes and estimates drafted from your price sheet and job notes',
      'Polite reminders for unpaid invoices and unanswered quotes',
      'Review requests sent to happy customers at the right moment',
    ],
  },
  {
    title: 'Small internal tools',
    lead: 'The spreadsheet that runs your business, turned into a tool that works.',
    points: [
      'Job trackers, checklists, schedules and simple dashboards',
      'An assistant that answers staff questions from your own handbook',
      'Built around how your team already works, not a new system to learn',
    ],
  },
];

// Who it fits: local business types with more work than hands.
export const LOCAL_FITS = [
  'Home services: HVAC, plumbing, electrical, roofing, landscaping, cleaning',
  'Dental, chiropractic, therapy and other appointment-based offices',
  'Law, accounting, bookkeeping and insurance offices',
  'Real estate teams and property managers',
  'Salons, studios, gyms and wellness businesses',
  'Restaurants, caterers and shops with a busy inbox',
];

export const LOCAL_STEPS = [
  {
    title: 'Meet',
    body: 'A free 30-minute call, or coffee if you are in the Triangle. You tell me where the week goes; I tell you honestly whether AI can help.',
  },
  {
    title: 'Pick one setup',
    body: 'We choose one job with a clear finish line and agree the scope and price in writing before I start.',
  },
  {
    title: 'I build it',
    body: 'Connected to the email, calendar, CRM and spreadsheets you already use, then run on your real work until it gets it right.',
  },
  {
    title: 'You own it',
    body: 'Your team gets a short walkthrough and a plain-English guide. Ongoing help is there if you want it, never required.',
  },
];

export const LOCAL_FAQ = [
  {
    q: 'Do you work with small businesses in Raleigh in person?',
    a: "Yes. I'm based in Raleigh and work with businesses across the Triangle: Raleigh, Cary, Durham, Apex, Wake Forest, Garner and nearby. The first call can be video or coffee, and setup sessions can happen at your office when that helps.",
  },
  {
    q: 'What is a done-for-you AI setup?',
    a: 'One clearly scoped job, like an intake and booking assistant or inbox triage, that I build, connect to the tools you already use, test on your real work and hand over with a short guide. You do not need to learn AI or buy a new system.',
  },
  {
    q: 'How much does it cost?',
    a: 'It depends on the job, so the price is agreed in writing on or after the free intro call, before any work starts. A single setup is a small, fixed-scope project, not a long contract.',
  },
  {
    q: 'Do I need new software?',
    a: 'Usually not. I build around the email, calendar, CRM, booking and spreadsheet tools you already pay for. If one small extra service is needed, I tell you what it is and what it costs before we start.',
  },
  {
    q: 'Will it talk to my customers without me knowing?',
    a: "Only in the ways you approve. You decide what it can answer on its own and what comes to you first. Anything that touches money, a promise or an upset customer goes to a person.",
  },
  {
    q: 'What happens if something breaks?',
    a: 'You get a written guide for every setup and a direct line to me. If you want ongoing help after handover, we agree that separately; it is never required.',
  },
];

const LOCAL_SUBJECT = 'Raleigh small business: AI setup';
const LOCAL_BODY = [
  'Hi Keenan,',
  '',
  'Business name and town:',
  'What we do:',
  'Team size:',
  'The work that eats the most time each week:',
  '',
  'Video call or coffee? A few times that work:',
].join('\n');

// Raleigh-page action. Same mailbox, its own subject line, so local leads are easy to spot.
export const LOCAL_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent(LOCAL_SUBJECT)}&body=${encodeURIComponent(LOCAL_BODY)}`;
export const LOCAL_LABEL = 'Book a free intro call';
