import { handleChat } from '@/lib/chat';

export const runtime = 'nodejs';

export function POST(req: Request) {
  return handleChat(req);
}
