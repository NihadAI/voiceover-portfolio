import { site } from "@/content/site";
import { parseContact } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Best effort only: each server instance keeps its own list.
const recent = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key);
  }
  const times = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  return false;
}

function fail(error: string, status: number) {
  return Response.json({ error }, { status });
}

/** POST { name, email, title, message } and it arrives in your inbox. */
export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return fail("Send the message as JSON.", 415);
  }
  const body = await request.json().catch(() => null);

  // People never see this field, so only bots fill it in. Pretend it worked.
  if (body?.website) return Response.json({ ok: true });

  const contact = parseContact(body);
  if (typeof contact === "string") return fail(contact, 400);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  if (!apiKey || to.endsWith(".example")) {
    console.error("Contact form: set RESEND_API_KEY and CONTACT_TO_EMAIL.");
    return fail("The form is not available right now.", 503);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) {
    return fail("Too many messages. Please try again in a few minutes.", 429);
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: contact.email,
        subject: contact.title,
        text: `${contact.message}\n\n--\nFrom: ${contact.name} <${contact.email}>\nSent from the contact form on your portfolio.`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Contact form: Resend answered", response.status, await response.text());
      return fail("Your message could not be sent.", 502);
    }
  } catch (error) {
    console.error("Contact form: could not reach Resend", error);
    return fail("Your message could not be sent.", 502);
  }
  return Response.json({ ok: true });
}
