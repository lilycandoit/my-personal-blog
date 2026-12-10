import { NextResponse } from 'next/server';
import { createHash } from 'crypto';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { sendContactNotification } from '@/lib/email';

export const dynamic = 'force-dynamic';

const RATE_LIMIT_COUNT = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Please add your name').max(100),
  email: z.string().trim().email('Please add a valid email').max(200),
  message: z.string().trim().min(5, 'Message is a little short').max(5000),
  // Honeypot: hidden from humans, bots tend to fill it in
  website: z.string().optional(),
});

function hashIp(req: Request) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';
  const salt = process.env.NEXTAUTH_SECRET || 'contact';
  return createHash('sha256').update(`${salt}:${ip}`).digest('hex');
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Invalid input' },
      { status: 400 }
    );
  }

  const { name, email, message, website } = parsed.data;

  // Bot filled the honeypot: pretend success, store nothing
  if (website) {
    return NextResponse.json({ ok: true });
  }

  try {
    const ipHash = hashIp(req);
    const recent = await prisma.message.count({
      where: {
        ipHash,
        createdAt: { gte: new Date(Date.now() - RATE_LIMIT_WINDOW_MS) },
      },
    });

    if (recent >= RATE_LIMIT_COUNT) {
      return NextResponse.json(
        { error: 'Too many messages for now. Please try again later.' },
        { status: 429 }
      );
    }

    await prisma.message.create({
      data: { name, email, message, ipHash },
    });

    // Message is saved; email is a best-effort notification
    await sendContactNotification({ name, email, message });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Error saving contact message:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
