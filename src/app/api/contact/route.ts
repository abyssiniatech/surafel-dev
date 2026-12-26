import { NextResponse } from "next/server";

export interface ContactRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request): Promise<NextResponse<ContactResponse>> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  if (!isRecord(body)) {
    return NextResponse.json(
      { success: false, message: "Invalid contact request." },
      { status: 400 },
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const errors: Record<string, string> = {};

  if (name.length < 2 || name.length > 80) errors.name = "Name must be between 2 and 80 characters.";
  if (!validateEmail(email) || email.length > 120) errors.email = "Enter a valid email address.";
  if (subject.length < 3 || subject.length > 150) errors.subject = "Subject must be between 3 and 150 characters.";
  if (message.length < 10 || message.length > 3000) errors.message = "Message must be between 10 and 3000 characters.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        success: false,
        message: "Please review the highlighted fields.",
        errors,
      },
      { status: 422 },
    );
  }

  return NextResponse.json(
    {
      success: false,
      message:
        "Direct email delivery is not configured. Please use the contact email shown on the portfolio.",
    },
    { status: 503 },
  );
}
