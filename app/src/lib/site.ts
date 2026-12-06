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
  /** How fast the team promises to reply to a booking or request. */
  replyTime: "within 24 hours",
} as const;

export const telLink = `tel:+${SITE.whatsappNumber}`;

/** wa.me link with a prefilled message, or null when no number is set. */
export function whatsappLink(message: string): string | null {
  if (!SITE.whatsappNumber) return null;
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
