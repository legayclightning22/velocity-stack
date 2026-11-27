import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PRODUCTS, PRODUCT_LIST, type BikeSlug } from '@/data/products';
import { ProductStageDynamic } from '@/components/three/DynamicCanvases';
import { BracketButton } from '@/components/ui/BracketButton';
import { OrderSteps } from '@/components/ui/OrderSteps';
import { WA } from '@/lib/whatsapp';

export function generateStaticParams() {
  return PRODUCT_LIST.map((p) => ({ bike: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ bike: string }>;
}): Promise<Metadata> {
  const { bike } = await params;
  const product = PRODUCTS[bike as BikeSlug];
  if (!product) {
    return { title: 'Velocity Stack Not Found' };
  }
  return {
    title: product.productTitle,
    description: product.subheader,
  };
}

export default async function VelocityStackPage({
  params,
}: {
  params: Promise<{ bike: string }>;
}) {
  const { bike } = await params;
  const product = PRODUCTS[bike as BikeSlug];
  if (!product) {
    notFound();
  }

  const waHref = WA[product.waKey];

  return (
    <div className="bg-[#060709]">
      {/* Intro Header */}
      <section className="pt-28 pb-12 px-5 md:px-10 border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1440px]">
          <div className="font-mono text-[11px] tracking-[0.2em] text-[#8B92A0] mb-4">
            <span className="text-[#E11D2E]">VELOCITY STACKS</span> / {product.brand} /{' '}
            <span className="text-[#F3F4F6]">{product.model}</span>
          </div>

          <h1 className="font-display-xcd text-[clamp(2.4rem,6vw,5.4rem)] font-extrabold text-[#F3F4F6] max-w-5xl">
            {product.headline}
          </h1>

          <p className="mt-5 font-sans text-base md:text-lg leading-relaxed text-[#8B92A0] max-w-3xl">
            {product.subheader}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <BracketButton href={waHref} label="ORDER ON WHATSAPP →" variant="red" external />
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#8B92A0]">
              {product.productTitle}
            </span>
          </div>
        </div>
      </section>

      {/* Scroll-Morphing Orb -> STL + 360° Hotspot Stage */}
      <ProductStageDynamic product={product} />

      {/* How It Feels & Technical Spec Grid */}
      <section className="border-b border-white/[0.08] bg-[#0D0F14]/55">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* How It Feels */}
          <div className="lg:col-span-6 space-y-6">
            <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E]">
              01 // ON-THROTTLE FEEL &amp; ACOUSTICS
            </div>
            <h2 className="font-display-xcd text-3xl md:text-4xl font-extrabold text-[#F3F4F6]">
              HOW IT FEELS ON THE BIKE.
            </h2>
            <ul className="space-y-4">
              {product.howItFeels.map((line, i) => (
                <li
                  key={i}
                  className="flex items-start gap-4 p-4 bg-[#060709] border border-white/[0.08]"
                >
                  <span className="font-mono text-xs text-[#E11D2E] pt-0.5">
                    0{i + 1}
                  </span>
                  <p className="font-sans text-sm leading-relaxed text-[#F3F4F6]/90">{line}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Spec Grid */}
          <div className="lg:col-span-6 space-y-6">
            <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E]">
              02 // HARDWARE SPECIFICATION
            </div>
            <h2 className="font-display-xcd text-3xl md:text-4xl font-extrabold text-[#F3F4F6]">
              STL &amp; MATERIAL METRICS.
            </h2>
            <div className="border border-white/10 bg-[#060709]">
              {product.specs.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 border-b last:border-b-0 border-white/[0.08]"
                >
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#8B92A0]">
                    {s.label}
                  </span>
                  <span className="font-mono text-xs text-[#F3F4F6]">{s.value}</span>
                </div>
              ))}
            </div>

            <div className="p-5 bg-[#14171F] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#E11D2E]">
                  RECOMMENDED PAIRING
                </div>
                <div className="font-sans text-sm font-semibold text-[#F3F4F6] mt-1">
                  Pair with Stage 2 Full Performance ECU Tune
                </div>
              </div>
              <Link
                href="/tunes/#stage-2"
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#F3F4F6] hover:text-[#E11D2E] whitespace-nowrap"
              >
                [ VIEW STAGE 2 → ]
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Order CTA + 3-Step Strip */}
      <section className="border-b border-white/[0.08] bg-[#060709]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E]">
                ORDER DIRECT // {product.brand} {product.model}
              </div>
              <h2 className="mt-2 font-display-xcd text-2xl md:text-4xl font-extrabold text-[#F3F4F6]">
                READY TO FABRICATE FOR YOUR BUILD.
              </h2>
            </div>
            <BracketButton href={waHref} label="ORDER ON WHATSAPP →" variant="red" external />
          </div>

          <OrderSteps className="mt-10" />

          {/* Custom Fabrication Banner */}
          <div className="mt-10 p-6 md:p-8 bg-[#14171F] border border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="font-mono text-[10px] tracking-[0.2em] text-[#E11D2E]">
                CUSTOM CAD &amp; PROTOTYPING
              </div>
              <div className="mt-1 font-sans text-lg font-semibold text-[#F3F4F6]">
                Don&apos;t see your bike? Request custom CAD &amp; prototyping on WhatsApp.
              </div>
              <p className="mt-1 font-sans text-xs text-[#8B92A0]">
                Send us your throttle body bore diameter and airbox clearance—we model, print in
                ASA-CF, and ship across India.
              </p>
            </div>
            <BracketButton
              href={WA.custom}
              label="REQUEST CUSTOM BIKE →"
              variant="outline"
              external
            />
          </div>
        </div>
      </section>
    </div>
  );
}
