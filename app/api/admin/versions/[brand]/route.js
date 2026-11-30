import { isAdmin, unauthorized } from '@/lib/auth';
import { isBrand } from '@/lib/brands';
import { listVersions, readVersion } from '@/lib/store';
export const dynamic = 'force-dynamic';

export async function GET(req, { params }) {
  if (!isAdmin()) return unauthorized();
  if (!isBrand(params.brand)) return Response.json({ error: 'Unknown brand' }, { status: 404 });
  const url = new URL(req.url).searchParams.get('url');
  if (url) {
    if (!url.includes(`/sites/${params.brand}/`)) return Response.json({ error: 'Bad version' }, { status: 400 });
    return Response.json(await readVersion(url));
  }
  return Response.json(await listVersions(params.brand));
}
