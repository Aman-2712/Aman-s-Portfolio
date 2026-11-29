import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { Resend } from "resend";

interface ContactBody {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  topic?: string;
  timeline?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildInquiryEmailHtml(params: {
  name: string;
  email: string;
  subject: string;
  message: string;
  topic?: string;
  timeline?: string;
}): string {
  const safeName = escapeHtml(params.name);
  const safeEmail = escapeHtml(params.email);
  const safeSubject = escapeHtml(params.subject);
  const safeTopic = escapeHtml(params.topic || "General Inquiry");
  const safeTimeline = escapeHtml(params.timeline || "Flexible");
  const safeMessage = escapeHtml(params.message).replace(/\r?\n/g, "<br />");

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#ECE9E2; padding:24px; color:#1A1414;">
      <div style="max-width:600px; margin:0 auto; background:#F7F5F0; border:1px solid rgba(26,20,20,0.12); border-radius:16px; overflow:hidden;">
        <div style="background:#5C0E16; color:#F7F5F0; padding:20px 24px;">
          <p style="margin:0; font-size:11px; letter-spacing:2px; text-transform:uppercase; color:#FDE68A;">Portfolio Inquiry Tree</p>
          <h2 style="margin:6px 0 0; font-size:20px;">${safeSubject}</h2>
        </div>
        <div style="padding:24px; font-size:14px; line-height:1.6;">
          <p style="margin:0 0 12px;"><strong>From:</strong> ${safeName} (&lt;${safeEmail}&gt;)</p>
          <p style="margin:0 0 12px;"><strong>Topic:</strong> ${safeTopic} &nbsp;|&nbsp; <strong>Timeline:</strong> ${safeTimeline}</p>
          <div style="margin-top:16px; padding:16px; background:#ECE9E2; border-left:4px solid #7A121D; border-radius:8px;">
            ${safeMessage}
          </div>
        </div>
      </div>
    </div>
  `.trim();
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactBody;
    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const subject = (body.subject || "").trim();
    const message = (body.message || "").trim();
    const topic = (body.topic || "").trim();
    const timeline = (body.timeline || "").trim();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { ok: false, message: "All fields are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const toEmail =
      process.env.CONTACT_TO_EMAIL || "shaiknadeem271226@gmail.com";
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    const plainText = [
      `Name: ${name}`,
      `Email: ${email}`,
      topic ? `Topic: ${topic}` : null,
      timeline ? `Timeline: ${timeline}` : null,
      "",
      message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    // Option 1: Official Resend SDK if RESEND_API_KEY is configured
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const { data, error } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text: plainText,
        html: buildInquiryEmailHtml({
          name,
          email,
          subject,
          message,
          topic,
          timeline,
        }),
      });

      if (error) {
        return NextResponse.json(
          {
            ok: false,
            message:
              error.message || "Failed to dispatch email via Resend.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "resend",
        id: data?.id,
        message: "Message sent via Resend! Thanks for reaching out.",
      });
    }

    // Option 2: Nodemailer SMTP fallback if SMTP credentials are configured
    if (
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
    ) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 465),
        secure: Number(process.env.SMTP_PORT || 465) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"${name}" <${process.env.SMTP_USER}>`,
        replyTo: email,
        to: toEmail,
        subject: `[Portfolio] ${subject}`,
        text: plainText,
      });

      return NextResponse.json({
        ok: true,
        provider: "smtp",
        message: "Message sent successfully! Thanks for reaching out.",
      });
    }

    // Honest response when no email transport env vars are configured yet
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message:
          "Resend API key (RESEND_API_KEY) is not configured in .env.local or Vercel Env yet. Use the direct email button below or add RESEND_API_KEY to activate live dispatch.",
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
