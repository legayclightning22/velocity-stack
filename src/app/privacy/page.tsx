import type { Metadata } from 'next';
import { WA, WA_DISPLAY } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Minimal data commitment and DPDP-aligned order communication policy for XCD Industries.',
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#060709] pt-28 pb-24 px-5 md:px-10">
      <div className="mx-auto max-w-4xl">
        <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E] mb-3">
          LEGAL // XCD INDUSTRIES
        </div>
        <h1 className="font-display-xcd text-4xl md:text-6xl font-extrabold text-[#F3F4F6]">
          PRIVACY POLICY
        </h1>
        <p className="mt-3 font-mono text-xs text-[#8B92A0]">LAST UPDATED: 27 NOVEMBER 2026</p>

        <div className="mt-10 space-y-8 border-t border-white/[0.08] pt-8 font-sans text-sm leading-relaxed text-[#8B92A0]">
          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F3F4F6]">
              01. Minimal Data Commitment
            </h2>
            <p>
              XCD Industries collects zero unnecessary browsing data and sells nothing to
              third-party ad brokers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F3F4F6]">
              02. Order Communication
            </h2>
            <p>
              Information shared via WhatsApp ({WA_DISPLAY})—such as name, shipping address,
              motorcycle model, and ECU details—is used strictly for order fulfillment, custom
              calibration support, and warranty assistance in alignment with applicable Indian data
              protection standards (DPDP Act).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F3F4F6]">
              03. Cookies &amp; Analytics
            </h2>
            <p>
              This website does not use advertising trackers or third-party behavioral cookies. Local
              session storage is used only for basic UI state (such as skipping the intro preloader
              after initial load within the same browser session).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F3F4F6]">
              04. Data Retention &amp; Your DPDP Rights
            </h2>
            <p>
              Order and calibration records are retained only as long as necessary for fulfillment,
              warranty verification, and statutory accounting. Under India&apos;s Digital Personal
              Data Protection Act, you may request access, correction, or erasure of your order
              details at any time by messaging{' '}
              <a
                href={WA.home}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E11D2E] hover:underline"
              >
                WhatsApp {WA_DISPLAY}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
