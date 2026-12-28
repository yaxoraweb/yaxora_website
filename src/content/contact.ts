export interface ContactSocialLink {
  label: string;
  url: string;
}

// TODO: Team to fill in official support email.
export const supportEmail = "";

// TODO: Team to fill in official social links (e.g. { label: "Instagram", url: "https://..." }).
export const socialLinks: ContactSocialLink[] = [];

export const CONTACT_CONTENT = {
  eyebrow: "CONTACT",
  heading: "Have a question?",
  text: "Need help understanding an internship, the application process, or how YAXORA works? Reach out to us. We're happy to help.",
  fields: {
    name: {
      label: "Name",
    },
    email: {
      label: "Email",
    },
    subject: {
      label: "Subject",
    },
    message: {
      label: "Message",
    },
  },
  submitLabel: "Send message",
  submittingLabel: "Sending...",
  successMessage:
    "Thank you. Your message has been sent. We'll get back to you soon.",
  sendAnotherLabel: "Send another message",
  errorMessage: "Something went wrong. Please try again.",
} as const;
