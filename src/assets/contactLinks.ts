import { contactDetails } from "./Text";

function buildQuery(params: Record<string, string>): string {
  const parts = Object.entries(params)
    .filter(([, value]) => value !== "") // מדלגים על שדות ריקים
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`);
  return parts.length > 0 ? "?" + parts.join("&") : "";
}

const {
  email,
  internationalPhone,
  emailSubject,
  emailBody,
  whatsappMessage,
  github,
  resume,
  HebrewResume,
} = contactDetails;

export const contactLinks = {
  whatsapp:
    internationalPhone &&
    `https://wa.me/${internationalPhone}` +
      buildQuery({ text: whatsappMessage }),

  email:
    email &&
    `mailto:${email}` + buildQuery({ subject: emailSubject, body: emailBody }),

  phone: internationalPhone && `tel:+${internationalPhone}`,

  github,

  resume,
  HebrewResume,
} as const;
