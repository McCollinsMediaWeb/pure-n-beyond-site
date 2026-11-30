'use client';
import { useEffect, useState } from 'react';
import Site from '@/components/Site';

// Renders unsaved edits sent from the editor, so changes show instantly.
export default function Preview() {
  const [site, setSite] = useState(null);
  useEffect(() => {
    const on = (e) => {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type === 'site') setSite(e.data.site);
      if (e.data?.type === 'scroll' && e.data.id) document.getElementById(e.data.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    window.addEventListener('message', on);
    window.parent?.postMessage({ type: 'ready' }, window.location.origin);
    return () => window.removeEventListener('message', on);
  }, []);
  if (!site) return <div style={{ padding: 40, fontFamily: 'system-ui' }}>Loading preview…</div>;
  return <Site site={site} preview />;
}
