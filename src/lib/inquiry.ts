export const INTERESTS = [
  "AI Agent Team",
  "Branding & Website",
  "All-In Bundle",
  "Not Sure Yet",
] as const;

export type Interest = (typeof INTERESTS)[number];

export type InquiryInput = {
  name: string;
  businessName: string;
  contact: string;
  interest: Interest;
  message: string;
};

export const INQUIRY_LIMITS = {
  name: 120,
  businessName: 160,
  contact: 160,
  message: 2000,
} as const;

export function inquiryMailto(inquiry: InquiryInput): string {
  const subject = inquiry.businessName
    ? `Inquiry from ${inquiry.name} — ${inquiry.businessName}`
    : `Inquiry from ${inquiry.name}`;
  const body = [
    `Name: ${inquiry.name}`,
    `Business: ${inquiry.businessName || "—"}`,
    `Phone or email: ${inquiry.contact}`,
    `Interested in: ${inquiry.interest}`,
    "",
    inquiry.message || "(No additional message)",
  ].join("\n");

  return `mailto:brent@stonebridgeaisolutions.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
