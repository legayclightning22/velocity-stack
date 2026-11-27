export const WA_NUMBER = '919741523704';
export const WA_DISPLAY = '+91 9741523704';

export function waLink(text?: string): string {
  const base = `https://wa.me/${WA_NUMBER}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}

export const WA = {
  home: waLink('Hi XCD Industries, I want to upgrade my bike.'),
  cbr: waLink(
    'Hi XCD Industries, I want to order the Honda CBR250R Velocity Stack and Airbox Cap.'
  ),
  x440: waLink(
    'Hi XCD Industries, I want to order the Harley-Davidson X440 Velocity Stack Kit.'
  ),
  rs457: waLink(
    'Hi XCD Industries, I want to order the Aprilia RS 457 Dual Velocity Stacks.'
  ),
  custom: waLink(
    'Hi XCD Industries, I want to request custom velocity stack CAD & prototyping for my motorcycle.'
  ),
  electronics: waLink(
    'Hi XCD Industries, I want details and pricing for the XCD Control Unit running APEX OS.'
  ),
  stage1: waLink(
    'Hi XCD Industries, I want to book the Stage 1 Conservative E20 Tune for my bike.'
  ),
  stage2: waLink(
    'Hi XCD Industries, I want to book the Stage 2 Full Performance Tune for my bike.'
  ),
} as const;
