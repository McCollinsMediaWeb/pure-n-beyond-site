import { isAdmin, unauthorized } from '@/lib/auth';
import { BRANDS, SEEDS } from '@/lib/brands';
import { hasBlob } from '@/lib/store';
export const dynamic = 'force-dynamic';
export async function GET() {
  if (!isAdmin()) return unauthorized();
  return Response.json({ ok: true, storage: hasBlob(), brands: BRANDS.map((b) => ({ slug: b, name: SEEDS[b].name })) });
}
