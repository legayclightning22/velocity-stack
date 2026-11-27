import { HeroSection } from '@/components/sections/HeroSection';
import { BreakthroughsAccordion } from '@/components/sections/BreakthroughsAccordion';
import { BeforeAfterMatrix } from '@/components/sections/BeforeAfterMatrix';
import { RdLogStrip } from '@/components/sections/RdLogStrip';
import { OriginAndCloser } from '@/components/sections/OriginAndCloser';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BreakthroughsAccordion />
      <BeforeAfterMatrix />
      <RdLogStrip />
      <OriginAndCloser />
    </>
  );
}
