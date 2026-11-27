'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { Logotype } from './Logotype';
import { WA } from '@/lib/whatsapp';

type MenuKey = 'stacks' | 'electronics' | null;

const STACK_BRANDS = [
  {
    code: '[01]',
    brand: 'HONDA',
    model: 'CBR250R',
    href: '/velocity-stacks/honda-cbr250r/',
    detail: 'Velocity Stack + Airbox Velocity Cap',
  },
  {
    code: '[02]',
    brand: 'HARLEY-DAVIDSON',
    model: 'X440',
    href: '/velocity-stacks/harley-davidson-x440/',
    detail: 'Two-Piece Velocity Stack Assembly',
  },
  {
    code: '[03]',
    brand: 'APRILIA',
    model: 'RS 457',
    href: '/velocity-stacks/aprilia-rs457/',
    detail: 'Dual-Cylinder Velocity Stacks',
  },
];

const ELECTRONICS_LINKS = [
  { code: '[01]', label: 'XCD Control Unit', sub: 'Hardware Overview', href: '/electronics/' },
  { code: '[02]', label: 'APEX OS', sub: 'Operating System & Architecture', href: '/electronics/#apex-os' },
  { code: '[03]', label: 'Adaptive Quickshifter', sub: 'Full-Rev-Range Ignition Cut', href: '/electronics/#adaptive-qs' },
  { code: '[04]', label: 'Traction Control', sub: 'Adjustable Slip Calibration', href: '/electronics/#traction-control' },
  { code: '[05]', label: 'Wheelie Control & Assist', sub: 'Controlled Launch & Pitch', href: '/electronics/#wheelie-control' },
  { code: '[06]', label: 'Fuel Correction & Diagnostics', sub: 'Dynamic Trim & Fault Readout', href: '/electronics/#fuel-diagnostics' },
];

export function Nav() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [pinnedMenu, setPinnedMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<MenuKey>('stacks');
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setPinnedMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setPinnedMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setPinnedMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!openMenu || !dropdownRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const panel = dropdownRef.current;
    const items = panel.querySelectorAll('.xcd-dd-item');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        panel,
        { clipPath: 'inset(0 0 100% 0)', opacity: 0 },
        { clipPath: 'inset(0 0 0% 0)', opacity: 1, duration: 0.28, ease: 'power3.out' }
      );
      gsap.fromTo(
        items,
        { y: 8, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.24, stagger: 0.035, ease: 'power2.out', delay: 0.04 }
      );
    }, dropdownRef);

    return () => ctx.revert();
  }, [openMenu]);

  const scheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu((cur) => (pinnedMenu === cur ? cur : null));
    }, 120);
  };

  const openWithCancel = (key: MenuKey) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenMenu(key);
  };

  const toggleMenuClick = (key: Exclude<MenuKey, null>) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    if (pinnedMenu === key) {
      setPinnedMenu(null);
      setOpenMenu(null);
    } else {
      setPinnedMenu(key);
      setOpenMenu(key);
    }
  };

  return (
    <header
      ref={navRef}
      className="fixed top-0 inset-x-0 z-40 bg-[#060709]/75 backdrop-blur-md border-b border-white/[0.08]"
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
        {/* Wordmark navigates Home — NO "Home" link in nav */}
        <Link
          href="/"
          className="flex items-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E11D2E]"
          aria-label="XCD Industries"
        >
          <Logotype className="h-5 md:h-6 w-auto" mode="filled" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {/* Velocity Stacks Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => openWithCancel('stacks')}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'stacks'}
              onClick={() => toggleMenuClick('stacks')}
              className={`font-mono text-xs uppercase tracking-[0.16em] py-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
                openMenu === 'stacks' || pathname.startsWith('/velocity-stacks')
                  ? 'text-[#F3F4F6]'
                  : 'text-[#8B92A0] hover:text-[#F3F4F6]'
              }`}
            >
              <span>Velocity Stacks</span>
              <span className="text-[#E11D2E] text-[10px]">▾</span>
            </button>

            {openMenu === 'stacks' && (
              <div
                ref={dropdownRef}
                className="absolute left-0 top-full mt-2 w-[380px] z-50 bg-[#0D0F14] border border-white/15 shadow-2xl p-4"
              >
                <div className="font-mono text-[10px] tracking-[0.2em] text-[#8B92A0] pb-3 mb-3 border-b border-white/[0.08] flex justify-between">
                  <span>SELECT MOTORCYCLE PLATFORM</span>
                  <span className="text-[#E11D2E]">ASA-CF</span>
                </div>
                <div className="space-y-1.5">
                  {STACK_BRANDS.map((b) => (
                    <Link
                      key={b.href}
                      href={b.href}
                      onClick={() => setOpenMenu(null)}
                      className="xcd-dd-item group block p-3 bg-[#14171F]/60 hover:bg-[#14171F] border border-transparent hover:border-[#E11D2E]/60 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] tracking-[0.2em] text-[#E11D2E]">
                          {b.code} {b.brand}
                        </span>
                        <span className="font-mono text-[11px] text-[#8B92A0] group-hover:text-[#F3F4F6]">
                          →
                        </span>
                      </div>
                      <div className="mt-1 font-sans text-sm font-semibold text-[#F3F4F6]">
                        {b.model}
                      </div>
                      <div className="font-sans text-xs text-[#8B92A0]">{b.detail}</div>
                    </Link>
                  ))}
                </div>
                <a
                  href={WA.custom}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="xcd-dd-item mt-3 flex items-center justify-between p-3 border border-white/10 hover:border-[#E11D2E] font-mono text-[11px] uppercase tracking-[0.14em] text-[#F3F4F6] transition-colors"
                >
                  <span>Custom Fabrication / Request Your Bike</span>
                  <span className="text-[#E11D2E]">WA →</span>
                </a>
              </div>
            )}
          </div>

          {/* Electronics Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => openWithCancel('electronics')}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'electronics'}
              onClick={() => toggleMenuClick('electronics')}
              className={`font-mono text-xs uppercase tracking-[0.16em] py-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
                openMenu === 'electronics' || pathname.startsWith('/electronics')
                  ? 'text-[#F3F4F6]'
                  : 'text-[#8B92A0] hover:text-[#F3F4F6]'
              }`}
            >
              <span>Electronics</span>
              <span className="text-[#E11D2E] text-[10px]">▾</span>
            </button>

            {openMenu === 'electronics' && (
              <div
                ref={dropdownRef}
                className="absolute left-0 top-full mt-2 w-[380px] z-50 bg-[#0D0F14] border border-white/15 shadow-2xl p-4"
              >
                <div className="font-mono text-[10px] tracking-[0.2em] text-[#8B92A0] pb-3 mb-3 border-b border-white/[0.08] flex justify-between">
                  <span>XCD-1 CONTROL UNIT</span>
                  <span className="text-[#E11D2E]">APEX OS</span>
                </div>
                <div className="space-y-1">
                  {ELECTRONICS_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      className="xcd-dd-item group flex items-center justify-between p-2.5 hover:bg-[#14171F] border border-transparent hover:border-white/10 transition-colors"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-[#E11D2E]">{item.code}</span>
                          <span className="font-sans text-sm font-medium text-[#F3F4F6]">
                            {item.label}
                          </span>
                        </div>
                        <div className="font-sans text-[11px] text-[#8B92A0] pl-7">
                          {item.sub}
                        </div>
                      </div>
                      <span className="font-mono text-[11px] text-[#8B92A0] group-hover:text-[#F3F4F6]">
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/tunes/"
            className={`font-mono text-xs uppercase tracking-[0.16em] py-2 transition-colors ${
              pathname.startsWith('/tunes')
                ? 'text-[#F3F4F6]'
                : 'text-[#8B92A0] hover:text-[#F3F4F6]'
            }`}
          >
            ECU Tunes
          </Link>

          <Link
            href="/about/"
            className={`font-mono text-xs uppercase tracking-[0.16em] py-2 transition-colors ${
              pathname.startsWith('/about')
                ? 'text-[#F3F4F6]'
                : 'text-[#8B92A0] hover:text-[#F3F4F6]'
            }`}
          >
            Why XCD
          </Link>

          <a
            href={WA.home}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-[0.16em] px-4 py-2.5 bg-[#E11D2E] hover:bg-[#DC2626] text-[#F3F4F6] transition-colors"
          >
            Order Now
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          className="lg:hidden font-mono text-xs uppercase tracking-[0.16em] text-[#F3F4F6] border border-white/15 px-3 py-2 cursor-pointer"
        >
          {mobileOpen ? '[ CLOSE ]' : '[ MENU ]'}
        </button>
      </div>

      {/* Mobile Full-Screen Panel */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-[#060709] border-t border-white/10 overflow-y-auto px-5 py-6 space-y-6">
          {/* Velocity Stacks Accordion */}
          <div className="border border-white/10 bg-[#0D0F14]">
            <button
              type="button"
              onClick={() => setMobileGroup(mobileGroup === 'stacks' ? null : 'stacks')}
              className="w-full flex items-center justify-between p-4 font-mono text-xs uppercase tracking-[0.16em] text-[#F3F4F6]"
            >
              <span>Velocity Stacks</span>
              <span className="text-[#E11D2E]">{mobileGroup === 'stacks' ? '−' : '+'}</span>
            </button>
            {mobileGroup === 'stacks' && (
              <div className="px-4 pb-4 space-y-2 border-t border-white/[0.08] pt-3">
                {STACK_BRANDS.map((b) => (
                  <Link
                    key={b.href}
                    href={b.href}
                    onClick={() => setMobileOpen(false)}
                    className="block p-3 bg-[#14171F] border border-white/[0.06]"
                  >
                    <div className="font-mono text-[10px] text-[#E11D2E]">
                      {b.code} {b.brand}
                    </div>
                    <div className="font-sans text-sm font-semibold text-[#F3F4F6]">{b.model}</div>
                  </Link>
                ))}
                <a
                  href={WA.custom}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-3 border border-white/10 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F3F4F6]"
                >
                  Custom Fabrication / Request Your Bike →
                </a>
              </div>
            )}
          </div>

          {/* Electronics Accordion */}
          <div className="border border-white/10 bg-[#0D0F14]">
            <button
              type="button"
              onClick={() => setMobileGroup(mobileGroup === 'electronics' ? null : 'electronics')}
              className="w-full flex items-center justify-between p-4 font-mono text-xs uppercase tracking-[0.16em] text-[#F3F4F6]"
            >
              <span>Electronics · APEX OS</span>
              <span className="text-[#E11D2E]">{mobileGroup === 'electronics' ? '−' : '+'}</span>
            </button>
            {mobileGroup === 'electronics' && (
              <div className="px-4 pb-4 space-y-2 border-t border-white/[0.08] pt-3">
                {ELECTRONICS_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block p-2.5 bg-[#14171F] border border-white/[0.06]"
                  >
                    <div className="font-sans text-sm text-[#F3F4F6]">{item.label}</div>
                    <div className="font-sans text-xs text-[#8B92A0]">{item.sub}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/tunes/"
            onClick={() => setMobileOpen(false)}
            className="block p-4 border border-white/10 bg-[#0D0F14] font-mono text-xs uppercase tracking-[0.16em] text-[#F3F4F6]"
          >
            ECU Tunes (Stage 1 E20 & Stage 2) →
          </Link>

          <Link
            href="/about/"
            onClick={() => setMobileOpen(false)}
            className="block p-4 border border-white/10 bg-[#0D0F14] font-mono text-xs uppercase tracking-[0.16em] text-[#F3F4F6]"
          >
            Why XCD →
          </Link>

          <a
            href={WA.home}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center py-4 bg-[#E11D2E] font-mono text-xs uppercase tracking-[0.18em] text-[#F3F4F6]"
          >
            [ ORDER NOW ON WHATSAPP ]
          </a>
        </div>
      )}
    </header>
  );
}
