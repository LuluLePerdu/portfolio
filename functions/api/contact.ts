/**
 * POST /api/contact — Cloudflare Pages Function.
 *
 * Sends the contact form with Cloudflare Email Sending. Mail to a verified
 * destination address of the account is free, and the owner's inbox is one.
 * Pages has no email binding, hence the REST API.
 *
 * Environment (Pages > Settings > Variables and secrets):
 *   CF_EMAIL_TOKEN  secret, an API token limited to "Email Sending: Edit"
 *   CF_ACCOUNT_ID   the Cloudflare account ID
 *   CONTACT_TO      where messages land, defaults to the owner's inbox; must be verified
 *   CONTACT_FROM    sender on the domain, defaults to portfolio@ludwig-emmanuel.dev
 */

interface Env {
  CF_EMAIL_TOKEN?: string;
  CF_ACCOUNT_ID?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
}

interface SendResult {
  errors?: { code?: number; message?: string }[];
  result?: { delivered?: string[]; queued?: string[] } | null;
}

interface Payload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
  elapsed?: unknown;
  locale?: unknown;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_HOSTS = [/^ludwig-emmanuel\.dev$/, /\.pages\.dev$/, /^localhost(:\d+)?$/, /^127\.0\.0\.1(:\d+)?$/];

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

/** Plain single-line text, trimmed and capped. */
function line(value: unknown, max: number) {
  return typeof value === "string" ? value.replace(/[\r\n\t]+/g, " ").trim().slice(0, max) : "";
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  // Only accept posts coming from the site itself.
  const origin = request.headers.get("Origin");
  if (origin) {
    let host = "";
    try {
      host = new URL(origin).host;
    } catch {}
    if (!ALLOWED_HOSTS.some((re) => re.test(host))) return json({ error: "forbidden" }, 403);
  }

  let data: Payload;
  try {
    data = await request.json();
  } catch {
    return json({ error: "bad_request" }, 400);
  }

  // Bots: filled the hidden field, or submitted faster than a person can type.
  // Answer as if it worked so they don't learn anything.
  const tooFast = typeof data.elapsed === "number" && data.elapsed < 3000;
  if (line(data.website, 200) || tooFast) return json({ ok: true });

  const name = line(data.name, 120);
  const email = line(data.email, 200);
  const subject = line(data.subject, 160);
  const message = typeof data.message === "string" ? data.message.trim().slice(0, 5000) : "";
  const locale = data.locale === "en" ? "en" : "fr";

  if (!name || !EMAIL.test(email) || !message) return json({ error: "invalid" }, 422);

  if (!env.CF_EMAIL_TOKEN || !env.CF_ACCOUNT_ID) {
    console.error("contact: CF_EMAIL_TOKEN or CF_ACCOUNT_ID is not set");
    return json({ error: "not_configured" }, 503);
  }

  const to = env.CONTACT_TO || "Ludwig-emmanuel@hotmail.com";
  const from = env.CONTACT_FROM || "portfolio@ludwig-emmanuel.dev";
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const country = request.headers.get("CF-IPCountry") ?? "";

  const text = [
    `Nom : ${name}`,
    `Courriel : ${email}`,
    `Sujet : ${subject || "(aucun)"}`,
    `Langue du site : ${locale}`,
    "",
    message,
    "",
    "--",
    `Envoyé depuis le formulaire de ludwig-emmanuel.dev (${ip}${country ? `, ${country}` : ""})`,
  ].join("\n");

  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/email/sending/send`, {
    method: "POST",
    headers: { Authorization: `Bearer ${env.CF_EMAIL_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: { address: from, name: "Portfolio" },
      to,
      reply_to: email,
      subject: `[Portfolio] ${subject || `Message de ${name}`}`,
      text,
    }),
  });

  const answer: SendResult = await res.json<SendResult>().catch(() => ({}));
  const accepted = [...(answer.result?.delivered ?? []), ...(answer.result?.queued ?? [])];
  if (!res.ok || !accepted.length) {
    console.error("contact: Cloudflare responded", res.status, JSON.stringify(answer));
    // Not a 502: Cloudflare swaps that for its own page and the reason is lost.
    return json({ error: "send_failed", status: res.status, code: answer.errors?.[0]?.code ?? null }, 500);
  }

  return json({ ok: true });
};

export const onRequest: PagesFunction<Env> = async () =>
  new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
