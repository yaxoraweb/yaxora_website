export interface ContactSubmissionPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Submits a contact message to POST /api/contact (stored in public.contact_messages).
 */
export async function submitContactMessage(
  payload: ContactSubmissionPayload
): Promise<void> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(data?.error || "Unable to send your message right now.");
  }
}
