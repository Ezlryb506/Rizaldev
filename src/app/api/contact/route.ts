import { NextResponse } from 'next/server';
export const runtime = 'nodejs';
import { Resend } from 'resend';
import { z } from 'zod';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(120).optional().default(''),
  budget: z.string().trim().max(80).optional().default(''),
  timeline: z.string().trim().max(80).optional().default(''),
  message: z.string().trim().min(10).max(5000),
});

// Upstash Redis Ratelimit (optional, enabled when env exists)
const redis = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
  : null;

const ratelimit = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(3, '360 s'),
      analytics: true,
    })
  : null;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export async function POST(req: Request) {
  try {
    // Rate limit per IP (if Upstash configured)
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
      || req.headers.get('x-real-ip')
      || 'ip:unknown';
    if (ratelimit) {
      const { success } = await ratelimit.limit(`contact:${ip}`);
      if (!success) {
        return NextResponse.json(
          { ok: false, error: 'Too many requests', detail: 'Please wait before sending another message.' },
          { status: 429 }
        );
      }
    }

    let json: unknown;
    try {
      json = await req.json();
    } catch {
      return NextResponse.json({ ok: false, error: 'Invalid JSON payload' }, { status: 400 });
    }
    const parsed = contactSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Invalid payload', issues: parsed.error.flatten() }, { status: 400 });
    }

    const { name, email, company, budget, timeline, message } = parsed.data;

    // Basic required env validation
    const apiKey = process.env.RESEND_API_KEY;
    const FROM = process.env.EMAIL_FROM;
    const TO = process.env.EMAIL_TO;
    if (!apiKey || !FROM || !TO) {
      return NextResponse.json({ ok: false, error: 'Email service is not configured properly.' }, { status: 500 });
    }

    const resend = new Resend(apiKey);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeCompany = escapeHtml(company);
    const safeBudget = escapeHtml(budget);
    const safeTimeline = escapeHtml(timeline);
    const safeMessage = escapeHtml(message);

    // Build a minimal but readable HTML email
    const subject = sanitizeHeaderText(`[Portfolio] New message from ${name}`);
    const html = `
      <div style="font-family: Inter,Segoe UI,Roboto,Arial,sans-serif; line-height:1.6; color:#111">
        <h2 style="margin:0 0 12px 0;">New Contact Message</h2>
        <p style="margin:0 0 8px 0;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin:0 0 8px 0;"><strong>Email:</strong> <a href="mailto:${encodeURIComponent(email)}">${safeEmail}</a></p>
        ${safeCompany ? `<p style="margin:0 0 8px 0;"><strong>Company:</strong> ${safeCompany}</p>` : ''}
        ${safeBudget ? `<p style="margin:0 0 8px 0;"><strong>Budget:</strong> ${safeBudget}</p>` : ''}
        ${safeTimeline ? `<p style="margin:0 0 8px 0;"><strong>Timeline:</strong> ${safeTimeline}</p>` : ''}
        <p style="margin:16px 0 8px 0;"><strong>Message:</strong></p>
        <div style="white-space:pre-wrap; border:1px solid #eee; padding:12px; border-radius:8px; background:#fafafa;">${safeMessage}</div>
      </div>
    `;

    const sendResult = await resend.emails.send({
      from: FROM,
      to: TO,
      replyTo: email,
      subject,
      html,
    });

    const errVal = (sendResult as { error?: unknown }).error;
    if (errVal) {
      let msg = 'Failed to send email';
      if (typeof errVal === 'string') {
        msg = errVal;
      } else if (typeof errVal === 'object' && errVal !== null) {
        const maybe = errVal as { message?: unknown };
        if (typeof maybe.message === 'string') msg = maybe.message;
      }
      return NextResponse.json({ ok: false, error: 'Failed to send email', detail: msg }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unexpected server error';
    return NextResponse.json({ ok: false, error: 'Unexpected server error', detail: msg }, { status: 500 });
  }
}
