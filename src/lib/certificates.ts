export const CERTIFICATE_ID_REGEX =
  /^YX-\d{2}-[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}$/;

export const CERTIFICATE_SEGMENT_ALPHABET_REGEX = /[^2-9A-HJKMNP-Z]/g;

export interface CertificateRecord {
  id: string;
  recipientName: string;
  domain: string;
  duration: string;
  tier: string;
  startDate: string;
  endDate: string;
  issueDate: string;
  isSampleData: true;
}

export type CertificateLookupResult =
  | {
      status: "verified";
      certificate: CertificateRecord;
    }
  | {
      status: "revoked";
      id: string;
      domain: string;
      revokedDate: string;
      reason: string;
      isSampleData: true;
    }
  | {
      status: "not_found";
      id: string;
    }
  | {
      status: "error";
      id: string;
    };

export interface CertificateSegments {
  year: string;
  part1: string;
  part2: string;
}

export function isValidCertificateId(id: string): boolean {
  return CERTIFICATE_ID_REGEX.test(id.trim().toUpperCase());
}

/**
 * Parses any pasted or partial string (with or without dashes, any case,
 * optional "YX" prefix) into the 3 editable segments after "YX".
 */
export function parseCertificateSegments(raw: string): CertificateSegments {
  const upper = raw.toUpperCase().replace(/[^0-9A-Z]/g, "");
  const stripped = upper.startsWith("YX") ? upper.slice(2) : upper;

  const year = stripped.slice(0, 2).replace(/\D/g, "");
  const rest = stripped.slice(2).replace(CERTIFICATE_SEGMENT_ALPHABET_REGEX, "");

  return {
    year,
    part1: rest.slice(0, 4),
    part2: rest.slice(4, 8),
  };
}

export function buildCertificateId(segments: CertificateSegments): string {
  return `YX-${segments.year}-${segments.part1}-${segments.part2}`;
}

export function normalizeCertificateId(raw: string): string {
  const segs = parseCertificateSegments(raw);
  return buildCertificateId(segs);
}

export function getVerificationUrl(id: string): string {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://yaxora.in").replace(
    /\/+$/,
    ""
  );
  return `${base}/verify/${encodeURIComponent(id)}`;
}

export const SAMPLE_CERTIFICATE_IDS = [
  { id: "YX-26-7K4M-9QXD", label: "Verified sample" },
  { id: "YX-26-3HWT-6PNB", label: "Revoked sample" },
  { id: "YX-26-ERRR-2222", label: "Error sample" },
] as const;

const MOCK_DELAY_MS = 520;

const VERIFIED_RECORDS: Record<string, CertificateRecord> = {
  "YX-26-7K4M-9QXD": {
    id: "YX-26-7K4M-9QXD",
    recipientName: "Ananya Rao",
    domain: "Full Stack Development",
    duration: "60 days",
    tier: "Advanced+",
    startDate: "12 Jan 2026",
    endDate: "12 Mar 2026",
    issueDate: "15 Mar 2026",
    isSampleData: true,
  },
};

const REVOKED_RECORDS: Record<
  string,
  { id: string; domain: string; revokedDate: string; reason: string }
> = {
  "YX-26-3HWT-6PNB": {
    id: "YX-26-3HWT-6PNB",
    domain: "Web Development",
    revokedDate: "20 Apr 2026",
    reason: "Withdrawn at issuer request (sample record).",
  },
};

/**
 * Single data-access boundary for certificate verification.
 * Currently mocked with a short delay — replace internals with real registry lookup later.
 */
export async function getCertificate(
  rawId: string
): Promise<CertificateLookupResult> {
  const id = rawId.trim().toUpperCase();

  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));

  if (id === "YX-26-ERRR-2222") {
    return { status: "error", id };
  }

  const verified = VERIFIED_RECORDS[id];
  if (verified) {
    return { status: "verified", certificate: verified };
  }

  const revoked = REVOKED_RECORDS[id];
  if (revoked) {
    return {
      status: "revoked",
      id: revoked.id,
      domain: revoked.domain,
      revokedDate: revoked.revokedDate,
      reason: revoked.reason,
      isSampleData: true,
    };
  }

  return { status: "not_found", id };
}
