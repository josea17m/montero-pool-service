// Receives the website's quote form (Vercel function) and emails it to the business inbox.
// Vercel environment variables: SMTP_PASSWORD (the mailbox password, required);
// SMTP_USER, SMTP_HOST and SMTP_PORT only if they differ from the defaults below.
import nodemailer from "nodemailer";

const FIELDS = [
  ["name", "Name", 120, true],
  ["email", "Email", 200, true],
  ["phone", "Phone", 40, false],
  ["service", "Service", 80, false],
  ["location", "City or ZIP", 120, false],
  ["message", "Message", 5000, true],
];
const FORMS = { contact: "English site", "contact-es": "Spanish site" };

const reply = (status, body) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(400, { error: "invalid form" });
  }
  // Hidden field that only bots fill in: answer as usual and send nothing.
  if (form.get("bot-field")) return reply(200, { ok: true });

  const values = {};
  for (const [key, , max, required] of FIELDS) {
    const value = String(form.get(key) ?? "").trim();
    if ((required && !value) || value.length > max) return reply(400, { error: `invalid ${key}` });
    values[key] = value;
  }
  if (!/^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/.test(values.email)) return reply(400, { error: "invalid email" });

  const user = process.env.SMTP_USER || "info@mntpoolservice.com";
  const pass = process.env.SMTP_PASSWORD;
  if (!pass) {
    console.error("[contact] SMTP_PASSWORD is not set");
    return reply(503, { error: "email not configured" });
  }
  const port = Number(process.env.SMTP_PORT || 465);
  const name = values.name.replace(/[\r\n]+/g, " ");
  const text = FIELDS.map(([key, label]) => (key === "message" ? `\n${values.message}` : `${label}: ${values[key] || "-"}`)).join("\n");
  try {
    await nodemailer
      .createTransport({
        host: process.env.SMTP_HOST || "smtp.hostinger.com",
        port,
        secure: port === 465,
        auth: { user, pass },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 12000,
      })
      .sendMail({
        from: { name: "M&T Pool Service website", address: user },
        to: user,
        replyTo: { name, address: values.email },
        subject: `New quote request from ${name}`,
        text: `${text}\n\n(${FORMS[form.get("form-name")] ?? "Website"})`,
      });
  } catch (error) {
    // Only the reason: the message holds a customer's details.
    console.error(`[contact] email not sent: ${error?.code ?? error?.name ?? "error"}`);
    return reply(502, { error: "email not sent" });
  }
  return reply(200, { ok: true });
}
