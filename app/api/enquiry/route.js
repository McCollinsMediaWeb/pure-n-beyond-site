import { isBrand } from '@/lib/brands';
import { saveEnquiry } from '@/lib/store';

const clip = (v, n = 500) => String(v ?? '').slice(0, n);

export async function POST(req) {
  let b;
  try { b = await req.json(); } catch { return Response.json({ error: 'Bad request' }, { status: 400 }); }
  if (!isBrand(b.brand) || !b.name || !b.company) return Response.json({ error: 'Missing fields' }, { status: 400 });
  const e = {
    brand: b.brand,
    name: clip(b.name, 120),
    company: clip(b.company, 160),
    phone: clip(b.phone, 40),
    businessType: clip(b.businessType, 80),
    emirate: clip(b.emirate, 40),
    products: Array.isArray(b.products) ? b.products.slice(0, 30).map((p) => clip(p, 80)) : [],
    volume: clip(b.volume, 60),
    notes: clip(b.notes, 2000),
    createdAt: new Date().toISOString(),
  };
  try { await saveEnquiry(e); } catch (err) { console.error(err); }
  return Response.json({ ok: true });
}
