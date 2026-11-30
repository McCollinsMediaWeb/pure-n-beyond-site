'use client';
import { useEffect } from 'react';

export default function Parallax() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = [...document.querySelectorAll('[data-depth]')];
    let ticking = false;
    const run = () => {
      const y = window.scrollY;
      for (const el of els) el.style.transform = `translate3d(0,${(y * parseFloat(el.dataset.depth)).toFixed(1)}px,0)`;
      ticking = false;
    };
    const on = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return null;
}
