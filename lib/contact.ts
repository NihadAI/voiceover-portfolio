/** Limits shared by the form and the API. */
export const CONTACT_LIMITS = { name: 100, email: 254, title: 150, message: 5000 } as const;

export type ContactField = keyof typeof CONTACT_LIMITS;
export type ContactMessage = Record<ContactField, string>;

const LABELS: ContactMessage = {
  name: "your name",
  email: "your email",
  title: "a title",
  message: "a message",
};

/** Returns the cleaned message, or a sentence saying what to correct. */
export function parseContact(input: unknown): ContactMessage | string {
  const source = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const result = {} as ContactMessage;

  for (const field of Object.keys(CONTACT_LIMITS) as ContactField[]) {
    const raw = typeof source[field] === "string" ? source[field].trim() : "";
    // Line breaks only make sense in the message itself.
    const value = field === "message" ? raw : raw.replace(/\s+/g, " ");
    if (!value) return `Please add ${LABELS[field]}.`;
    if (value.length > CONTACT_LIMITS[field]) {
      return `Please shorten ${LABELS[field]} to ${CONTACT_LIMITS[field]} characters.`;
    }
    result[field] = value;
  }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(result.email)) {
    return "Please check your email address.";
  }
  return result;
}
