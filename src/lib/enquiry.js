const spaced = (s) =>
  String(s ?? "")
    .trim()
    .replace(/\s+/g, " ");

// Accepts 98765 43210, 098765-43210 and +91 98765 43210.
// Returns the ten digits, or null when it isn't an Indian mobile number.
export function indianMobile(input) {
  const digits = String(input ?? "").replace(/[\s()-]/g, "");
  return /^(?:\+?91|0)?([6-9]\d{9})$/.exec(digits)?.[1] ?? null;
}

export function enquiryErrors({ name, phone }, via) {
  const errors = {};
  if (!spaced(name)) errors.name = "Enter your name.";
  if (spaced(phone) && !indianMobile(phone))
    errors.phone = "Enter a 10-digit Indian mobile number.";
  else if (via === "email" && !spaced(phone))
    errors.phone = "Enter your number so we can call you back.";
  return errors;
}

export function jobText({ name, phone, position, message }) {
  const mobile = indianMobile(phone);
  return [
    `Hello Aarth Realtor, I'm ${spaced(name)}.`,
    position ? `I'd like to apply for this job: ${position}.` : "I'd like to work with you.",
    String(message ?? "").trim(),
    mobile && `My number: +91 ${mobile}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function enquiryText({ name, phone, deal, type, message }) {
  const want = type === "Office" ? "an office" : type ? `a ${type} flat` : "a property";
  const mobile = indianMobile(phone);
  return [
    `Hello Aarth Realtor, I'm ${spaced(name)}.`,
    deal === "sell"
      ? `I want to sell or let out ${want}.`
      : `I'm looking for ${want} to ${deal === "rent" ? "rent" : "buy"}.`,
    String(message ?? "").trim(),
    mobile && `My number: +91 ${mobile}`,
  ]
    .filter(Boolean)
    .join("\n");
}

// wa.me only accepts digits, with no plus sign.
export const whatsappUrl = (phone, text) =>
  `https://wa.me/${phone.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const emailUrl = (email, text, subject = "Property enquiry") =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replace(/\n/g, "\r\n"))}`;
