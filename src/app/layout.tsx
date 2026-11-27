import type { Metadata } from 'next';
import '@fontsource/syne/700.css';
import '@fontsource/syne/800.css';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';

import { SmoothScroll } from '@/providers/SmoothScroll';
import { Preloader } from '@/components/ui/Preloader';
import { Nav } from '@/components/ui/Nav';
import { Footer } from '@/components/ui/Footer';
import { FloatingWhatsApp } from '@/components/ui/FloatingWhatsApp';

export const metadata: Metadata = {
  metadataBase: new URL('https://xcdindustries.in'),
  title: {
    default: 'XCD Industries — Motorsport Intake Hardware, APEX OS Electronics & ECU Calibration',
    template: '%s — XCD Industries',
  },
  description:
    'Independent Indian motorsport engineering in Bengaluru. Carbon-reinforced ASA-CF velocity stacks, universal XCD-1 Control Unit running APEX OS, and E20 & Stage 2 ECU calibration.',
  openGraph: {
    title: 'XCD Industries — Bengaluru Motorsport Engineering',
    description:
      'Carbon-reinforced velocity stacks, bare-metal motorcycle electronics running APEX OS, and real E20 & track ECU calibration.',
    url: 'https://xcdindustries.in',
    siteName: 'XCD Industries',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('xcdLoaded')==='1'){document.documentElement.classList.add('xcd-loaded');}}catch(e){}",
          }}
        />
      </head>
      <body className="bg-[#060709] text-[#F3F4F6] antialiased">
        <div className="xcd-grain" aria-hidden="true" />
        <Preloader />
        <SmoothScroll>
          <Nav />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </SmoothScroll>
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
