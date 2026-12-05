/**
 * Sends a form to Netlify Forms (the site is hosted on Netlify). Submissions
 * show up under Site → Forms in the Netlify dashboard, where the team can
 * turn on email notifications. The matching hidden forms live in index.html
 * so Netlify detects them at build time.
 *
 * In local dev there is no Netlify, so submissions are logged and succeed.
 */
export type FormName = "trip-booking" | "trip-request" | "trip-feedback";

export async function submitForm(
  name: FormName,
  data: Record<string, string>
): Promise<void> {
  if (import.meta.env.DEV) {
    console.info(`[TerraMove] ${name} (dev, not sent)`, data);
    await new Promise((r) => setTimeout(r, 400));
    return;
  }
  const res = await fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ "form-name": name, ...data }).toString(),
  });
  if (!res.ok) throw new Error(`Form submit failed: ${res.status}`);
}

/** Collects a <form>'s fields into a plain string record. */
export function formValues(form: HTMLFormElement): Record<string, string> {
  const out: Record<string, string> = {};
  new FormData(form).forEach((v, k) => {
    if (typeof v === "string") out[k] = v.trim();
  });
  return out;
}
