export interface IsoCertificationInfo {
  standard: string;
  certificateNumber: string;
  certifyingBody: string;
  validUntil: string;
  scope: string;
}

export interface ClientReference {
  name: string;
  sector: string;
  location?: string;
}

export interface InstallationProject {
  title: string;
  institution: string;
  location: string;
  scope: string;
  year?: string;
}

/**
 * Verified trust records ONLY.
 * Never invent certificate numbers, clients, statistics, or testimonials.
 * While `iso`, `clients`, and `installations` remain empty, TrustSection is
 * automatically hidden in production builds unless VITE_SHOW_TRUST_PLACEHOLDERS=true.
 */
export const TRUST_DATA: {
  iso: IsoCertificationInfo | null;
  clients: ClientReference[];
  installations: InstallationProject[];
} = {
  iso: null,
  clients: [],
  installations: [],
};

export const hasVerifiedTrustData = Boolean(
  TRUST_DATA.iso || TRUST_DATA.clients.length > 0 || TRUST_DATA.installations.length > 0
);
