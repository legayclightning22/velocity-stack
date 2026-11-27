'use client';

import dynamic from 'next/dynamic';

export const HeroCanvasDynamic = dynamic(
  () => import('./HeroCanvas').then((m) => m.HeroCanvas),
  { ssr: false }
);

export const ProductStageDynamic = dynamic(
  () => import('./ProductStage').then((m) => m.ProductStage),
  {
    ssr: false,
    loading: () => (
      <div className="h-screen w-full bg-[#060709] flex items-center justify-center font-mono text-xs tracking-[0.2em] text-[#8B92A0]">
        LOADING 3D STL STAGE...
      </div>
    ),
  }
);

export const SignalFieldDynamic = dynamic(
  () => import('./SignalField').then((m) => m.SignalField),
  { ssr: false }
);
