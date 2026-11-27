import Link from 'next/link';
import { BracketButton } from '@/components/ui/BracketButton';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#060709] flex items-center justify-center px-5 pt-20">
      <div className="max-w-lg w-full border border-white/10 bg-[#0D0F14] p-8 space-y-5">
        <div className="font-mono text-xs tracking-[0.2em] text-[#E11D2E]">
          ERROR 404 // ROUTE NOT MAPPED
        </div>
        <h1 className="font-display-xcd text-4xl font-extrabold text-[#F3F4F6]">
          DEAD END ON THE CIRCUIT.
        </h1>
        <p className="font-sans text-sm text-[#8B92A0]">
          The requested page does not exist. Jump back to the main index or inspect our hardware.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <BracketButton href="/" label="RETURN TO INDEX →" variant="red" />
          <Link
            href="/electronics/"
            className="font-mono text-xs uppercase tracking-[0.16em] px-5 py-3.5 border border-white/15 text-[#F3F4F6] hover:border-[#E11D2E]"
          >
            [ APEX OS ]
          </Link>
        </div>
      </div>
    </div>
  );
}
