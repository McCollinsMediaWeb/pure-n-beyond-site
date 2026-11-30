import { isAdmin, unauthorized } from '@/lib/auth';
import { listEnquiries, deleteEnquiry } from '@/lib/store';
export const dynamic = 'force-dynamic';

export async function GET(req) {
  if (!isAdmin()) return unauthorized();
  const brand = new URL(req.url).searchParams.get('brand') || '';
  return Response.json(await listEnquiries(brand));
}

export async function DELETE(req) {
  if (!isAdmin()) return unauthorized();
  const { id } = await req.json().catch(() => ({}));
  try { await deleteEnquiry(id || ''); return Response.json({ ok: true }); }
  catch (e) { return Response.json({ error: e.message }, { status: 400 }); }
}
