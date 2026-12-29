import { Building2, CheckCircle2, Info, ShieldCheck } from 'lucide-react';
import { TRUST_DATA, hasVerifiedTrustData } from '../config/trust';
import { Reveal } from './Reveal';

/**
 * Trust & Credentials section (ISO certification, clients, completed installations).
 *
 * Production safety rule:
 * - Renders verified data when populated in `src/config/trust.ts`.
 * - Renders clearly marked `[PLACEHOLDER]` slots ONLY during local development (`import.meta.env.DEV`)
 *   or when `VITE_SHOW_TRUST_PLACEHOLDERS=true`.
 * - Returns `null` in production builds until real details are supplied.
 */
export function TrustSection() {
  const showPlaceholders =
    import.meta.env.DEV || import.meta.env.VITE_SHOW_TRUST_PLACEHOLDERS === 'true';

  if (!hasVerifiedTrustData && !showPlaceholders) {
    return null;
  }

  return (
    <section
      aria-label="Credentials, Clients and Installations"
      className="border-t border-[#DCE5F0] bg-[#F4F7FB] py-16 lg:py-20"
    >
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Credentials &amp; Track Record</span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#0F1D2E] sm:text-3xl">
              Certification, Clients &amp; Completed Installations
            </h2>
          </div>
          {!hasVerifiedTrustData && (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-900">
              <Info className="h-3.5 w-3.5" />
              Dev Preview — Hidden in Production
            </span>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* ISO Certification */}
          <Reveal>
            <div
              className={`h-full rounded-xl p-6 ${
                TRUST_DATA.iso
                  ? 'border border-[#DCE5F0] bg-white shadow-subtle'
                  : 'border-2 border-dashed border-[#B0CAE7] bg-white/80'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2545] text-[#93C5FD]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h3 className="text-base font-bold text-[#0F1D2E]">ISO Certification</h3>
              </div>

              {TRUST_DATA.iso ? (
                <dl className="mt-4 space-y-2 text-sm text-[#0F1D2E]">
                  <div>
                    <dt className="text-xs font-semibold text-[#52657A]">Standard</dt>
                    <dd className="font-bold">{TRUST_DATA.iso.standard}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#52657A]">Certificate No.</dt>
                    <dd className="font-mono text-xs">{TRUST_DATA.iso.certificateNumber}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#52657A]">Certifying Body</dt>
                    <dd>{TRUST_DATA.iso.certifyingBody}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#52657A]">Valid Until</dt>
                    <dd>{TRUST_DATA.iso.validUntil}</dd>
                  </div>
                </dl>
              ) : (
                <div className="mt-4 space-y-2 text-xs leading-relaxed text-[#52657A]">
                  <p className="font-bold uppercase tracking-wider text-amber-800">
                    [Placeholder — Supply Real Details]
                  </p>
                  <p>
                    Add verified ISO standard (e.g., ISO 9001:2015), certificate number, issuing body,
                    scope, and validity date in <code>src/config/trust.ts</code>.
                  </p>
                </div>
              )}
            </div>
          </Reveal>

          {/* Clients */}
          <Reveal delay={0.05}>
            <div
              className={`h-full rounded-xl p-6 ${
                TRUST_DATA.clients.length > 0
                  ? 'border border-[#DCE5F0] bg-white shadow-subtle'
                  : 'border-2 border-dashed border-[#B0CAE7] bg-white/80'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2545] text-[#93C5FD]">
                  <Building2 className="h-5 w-5" />
                </span>
                <h3 className="text-base font-bold text-[#0F1D2E]">Clients Served</h3>
              </div>

              {TRUST_DATA.clients.length > 0 ? (
                <ul className="mt-4 space-y-2 text-sm text-[#0F1D2E]">
                  {TRUST_DATA.clients.map((client) => (
                    <li key={client.name} className="border-b border-[#DCE5F0] pb-2 last:border-0">
                      <p className="font-semibold">{client.name}</p>
                      <p className="text-xs text-[#52657A]">
                        {client.sector}
                        {client.location ? ` · ${client.location}` : ''}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-4 space-y-2 text-xs leading-relaxed text-[#52657A]">
                  <p className="font-bold uppercase tracking-wider text-amber-800">
                    [Placeholder — Supply Approved Clients]
                  </p>
                  <p>
                    Add approved institutional or industrial client names/logos (with permission) in{' '}
                    <code>src/config/trust.ts</code>.
                  </p>
                </div>
              )}
            </div>
          </Reveal>

          {/* Completed Installations */}
          <Reveal delay={0.1}>
            <div
              className={`h-full rounded-xl p-6 ${
                TRUST_DATA.installations.length > 0
                  ? 'border border-[#DCE5F0] bg-white shadow-subtle'
                  : 'border-2 border-dashed border-[#B0CAE7] bg-white/80'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2545] text-[#93C5FD]">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <h3 className="text-base font-bold text-[#0F1D2E]">Completed Installations</h3>
              </div>

              {TRUST_DATA.installations.length > 0 ? (
                <ul className="mt-4 space-y-2 text-sm text-[#0F1D2E]">
                  {TRUST_DATA.installations.map((inst) => (
                    <li key={`${inst.institution}-${inst.title}`} className="border-b border-[#DCE5F0] pb-2 last:border-0">
                      <p className="font-semibold">{inst.title}</p>
                      <p className="text-xs text-[#52657A]">
                        {inst.institution} · {inst.location}
                        {inst.year ? ` (${inst.year})` : ''}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-4 space-y-2 text-xs leading-relaxed text-[#52657A]">
                  <p className="font-bold uppercase tracking-wider text-amber-800">
                    [Placeholder — Supply Project List]
                  </p>
                  <p>
                    Add verified completed laboratory installation names, locations, scopes, and
                    years in <code>src/config/trust.ts</code>.
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
