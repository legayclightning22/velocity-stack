import Link from 'next/link';
import { ScrambleText } from './ScrambleText';

interface BracketButtonProps {
  href: string;
  label: string;
  variant?: 'red' | 'outline' | 'ghost';
  external?: boolean;
  className?: string;
}

export function BracketButton({
  href,
  label,
  variant = 'outline',
  external = false,
  className = '',
}: BracketButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.16em] px-5 py-3.5 transition-colors duration-200 cursor-pointer select-none';
  const styles = {
    red: 'bg-[#E11D2E] hover:bg-[#DC2626] text-[#F3F4F6] border border-[#E11D2E]',
    outline:
      'bg-[#14171F]/80 hover:bg-[#14171F] text-[#F3F4F6] border border-white/15 hover:border-[#E11D2E]',
    ghost: 'text-[#8B92A0] hover:text-[#F3F4F6] border border-transparent hover:border-white/10',
  }[variant];

  const inner = (
    <>
      <span className="text-[#E11D2E] opacity-90">[</span>
      <ScrambleText text={label} />
      <span className="text-[#E11D2E] opacity-90">]</span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${styles} ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {inner}
    </Link>
  );
}
