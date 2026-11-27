import { WA, WA_DISPLAY } from '@/lib/whatsapp';

export function FloatingWhatsApp() {
  return (
    <a
      href={WA.home}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Order on WhatsApp ${WA_DISPLAY}`}
      className="fixed bottom-5 right-5 z-50 group flex items-center gap-3 bg-[#14171F]/95 backdrop-blur-md border border-white/15 hover:border-[#E11D2E] px-4 py-3 shadow-2xl transition-colors duration-200"
    >
      <span className="relative flex h-2.5 w-2.5 shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E11D2E] opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E11D2E]" />
      </span>
      <div className="flex flex-col">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F3F4F6]">
          <span className="hidden sm:inline">[ WHATSAPP · {WA_DISPLAY} ]</span>
          <span className="sm:hidden">[ WHATSAPP ]</span>
        </span>
        <span className="hidden sm:block font-mono text-[10px] text-[#8B92A0] tracking-[0.08em]">
          Direct to Engineering · Bengaluru
        </span>
      </div>
    </a>
  );
}
