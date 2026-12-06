/**
 * One place for TerraMove's real-world details. Edit these and the whole
 * site (header, footer, booking forms, confirmation screens) picks them up.
 */
export const SITE = {
  name: "TerraMove Tours",
  instagram: "https://www.instagram.com/terramovetours/",
  /** Invite link to the TerraMove WhatsApp community group. */
  whatsappCommunity: "https://chat.whatsapp.com/HMlhiOEldz756XSCk7495T",
  /** WhatsApp and phone, digits only with country code (used for wa.me and tel: links). */
  whatsappNumber: "250799648368",
  /** The same number, formatted for people to read. */
  phoneDisplay: "+250 799 648 368",
  email: "terramovetours@gmail.com",
  /**
   * Google Apps Script web app that saves the site's forms (feedback, bookings,
   * trip requests) into the TerraMove Google Sheet. See google-sheets/forms.gs.
   */
  formsEndpoint:
    "https://script.google.com/macros/s/AKfycbyi7WSqNiwJH4_VshXAMNVIzniONHA4Q6xW7tx4UiDOd6WDQuiC_mxS1PhX69InRLJJ/exec",
  /** How fast the team promises to reply to a booking or request. */
  replyTime: "within 24 hours",
} as const;

export const telLink = `tel:+${SITE.whatsappNumber}`;

/** wa.me link with a prefilled message, or null when no number is set. */
export function whatsappLink(message: string): string | null {
  if (!SITE.whatsappNumber) return null;
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
