import Link from 'next/link';
import { Logotype } from './Logotype';
import { WA, WA_DISPLAY } from '@/lib/whatsapp';

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#060709] pt-16 pb-10 px-5 md:px-10 overflow-hidden">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-white/[0.08]">
          {/* Col 1: Identity */}
          <div className="space-y-4">
            <Logotype className="h-5 w-auto" mode="filled" />
            <p className="font-sans text-xs leading-relaxed text-[#8B92A0] max-w-xs">
              Independent Indian motorsport engineering. 3D-printed ASA-CF intake hardware,
              universal standalone electronics running APEX OS, and E20 / track ECU calibration.
            </p>
            <div className="font-mono text-[11px] tracking-[0.16em] text-[#8B92A0]">
              <div>BENGALURU, KARNATAKA, INDIA</div>
              <div className="text-[#F3F4F6] mt-1">12.9716° N, 77.5946° E</div>
            </div>
          </div>

          {/* Col 2: Velocity Stacks */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E11D2E] mb-4">
              01 / Velocity Stacks
            </div>
            <ul className="space-y-2.5 font-sans text-sm text-[#8B92A0]">
              <li>
                <Link href="/velocity-stacks/honda-cbr250r/" className="hover:text-[#F3F4F6] transition-colors">
                  Honda CBR250R — Stack &amp; Airbox Cap
                </Link>
              </li>
              <li>
                <Link href="/velocity-stacks/harley-davidson-x440/" className="hover:text-[#F3F4F6] transition-colors">
                  Harley-Davidson X440 — Stack Assembly
                </Link>
              </li>
              <li>
                <Link href="/velocity-stacks/aprilia-rs457/" className="hover:text-[#F3F4F6] transition-colors">
                  Aprilia RS 457 — Dual-Cylinder Stacks
                </Link>
              </li>
              <li>
                <a
                  href={WA.custom}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F3F4F6] transition-colors"
                >
                  Custom CAD / Request Your Bike →
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Electronics & Tunes */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E11D2E] mb-4">
              02 / Electronics &amp; Tunes
            </div>
            <ul className="space-y-2.5 font-sans text-sm text-[#8B92A0]">
              <li>
                <Link href="/electronics/" className="hover:text-[#F3F4F6] transition-colors">
                  XCD-1 Control Unit (APEX OS)
                </Link>
              </li>
              <li>
                <Link href="/electronics/#adaptive-qs" className="hover:text-[#F3F4F6] transition-colors">
                  Adaptive Quickshifter
                </Link>
              </li>
              <li>
                <Link href="/electronics/#traction-control" className="hover:text-[#F3F4F6] transition-colors">
                  Traction &amp; Wheelie Control
                </Link>
              </li>
              <li>
                <Link href="/tunes/#stage-1" className="hover:text-[#F3F4F6] transition-colors">
                  Stage 1 Conservative (E20) Tune
                </Link>
              </li>
              <li>
                <Link href="/tunes/#stage-2" className="hover:text-[#F3F4F6] transition-colors">
                  Stage 2 Full Performance Tune
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-[#F3F4F6] transition-colors">
                  Why XCD — Origin Story
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Direct Engineering & Legal */}
          <div className="space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E11D2E]">
              03 / Direct Engineering
            </div>
            <a
              href={WA.home}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-[#14171F] border border-white/10 hover:border-[#E11D2E] transition-colors"
            >
              <div className="font-mono text-[10px] tracking-[0.18em] text-[#8B92A0]">
                WHATSAPP ORDERING &amp; TECH
              </div>
              <div className="font-mono text-sm text-[#F3F4F6] mt-1">{WA_DISPLAY}</div>
            </a>
            <div className="flex items-center gap-5 font-mono text-xs text-[#8B92A0] pt-2">
              <Link href="/terms/" className="hover:text-[#F3F4F6] transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link href="/privacy/" className="hover:text-[#F3F4F6] transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>

        {/* Outlined oversized wordmark */}
        <div className="py-10 select-none pointer-events-none opacity-80">
          <Logotype mode="outline" className="w-full h-auto" />
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-white/[0.08] font-mono text-[11px] tracking-[0.14em] text-[#8B92A0]">
          <span>© 2026 XCD INDUSTRIES · BENGALURU, INDIA</span>
          <span>CLOSED-CIRCUIT MOTORSPORT HARDWARE &amp; CALIBRATION</span>
        </div>
      </div>
    </footer>
  );
}
