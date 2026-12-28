import nodemailer from "nodemailer";

export const runtime = "nodejs";

// Simple limit: 5 messages per 10 minutes per server instance
let recent: number[] = [];

export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  const message = typeof data?.message === "string" ? data.message.trim() : "";
  if (!message || message.length > 1000) return Response.json({ ok: false }, { status: 400 });

  const now = Date.now();
  recent = recent.filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return Response.json({ ok: false }, { status: 429 });
  recent.push(now);

  const { SMTP_USER, SMTP_PASS, MAIL_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.error("SMTP_USER or SMTP_PASS is missing");
    return Response.json({ ok: false }, { status: 500 });
  }

  try {
    const transport = nodemailer.createTransport({ service: "gmail", auth: { user: SMTP_USER, pass: SMTP_PASS } });
    await transport.sendMail({
      from: `"To the Heart" <${SMTP_USER}>`,
      to: MAIL_TO || SMTP_USER,
      subject: "She sent you a message ❤️",
      text: message,
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error(error);
    return Response.json({ ok: false }, { status: 500 });
  }
}
