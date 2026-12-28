export interface ContactSubmissionPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Stub handler for contact form submissions.
 * TODO: Replace this stub with a Supabase insert or email service call.
 */
export async function submitContactMessage(
  _payload: ContactSubmissionPayload
): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 800));
}
