import { NextRequest, NextResponse } from "next/server";
import { appendFile } from "fs/promises";
import path from "path";
import crypto from "crypto";

export const runtime = "nodejs";

interface Payload {
  name?: string;
  company?: string;
  email?: string;
  opportunity?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RECIPIENT = "shalini280904@gmail.com";

export async function POST(req: NextRequest) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed transmission payload." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim().slice(0, 120);
  const company = (body.company ?? "").trim().slice(0, 140);
  const email = (body.email ?? "").trim().slice(0, 160);
  const opportunity = (body.opportunity ?? "").trim().slice(0, 140);
  const message = (body.message ?? "").trim().slice(0, 4000);

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) fieldErrors.name = "Enter your name.";
  if (!EMAIL_RE.test(email)) fieldErrors.email = "Enter a valid work email.";
  if (opportunity.length < 2)
    fieldErrors.opportunity = "Select an opportunity type.";
  if (message.length < 10)
    fieldErrors.message = "Message must be at least 10 characters.";

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Validation failed.", fieldErrors },
      { status: 400 }
    );
  }

  const transmissionId = `VA-001-${crypto
    .randomBytes(3)
    .toString("hex")
    .toUpperCase()}`;
  const timestamp = new Date().toISOString();

  // Real email delivery via Resend HTTP API when RESEND_API_KEY is configured
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const fromAddr =
        process.env.RESEND_FROM_EMAIL ||
        "VOID ARCHIVE <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddr,
          to: [RECIPIENT],
          reply_to: email,
          subject: `[${transmissionId}] ${opportunity} — ${name}`,
          text: [
            `VOID ARCHIVE / 001 — NEW TRANSMISSION`,
            `ID: ${transmissionId}`,
            `Timestamp: ${timestamp}`,
            `Name: ${name}`,
            `Company: ${company || "Not specified"}`,
            `Work Email: ${email}`,
            `Opportunity Type: ${opportunity}`,
            ``,
            `Message:`,
            message,
          ].join("\n"),
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error("Resend dispatch error:", res.status, errText);
        return NextResponse.json(
          {
            ok: false,
            error:
              "Email relay rejected the transmission. Please retry or use Portal 001 directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "email",
        transmissionId,
        timestamp,
        notice: `Transmission confirmed and dispatched to ${RECIPIENT}.`,
      });
    } catch (err) {
      console.error("Resend connection failed:", err);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to reach the email relay right now. Please use Portal 001 directly.",
        },
        { status: 502 }
      );
    }
  }

  // Genuine server-side archival persistence fallback when no email API key is present
  try {
    const archiveFile = path.join(
      process.cwd(),
      ".void-archive-submissions.jsonl"
    );
    const entry = JSON.stringify({
      transmissionId,
      timestamp,
      recipient: RECIPIENT,
      name,
      company: company || null,
      email,
      opportunity,
      message,
    });
    await appendFile(archiveFile, `${entry}\n`, "utf8");

    return NextResponse.json(
      {
        ok: true,
        mode: "archived",
        transmissionId,
        timestamp,
        notice:
          "Transmission recorded in the server archive. Add RESEND_API_KEY in environment variables to enable live inbox dispatch.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Archive write failed:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Server storage is unavailable. Please send directly via Portal 001.",
      },
      { status: 500 }
    );
  }
}
