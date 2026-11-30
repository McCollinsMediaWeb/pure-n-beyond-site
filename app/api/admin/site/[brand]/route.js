import { isAdmin, unauthorized } from '@/lib/auth';
import { isBrand, SEEDS } from '@/lib/brands';
import { getSite, saveSite } from '@/lib/store';
import { revalidatePath } from 'next/cache';
export const dynamic = 'force-dynamic';

export async function GET(req, { params }) {
  if (!isAdmin()) return unauthorized();
  if (!isBrand(params.brand)) return Response.json({ error: 'Unknown brand' }, { status: 404 });
  const url = new URL(req.url);
  if (url.searchParams.get('original') === '1') return Response.json(SEEDS[params.brand]);
  return Response.json(await getSite(params.brand));
}

export async function PUT(req, { params }) {
  if (!isAdmin()) return unauthorized();
  if (!isBrand(params.brand)) return Response.json({ error: 'Unknown brand' }, { status: 404 });
  const data = await req.json();
  if (!data || !Array.isArray(data.sections)) return Response.json({ error: 'Invalid site data' }, { status: 400 });
  data.brand = params.brand;
  try {
    const saved = await saveSite(params.brand, data);
    revalidatePath(`/s/${params.brand}`);
    revalidatePath('/');
    return Response.json(saved);
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
