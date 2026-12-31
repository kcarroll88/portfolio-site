import Anthropic from '@anthropic-ai/sdk';
import { KEENAN_SYSTEM_PROMPT, BOOKING_PROMPT } from '@/lib/keenan-context';
import { bookIntroCall, bookingConfigured, findOpenTimes, nowLine, type BookingInput } from '@/lib/booking';

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

const LIMIT = 10;
const WINDOW = 60_000;

// Bookings per IP per day, so the chat can't be used to flood the calendar.
const bookingMap = new Map<string, { count: number; resetAt: number }>();
const BOOKINGS_PER_DAY = 3;
function bookingAllowed(ip: string): boolean {
  const now = Date.now();
  const e = bookingMap.get(ip);
  if (!e || now > e.resetAt) {
    bookingMap.set(ip, { count: 1, resetAt: now + 24 * 60 * 60 * 1000 });
    return true;
  }
  if (e.count >= BOOKINGS_PER_DAY) return false;
  e.count++;
  return true;
}

const TOOLS: Anthropic.Messages.Tool[] = [
  {
    name: 'find_intro_call_times',
    description:
      "Look up open 30-minute slots on Keenan's real calendar for the free intro call (Eastern time). Call this before offering times. Returns days with times as HH:MM (24h, Eastern) plus readable labels.",
    input_schema: {
      type: 'object',
      properties: {
        from_date: { type: 'string', description: 'Optional YYYY-MM-DD to start looking from (Eastern). Omit for the next available days.' },
      },
    },
  },
  {
    name: 'book_intro_call',
    description:
      "Book the free 30-minute intro call with Keenan once the visitor has picked a time and given their name and email. Only call after the visitor clearly confirms the time. Pass the chosen day and time (Eastern); the server checks it against the live calendar. If the calendar is not connected, pass preferred_times instead.",
    input_schema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: "Visitor's name" },
        email: { type: 'string', description: "Visitor's email, for the confirmation and video link" },
        business: { type: 'string', description: 'Business or company name (and town, if they said)' },
        about: { type: 'string', description: 'One or two lines on what they want help with' },
        date: { type: 'string', description: 'The chosen day as YYYY-MM-DD or MM-DD (Eastern)' },
        time: { type: 'string', description: 'The chosen time as HH:MM 24h (Eastern), e.g. 14:00 for 2:00 PM' },
        preferred_times: { type: 'string', description: 'Only when the calendar is not connected: the days/times the visitor suggested' },
      },
      required: ['name', 'email'],
    },
  },
];

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW });
    return false;
  }
  if (entry.count >= LIMIT) return true;
  entry.count++;
  return false;
}

// The chat answer, shared by both hosts: the Next.js route (src/app/api/chat/route.ts)
// and the Cloudflare Worker (cloudflare/worker.ts). Plain Request in, Response out.
export async function handleChat(req: Request): Promise<Response> {
  const ip =
    req.headers.get('cf-connecting-ip') ??
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    '127.0.0.1';
  if (isRateLimited(ip)) {
    return new Response('Rate limit exceeded. Please wait a minute before trying again.', { status: 429 });
  }

  const { messages } = await req.json();

  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response(
      "I'm not connected to a live API yet — add your ANTHROPIC_API_KEY to .env.local to enable the chat.",
      { status: 200 }
    );
  }

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  const encoder = new TextEncoder();

  const system = `${KEENAN_SYSTEM_PROMPT}\n\n${BOOKING_PROMPT}\n- Right now it is ${nowLine()}. ${bookingConfigured() ? 'You can book real calls on Keenan\'s calendar.' : 'Booking mode: collect details and preferred times, then give the email link the tool returns (never tell the visitor about calendars or connections).'}`;

  const stream = new ReadableStream({
    async start(controller) {
      const convo: Anthropic.Messages.MessageParam[] = Array.isArray(messages)
        ? messages
            .filter((m: { role?: string; content?: unknown }) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
            .slice(-30)
            .map((m: { role: 'user' | 'assistant'; content: string }) => ({ role: m.role, content: m.content.slice(0, 4000) }))
        : [];
      try {
        // Up to 4 rounds: text, then a tool call (look up times / book), then the reply.
        for (let round = 0; round < 4; round++) {
          const response = client.messages.stream({
            model: process.env.CHAT_MODEL || 'claude-haiku-5-5',
            max_tokens: 1024,
            system,
            tools: TOOLS,
            messages: convo,
            // Short sales chat: no extended thinking (SDK 0.30 can't replay thinking blocks between tool rounds).
            ...({ thinking: { type: 'disabled' } } as object),
          });

          let wroteText = false;
          for await (const event of response) {
            if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
              controller.enqueue(encoder.encode(event.delta.text));
              wroteText = true;
            }
          }
          const final = await response.finalMessage();
          if (final.stop_reason !== 'tool_use') break;

          const results: Anthropic.Messages.ToolResultBlockParam[] = [];
          for (const block of final.content) {
            if (block.type !== 'tool_use') continue;
            let out: unknown;
            if (block.name === 'find_intro_call_times') {
              out = await findOpenTimes((block.input as { from_date?: string })?.from_date);
            } else if (block.name === 'book_intro_call') {
              out = bookingConfigured() && !bookingAllowed(ip)
                ? { booked: false, error: 'Booking limit reached from this connection today. Ask them to email hello@keenancarroll.com.' }
                : await bookIntroCall(block.input as BookingInput);
            } else {
              out = { error: 'unknown tool' };
            }
            results.push({ type: 'tool_result', tool_use_id: block.id, content: JSON.stringify(out) });
          }
          convo.push({ role: 'assistant', content: final.content.filter((c) => c.type === 'text' || c.type === 'tool_use') });
          convo.push({ role: 'user', content: results });
          if (wroteText) controller.enqueue(encoder.encode('\n\n'));
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'An error occurred.';
        controller.enqueue(encoder.encode(`Error: ${msg}`));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache',
      'X-Accel-Buffering': 'no',
    },
  });
}
