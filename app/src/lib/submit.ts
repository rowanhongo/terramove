import { SITE } from "@/lib/site";

/**
 * Sends a form to the TerraMove Google Sheet (via the Apps Script web app in
 * google-sheets/forms.gs). Each form lands in its own tab: Feedback, Bookings,
 * Requests.
 *
 * Until SITE.formsEndpoint is set, local dev just logs the submission.
 */
export type FormName = "trip-booking" | "trip-request" | "trip-feedback";

export async function submitForm(
  name: FormName,
  data: Record<string, string>
): Promise<void> {
  const endpoint = SITE.formsEndpoint;
  if (!endpoint) {
    if (import.meta.env.DEV) {
      console.info(`[TerraMove] ${name} (no formsEndpoint set, not sent)`, data);
      await new Promise((r) => setTimeout(r, 400));
      return;
    }
    throw new Error("SITE.formsEndpoint is not set");
  }
  // Sent as text/plain so the browser doesn't need a CORS preflight, which
  // Apps Script can't answer. The script parses the JSON itself.
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ "form-name": name, ...data }),
  });
  const result = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!res.ok || !result?.ok) {
    throw new Error(`Form submit failed: ${result?.error ?? res.status}`);
  }
}

/** Collects a <form>'s fields into a plain string record. */
export function formValues(form: HTMLFormElement): Record<string, string> {
  const out: Record<string, string> = {};
  new FormData(form).forEach((v, k) => {
    if (typeof v === "string") out[k] = v.trim();
  });
  return out;
}
