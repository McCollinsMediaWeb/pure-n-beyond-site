import pureNBeyond from '@/content/seed/pure-n-beyond.json';

export const SEEDS = { 'pure-n-beyond': pureNBeyond };
export const BRANDS = Object.keys(SEEDS);
export const MAIN = 'pure-n-beyond';

export function isBrand(b) {
  return Object.prototype.hasOwnProperty.call(SEEDS, b);
}
