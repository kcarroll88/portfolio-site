// Articles live here as Markdown. Add one by appending an object; the index,
// the article page, the home-page preview and the sitemap all read this list.
export interface Article {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  readMinutes: number;
  tag: 'For business owners' | 'How I work' | 'AI engineering';
  body: string;
}

export const ARTICLES: Article[] = [
  {
    slug: 'ai-setups-for-raleigh-small-businesses',
    title: 'Four AI setups worth doing first for a Raleigh small business',
    description:
      'Most Triangle small businesses lose the same hours every week: missed calls and forms, a buried inbox, quotes nobody chases, and a spreadsheet holding the whole operation together. Here is what AI can take off each one, and what it should never do on its own.',
    date: '2026-12-31',
    readMinutes: 5,
    tag: 'For business owners',
    body: `
I'm an AI engineer in Raleigh, and I've started doing contract work for local small businesses. The question I hear first is some version of "what would AI actually do for us?"

For most businesses in the Triangle, the honest answer is not a strategy. It's one of four small jobs that eat hours every week. Here they are, in the order I'd usually look at them.

## 1. Answering calls, forms and website messages

If you run an HVAC company in Cary, a dental office in North Raleigh or a cleaning business in Wake Forest, the work that slips is usually the first contact. A form comes in at 9 pm. A caller leaves a voicemail while you're on a job. By the time you get back to them, they've booked someone else.

An **intake and booking assistant** answers the common questions from your own services, hours and policies, collects the details you always need (address, job type, photos, insurance, preferred times), and either books the slot or hands a tidy summary to a person. New leads land in your calendar or CRM instead of on a sticky note.

What it should not do: promise a price you haven't set, or handle an upset customer. Those go to you.

## 2. Sorting the inbox

Most owners I talk to have one inbox doing five jobs: leads, customers, vendors, invoices and junk. **Inbox triage** sorts each message as it arrives, drafts replies in your voice for you to approve, and flags the handful of things that need you today.

You still press send. The difference is that you start the day with a short list instead of 200 unread messages.

## 3. Quotes, invoices and follow-ups

The paperwork after the work is where money quietly leaks: estimates that take a day to write, invoices nobody chases, happy customers nobody asks for a review.

AI is good at drafting a quote from your price sheet and job notes, sending polite reminders for unpaid invoices and unanswered quotes, and asking for a review at the right moment. You set the rules once; it follows them every time.

## 4. The spreadsheet that runs the business

Almost every small business has one: the sheet with the jobs, the schedule or the inventory that only one person really understands. A **small internal tool** turns it into something the whole team can use: a job tracker, a checklist, a simple dashboard, or an assistant that answers staff questions from your own handbook.

It's built around how your team already works, so there is no new system to learn.

## Where to start

Pick the one that costs you the most hours or the most missed customers. Do that one well, run it on real work until it gets it right, and only then think about the next. I wrote up [what a done-for-you setup looks like](/articles/what-a-done-for-you-ai-setup-looks-like/) from first call to handover.

If you're in Raleigh, Cary, Durham, Apex or nearby and one of these sounds like your week, [see the Raleigh setups](/raleigh/) or book a free 30-minute call. Video or coffee, your pick.
`,
  },
  {
    slug: 'what-a-done-for-you-ai-setup-looks-like',
    title: 'What a done-for-you AI setup looks like, from first call to handover',
    description:
      'A plain walk-through of how I set up AI for a small business: one job, a fixed scope and price agreed up front, built on the tools you already use, tested on real work, and handed over with a guide.',
    date: '2026-12-31',
    readMinutes: 4,
    tag: 'How I work',
    body: `
"Done-for-you" means you don't learn AI, shop for tools or manage a project. You tell me which job eats your week, and I set up AI to handle it. Here is exactly how that goes.

## 1. A 30-minute call (or coffee)

We talk about how your week actually runs: where the calls and forms come in, what lives in the inbox, which spreadsheet holds everything together. If you're in the Triangle, we can do this over coffee.

I'll tell you honestly whether AI is a good fit. Sometimes the right answer is a simpler fix, or nothing at all, and you'll hear that too. You leave with at least one idea you can use either way.

## 2. One job, written down

If there's a fit, we pick **one** job with a clear finish line, for example "every website form gets a reply within five minutes and the booked ones land in the calendar." I write the scope, what it will and won't do, and a fixed price. Nothing starts until you agree to it in writing.

## 3. I build it on your tools

I connect it to the email, calendar, CRM, booking and spreadsheet tools you already pay for. If one small extra service is needed, you'll know what it is and what it costs before we start.

Then it runs on your real work, next to you, until it gets it right. You decide what it can handle on its own and what comes to you first. Anything that touches money, a promise or an upset customer goes to a person.

## 4. You own it

Your team gets a short walkthrough and a plain-English guide: what it does, how to change it, and what to do if something looks wrong. You can reach me directly. If you want ongoing help after that, we agree it separately; it's never required.

## Why one job first

Small, finished projects build trust faster than big plans. Once the first setup is quietly doing its job, the next one is easier to pick, because you've seen what it's like.

Curious which job would come first for you? Read [four setups worth doing first](/articles/ai-setups-for-raleigh-small-businesses/), or [see the Raleigh setups](/raleigh/) and book a free call.
`,
  },
  {
    slug: 'hiring-an-ai-contractor',
    title: 'Hiring an AI contractor: how one engineer covers a small team’s work',
    description:
      'Companies are starting to hire AI contractors who bring their own AI and cover work that used to take several people. Here is how that actually works, what to hand one, and how to tell a real one from a prompt-writer.',
    date: '2026-12-16',
    readMinutes: 6,
    tag: 'How I work',
    body: `
A new kind of hire is showing up: the AI contractor. One person who brings their own AI setup and covers work that used to need several people: building, researching, writing, testing, documenting.

I work this way every day, so here is what it actually looks like from the inside, and what a company should expect when it hires one.

## It's not about typing faster

The output doesn't come from one person working longer. It comes from a person directing a team of AI agents and staying accountable for the result.

In my own setup, each agent owns one area. One knows a codebase, how to build it and what broke last time. One drafts copy. One researches. One plans and reports back. While one is building, another is drafting and another is checking. My job is the part AI is bad at: deciding what matters, reviewing every result, and saying yes or no before anything ships.

That's why it scales. Five things can be in progress at once, and they all come back to one person who knows the whole picture.

## The habits that make it work

Agents without discipline make a mess quickly. The habits that keep it useful:

1. **One task, one owner.** Every piece of work has exactly one agent responsible for it, with a clear finish line.
2. **Nothing irreversible without a person.** Agents draft; they don't send, publish or spend without a yes.
3. **Proof before "done".** Work isn't finished until it has been built, tested and checked the way someone will really use it.
4. **Write it down.** Decisions and lessons get recorded where the next run will find them, so the work gets better every week instead of starting from zero.

None of this is exotic. It's how a good team lead runs people. The difference is that the team never sleeps and costs a fraction of a headcount.

## What to hand an AI contractor

Good fits are work with a clear output that can be checked:

- **LLM features in your product:** a search, a summarizer, an assistant inside the app.
- **Internal agents:** research, triage, drafting and routing work, with a person approving.
- **Assistants that answer from your documents** (RAG), with sources. I wrote a [plain-English explainer on how that works](/articles/ai-that-answers-from-your-documents/).
- **Automation across your tools:** the copy-paste work between email, CRM and spreadsheets.
- **Prototypes and proofs of concept** you need in days, not a quarter.
- **Testing and documentation**, which AI-assisted work makes much cheaper to do properly.

Poor fits are work with no owner on your side, or a goal nobody can describe. AI makes a contractor faster; it doesn't make an unclear brief clear.

## How to tell a real one from a prompt-writer

A few questions sort it out quickly:

- **"Show me something you shipped."** A working system, not a demo video. Ask what broke and how they fixed it.
- **"How do you check the AI's work?"** You want a concrete answer about tests, review and who approves what.
- **"What happens to the work when you leave?"** It should be documented and runnable by your team.
- **"Where does our data go?"** They should know which providers and settings they use, and why.

## Three ways to bring one in

- **Embedded:** part-time or full-time on contract, working in your repo, tickets and chat like any engineer.
- **Fixed scope:** one clearly defined system, built, tested and handed over.
- **Fractional lead:** a few hours a week deciding where AI goes first and reviewing what gets built.

## Working with me

This is how I work. I'm an AI engineer in Raleigh, NC, working remotely. I've built a multi-tenant RAG API with isolated data per tenant that held 0% errors in a load test at 166 requests per second, I run my own company on a team of AI agents ([here's how that's set up](/articles/how-i-run-my-company-with-ai-agents/)), and I'm building [WispOS Desktop](/articles/why-im-building-wispos-desktop/), a desktop where AI does its work in front of you.

If you're hiring for an AI role or project, [send me the job post or brief](/#hire) and I'll reply with how I'd approach it.
`,
  },
  {
    slug: 'where-ai-pays-off-in-a-small-business',
    title: 'Where AI actually pays off in a small business',
    description:
      'Skip the hype. These are the five places AI saves a small team real hours every week, and how to tell which one to start with.',
    date: '2026-12-16',
    readMinutes: 6,
    tag: 'For business owners',
    body: `
Most small business owners I talk to have the same two feelings about AI: a sense that they're falling behind, and no idea where to actually start. The good news is that you don't need an "AI strategy." You need to find the one or two jobs in your week that are repetitive, text-heavy and annoying, and hand those over first.

Here are the five places I see AI pay off fastest in small teams.

## 1. The inbox and the first reply

Every business answers the same questions over and over: hours, pricing, availability, "did you get my order," "can you send the form again." An AI assistant that knows your business can draft the reply for a person to check and send, or answer the simple ones outright.

**What it saves:** usually the first hour of everyone's morning.
**What it needs:** your FAQ, your pricing, your tone, and a rule for when to hand off to a person.

## 2. Intake: turning messy input into clean records

Leads arrive by email, web form, text and phone. Paperwork arrives as PDFs and photos. Someone types it all into the CRM, the spreadsheet or the job system. AI is very good at reading unstructured input and filling in structured fields: name, address, job type, budget, dates.

**What it saves:** retyping, and the mistakes that come with it.
**What it needs:** a clear list of the fields you care about and where they go.

## 3. Quotes, proposals and follow-ups

If your quotes follow a pattern (and most do), AI can draft them from a short call note. It can also remember to follow up, which is where most small businesses quietly lose money. A lead that hears back in an hour is worth far more than one that hears back in three days.

## 4. Reports nobody has time to write

Weekly numbers, job summaries, a recap for a client, a note to the team. AI can pull from the systems you already use and write the summary, so the report you never get around to just shows up.

## 5. Your own knowledge, on tap

Every business has a person who "just knows" how things are done. When that knowledge lives in their head, everyone waits on them. Put your procedures, past jobs and documents behind an assistant your team can ask, and new hires get up to speed in days instead of months. (This is a technique called retrieval, and I wrote a plain-English explainer on it: [How AI can answer from your own documents](/articles/ai-that-answers-from-your-documents/).)

## How to pick where to start

Write down every recurring task your team does in a week, and next to each one put:

1. **How many hours it takes**, across everyone.
2. **How much judgment it needs.** Is it mostly reading and writing, or does it need a gut call?
3. **What a mistake costs.** A typo in an internal note costs nothing. A wrong number on an invoice costs a customer.

Start with the task that takes the most hours, needs the least judgment, and has the cheapest mistakes. That's your first project. Get one win, measure it, then pick the next.

## What I'd avoid

- **Buying a tool before you know the job.** The tool should follow the task, not the other way around.
- **Automating a broken process.** If the process is a mess by hand, AI will make the mess faster.
- **Going all in at once.** One workflow, working well, beats ten half-finished ones.

If you want help finding your first win, that's exactly what my [AI Opportunity Audit](/#services) is for. We look at how your week actually runs and come out with a short, ranked list of what to automate and what it's worth.
`,
  },
  {
    slug: 'how-i-run-my-company-with-ai-agents',
    title: 'How I run my own company with a team of AI agents',
    description:
      "I don't just recommend AI to clients. My own business runs on a set of AI agents that build, write, plan and report back. Here's how it's set up and what I've learned.",
    date: '2026-12-16',
    readMinutes: 7,
    tag: 'How I work',
    body: `
The fastest way to learn what AI can really do for a business is to run one on it. So I do.

My company runs on a small team of AI agents. One agent is the front door: I tell it what I want in plain language, the same way I'd message a colleague. It works out which part of the business the request belongs to and hands it to the agent that owns that area.

## The shape of it

There are departments, the same as a real company:

- **Dev** owns the software projects. Every project has its own agent that knows that codebase, how to build it and what broke last time.
- **Marketing** owns positioning, launch plans and copy. It drafts; nothing goes out without me.
- **Finance** and **Real Estate** look after the money side and the properties.

Each agent keeps notes on what it learned, so the next run starts ahead instead of from zero. That single habit, writing down what you learned where the next person will find it, matters more than which model you use.

## The rules that make it work

Agents are powerful, and powerful things need guardrails. The ones I rely on:

1. **One request, one owner.** Every task has exactly one agent responsible for it. No committees.
2. **Ask before anything irreversible.** Agents draft emails; they don't send them. They build and test; they don't publish without a yes.
3. **Prove it, don't claim it.** An agent doesn't get to say "done" until it has checked the result the way I would actually use it.
4. **Decisions get written down.** When I decide something, it goes in a settled-decisions list that every agent reads, so I never have to say it twice.

## What it gets done

On a normal day the agents ship fixes to the apps I'm building, draft marketing, keep project notes current, and hand me a short list of things that need my call. I spend my time on decisions and direction instead of typing.

## What this means for your business

You don't need a dozen agents. Most small businesses need one or two, pointed at the right job. But the same principles carry over:

- Give each AI job a clear owner and a clear finish line.
- Keep a person in the loop for anything that touches money or customers.
- Make the AI write down what it learns, so it gets better every week.

This is the same playbook I bring to clients. I've already made the mistakes on my own business, so you don't have to make them on yours. If you'd like to see what a setup like this would look like for your team, [let's talk](/#contact).
`,
  },
  {
    slug: 'what-an-ai-audit-looks-like',
    title: 'What an AI audit looks like (and what you get at the end)',
    description:
      'An AI audit should end with a short, ranked list of things worth doing and what each one is worth. Here is exactly how I run one.',
    date: '2026-12-16',
    readMinutes: 5,
    tag: 'For business owners',
    body: `
"AI audit" can mean anything from a sales pitch to a 60-page slide deck nobody reads. Here's what it means when I do it, and what you walk away with.

## Step 1: A conversation about your week

We start with a call about how the business actually runs. Not the org chart, the week. Who does what, what tools you use, where things pile up, and what you'd hand off tomorrow if you could.

## Step 2: Following the work

Then I look at the real thing: the inbox, the forms, the spreadsheets, the job system, the handoffs between people. Most of the opportunity hides in the gaps between tools, where someone copies something from one place and pastes it into another.

## Step 3: Scoring every opportunity

Every candidate task gets scored on the same few questions:

- **Hours per week** it takes today.
- **Judgment required.** Can the rules be written down?
- **Cost of a mistake.** And can a person check the output cheaply?
- **Data readiness.** Does the information it needs already exist somewhere the AI can reach?

## Step 4: The plan

You get a short written plan, not a deck:

1. **Your top three opportunities**, ranked, with the hours each one should save.
2. **How each would work**: which tools, what the AI does, where a person checks it.
3. **What to leave alone.** Some things aren't worth automating yet, and you should know which.
4. **A rough build estimate** for each, so you can decide what's worth doing.

The plan is yours whether or not you hire me to build it.

## Step 5 (optional): Build the first one

If you want, we pick the top item and I build it, test it on your real work, train your team on it, and hand it over with documentation. Then we measure whether it actually saved the time it was supposed to.

## Who it's for

The audit works best for teams of roughly 2 to 50 people who are busy, profitable enough to have more work than hands, and tired of the same manual tasks. You don't need to know anything about AI. That's my job.

[Book a free intro call](/#contact) and we'll see if an audit makes sense for you.
`,
  },
  {
    slug: 'ai-that-answers-from-your-documents',
    title: 'How AI can answer from your own documents (RAG, in plain English)',
    description:
      "ChatGPT doesn't know your prices, policies or past jobs. Retrieval fixes that. Here's how it works, and what I've learned building it.",
    date: '2026-12-16',
    readMinutes: 6,
    tag: 'AI engineering',
    body: `
Ask a general AI chatbot about your return policy and it will make one up, confidently. It has never seen your policy. The fix is a technique called **retrieval-augmented generation**, or RAG, and it's behind most useful business AI today.

## The idea in one paragraph

Before the AI answers, a search step finds the most relevant pieces of *your* documents (handbooks, price sheets, past proposals, product specs) and hands them to the AI along with the question. The AI answers from that material, and can point to where it found the answer. It's the difference between asking a stranger and asking a new hire who has your binder open in front of them.

## How it works under the hood

1. **Split** your documents into small passages.
2. **Embed** each passage: turn it into a list of numbers that captures its meaning, so "refund" and "money back" land near each other.
3. **Store** those in a vector database.
4. **At question time**, embed the question, pull the closest passages, and give them to the model with instructions to answer only from them.

## What I've learned building these

I've built several RAG systems, including a sales assistant that answers competitive questions from internal battlecards and live web data, and a multi-tenant RAG platform where each customer's documents stay fully separate. A few lessons:

- **Garbage in, garbage out.** Most bad answers come from messy, outdated or contradictory documents, not from the AI. Cleaning the source is half the project.
- **The AI should be allowed to say "I don't know."** A system that admits a gap is far more useful than one that guesses.
- **Show your sources.** When every answer links back to the document it came from, people trust it and can check it in seconds.
- **Test it like a product.** I score answers automatically on relevance, groundedness and completeness, so I know when a change makes things better or worse.
- **Keep customers' data apart.** If more than one team or client uses the same system, their documents must never mix. That's an architecture decision, not a setting.

## Where small businesses use it

- A staff assistant that answers "how do we do X" from your procedures.
- A customer-facing assistant that knows your products and policies.
- A sales helper that pulls the right case study or spec sheet into a proposal.

## When it's not the right tool

If the answer lives in a database (order status, stock levels, appointments), you don't want document search; you want the AI to look it up directly through an integration. Knowing which is which is a big part of designing these systems well.

Curious whether your documents could power an assistant like this? [Get in touch](/#contact) and I'll take a look.
`,
  },
  {
    slug: 'automation-vs-ai-agents',
    title: 'Automation or AI agent? How to choose for your business',
    description:
      "Not every problem needs an AI agent. Sometimes a simple automation is cheaper, faster and more reliable. Here's how I decide.",
    date: '2026-12-16',
    readMinutes: 5,
    tag: 'AI engineering',
    body: `
"Agent" is the buzzword of the moment, and plenty of businesses are being sold one when a simple automation would do the job better. Here's the plain distinction, and how I choose.

## Automation: same input, same steps, every time

A classic automation follows fixed rules. *When a form is submitted, add a row to the sheet, send the welcome email, create the task.* Tools like Make, Zapier or a few webhooks handle this beautifully.

**Choose it when** the steps never change, the input is already structured, and you want it to be boringly reliable.

## AI step: one judgment call inside a fixed flow

Often the right answer is an automation with a single AI step in the middle. *When an email arrives, have AI read it and decide whether it's a quote request, a complaint or spam, then route it.* The flow stays predictable; the AI handles the one part that needs reading comprehension.

**Choose it when** there's a step a person does only because the input is messy: reading, sorting, summarizing, extracting.

## Agent: the AI decides the steps

An agent gets a goal and a set of tools, and works out the steps itself. *Research this lead, check our CRM for history, draft a tailored proposal, and flag anything unusual.* It can loop, try again, and pick different tools for different questions.

**Choose it when** the path genuinely varies from case to case and the work is valuable enough to justify more testing and oversight.

## My rule of thumb

Start with the simplest thing that works. Most wins I see are automation plus one AI step. Agents are powerful, and I build them, but they need clear limits:

- A short list of tools they're allowed to use.
- A person approving anything that spends money or talks to a customer.
- A log of what they did and why, so you can check their work.

## A quick test

Ask: *"Could I write the steps on an index card?"*

- **Yes, and they never change:** automation.
- **Yes, except one step needs reading or judgment:** automation plus AI.
- **No, it depends every time:** an agent might be worth it.

If you're not sure which one your problem is, that's a 30-minute conversation. [Book one here](/#contact).
`,
  },
  {
    slug: 'why-im-building-wispos-desktop',
    title: "Why I'm building WispOS Desktop",
    description:
      'WispOS Desktop is a glass desktop where Wisper, using the AI you bring, does the work in front of you. Here is why I am building it, and what it teaches me about AI for everyone else.',
    date: '2026-12-16',
    readMinutes: 4,
    tag: 'How I work',
    body: `
Most AI today lives in a chat box. You ask, it answers, and then you do the actual work: copy the text, open the app, paste it in, fix the formatting. I think that's backwards.

## The idea

[WispOS Desktop](https://wisp-os.com/) is a desktop for your Mac or Windows PC with an AI, Wisper, built into it. You ask for something, and you watch her do it in front of you: the email gets written in Mail, the page unfolds on screen, the app or game gets built while you watch. She uses the AI you already have, and the work happens where you can see it and step in.

Desktop grew out of the [original WispOS](https://wisp-os.com/early-access/#original), which put an agent on top of your existing computer. Desktop goes further and makes the whole workspace hers to work in, with you watching.

## Why "in front of you" matters

When AI works out of sight, you have to trust it blindly or check everything afterward. When you can watch it work, you catch mistakes as they happen, you learn what it's good at, and you stay in charge. That principle, **AI that shows its work**, is the same one I build into every system for clients.

## What building it teaches me

Building an operating environment around AI means solving the hard problems for real: memory, permissions, knowing when to ask before acting, and making the AI's work visible and checkable. Those are exactly the problems a business runs into when it puts AI into its daily operations.

So when I help a client, I'm not working from a slide deck. I'm bringing patterns I use every day, on a product I'm shipping.

## Follow along

Desktop is live as a free open-beta download for Mac and Windows at [wisp-os.com](https://wisp-os.com/). And if you'd like the same thinking applied to your business, [let's talk](/#contact).
`,
  },
  {
    slug: 'a-30-day-ai-rollout-for-a-small-team',
    title: 'A 30-day AI rollout plan for a small team',
    description:
      'A practical, week-by-week plan to go from "we should do something with AI" to one working system your team actually uses.',
    date: '2026-12-16',
    readMinutes: 5,
    tag: 'For business owners',
    body: `
The businesses that get value from AI aren't the ones with the biggest budgets. They're the ones that pick one thing, ship it, and build from there. Here's a 30-day plan I'd give any team of 2 to 50 people.

## Week 1: Find the job

- List every recurring task the team does, with rough hours per week.
- Circle the ones that are mostly reading, writing, sorting or copying.
- Pick **one**. The best first project takes a lot of hours, needs little judgment, and is cheap to check.

**End of week 1:** one task, one sentence describing what "done" looks like, and a number for how long it takes today.

## Week 2: Build the smallest version

- Gather what the AI needs: examples of good output, your rules, your tone.
- Build the simplest version that could work, often an automation with one AI step.
- Run it next to the person who does the job today. Don't replace anything yet.

**End of week 2:** a working draft, tested on real examples, with a person checking every output.

## Week 3: Tighten it

- Collect every case where it got something wrong and fix the cause: clearer instructions, better examples, a missing piece of data.
- Decide what the AI may do alone and what always needs a person's OK.
- Write a one-page guide: what it does, how to use it, what to do when it's wrong.

**End of week 3:** a system the team trusts on the routine cases.

## Week 4: Hand it over and measure

- Train the team. Fifteen minutes is usually enough if the tool fits the job.
- Switch it on for real, with a person still checking the edge cases.
- Measure hours saved against the number from week 1.

**End of week 4:** one task off your plate, a real number for what it saved, and a team that has seen AI work for them instead of hearing about it.

## Then do it again

The second project is always faster. You have the habits, the data and the trust. Most teams I'd expect to have three or four of these running within a quarter.

If you'd like a partner for the first 30 days, that's exactly how I work with clients. [Book a free intro call](/#contact) and we'll pick your first project together.
`,
  },
];

export const ARTICLE_TAGS = ['For business owners', 'How I work', 'AI engineering'] as const;

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
