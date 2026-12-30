// @ts-nocheck
// Supabase Edge Function (Deno runtime — excluded from the Next.js
// tsconfig/eslint runs; deploy with `supabase functions deploy contact-enquiry`).
//
// Validates a contact enquiry payload and, once an email provider is
// configured, delivers it to the business inbox. The email provider is
// not yet confirmed (see docs/info.md §11), so until delivery is wired
// up this function honestly returns 501 instead of pretending a
// message was sent. Never log the payload: it contains personal data.

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function cleanString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function isValidPhone(value: string): boolean {
  if (!value) return true;
  const digits = value.replace(/\D/g, "");
  return (
    /^[+()\-.\s0-9]+$/.test(value) && digits.length >= 7 && digits.length <= 15
  );
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return json({ ok: false, error: "Method not allowed." }, 405);
  }

  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid request body." }, 400);
  }

  const name = cleanString(payload.name);
  const email = cleanString(payload.email);
  const phone = cleanString(payload.phone);
  const subject = cleanString(payload.subject);
  const message = cleanString(payload.message);

  const errors: string[] = [];
  if (!name || name.length > 100) errors.push("name");
  if (
    !email ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    errors.push("email");
  }
  if (!isValidPhone(phone)) errors.push("phone");
  if (subject.length > 150) errors.push("subject");
  if (!message || message.length > 5000) errors.push("message");
  if (errors.length > 0) {
    return json({ ok: false, errors }, 400);
  }

  // TODO(delivery): send the enquiry (name, email, phone, subject,
  // message, submittedAt) to hello@nooranaa.com via the confirmed email
  // provider using its secret from Edge Function environment variables.
  // Until then, report delivery as unavailable rather than succeeding.
  return json(
    {
      ok: false,
      error:
        "Email delivery is not configured yet. Please contact us directly at hello@nooranaa.com.",
    },
    501,
  );
});
