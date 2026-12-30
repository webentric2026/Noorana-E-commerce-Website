/**
 * Contact enquiry submission.
 *
 * Delivery goes through the Supabase Edge Function `contact-enquiry`
 * (see `supabase/functions/contact-enquiry/`). The function is not
 * deployed and the email provider is not yet confirmed (docs/info.md),
 * and NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY are not
 * configured in this environment — in that case this throws
 * ContactServiceUnavailableError so the form can show an honest error
 * state instead of pretending a message was sent.
 */
export interface ContactEnquiry {
  name: string;
  email: string;
  phone?: string;
  /** Optional legacy field — the form no longer collects a subject. */
  subject?: string;
  message: string;
  submittedAt: string;
}

export class ContactServiceUnavailableError extends Error {
  constructor() {
    super("Contact service is not configured yet.");
    this.name = "ContactServiceUnavailableError";
  }
}

export async function submitContactEnquiry(
  enquiry: ContactEnquiry,
): Promise<void> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!supabaseUrl || !anonKey) {
    throw new ContactServiceUnavailableError();
  }

  const response = await fetch(
    `${supabaseUrl.replace(/\/$/, "")}/functions/v1/contact-enquiry`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
      },
      body: JSON.stringify(enquiry),
      signal: AbortSignal.timeout(15_000),
    },
  );

  if (!response.ok) {
    throw new Error(`Contact submission failed (${response.status}).`);
  }
}
