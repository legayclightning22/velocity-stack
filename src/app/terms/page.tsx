import type { Metadata } from 'next';
import { WA, WA_DISPLAY } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms and conditions for XCD Industries performance intake hardware, XCD-1 Control Unit / APEX OS electronics, and ECU calibration services.',
};

export default function TermsPage() {
  return (
    <div className="bg-[#060709] pt-28 pb-24 px-5 md:px-10">
      <div className="mx-auto max-w-4xl">
        <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E] mb-3">
          LEGAL // XCD INDUSTRIES
        </div>
        <h1 className="font-display-xcd text-4xl md:text-6xl font-extrabold text-[#F3F4F6]">
          TERMS &amp; CONDITIONS
        </h1>
        <p className="mt-3 font-mono text-xs text-[#8B92A0]">LAST UPDATED: 27 NOVEMBER 2026</p>

        <div className="mt-10 space-y-8 border-t border-white/[0.08] pt-8 font-sans text-sm leading-relaxed text-[#8B92A0]">
          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F3F4F6]">
              01. Performance &amp; Track-Use Disclaimer
            </h2>
            <p>
              All XCD Industries hardware (velocity stacks, airbox caps, XCD Control Unit / APEX
              OS electronics) and ECU calibration services are high-performance motorsport upgrades
              intended for closed-circuit, track, and off-highway competition use. Buyers are solely
              responsible for compliance with local motor vehicle laws, emissions regulations, and
              manufacturer warranty terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F3F4F6]">
              02. Custom Fabrication &amp; Orders
            </h2>
            <p>
              Velocity stacks are made-to-order in ASA-CF; confirm exact motorcycle year/model via
              WhatsApp before payment. Manufacturing defects are eligible for replacement upon
              inspection; damage caused by improper installation, over-torquing, or non-standard
              modifications is excluded.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F3F4F6]">
              03. ECU Flashing &amp; Electronics Liability
            </h2>
            <p>
              Professional installation is strongly recommended. XCD Industries is not liable for
              mechanical failures resulting from pre-existing engine wear, poor fuel quality, or
              improper wiring/installation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F3F4F6]">
              04. Payment &amp; Dispatch
            </h2>
            <p>
              All orders are confirmed directly via WhatsApp ({WA_DISPLAY}) with our engineering
              team. Lead times for custom-printed ASA-CF components or ECU bench calibration are
              communicated prior to payment, and tracking details are shared upon pan-India
              dispatch.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#F3F4F6]">
              05. Governing Law &amp; Contact
            </h2>
            <p>
              These terms are governed by the laws of India, with exclusive jurisdiction in the
              courts of Bengaluru, Karnataka. For order support or technical queries, message{' '}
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
