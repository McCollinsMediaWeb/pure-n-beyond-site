import { isAdmin, unauthorized } from '@/lib/auth';
import { uploadImage } from '@/lib/store';
export const dynamic = 'force-dynamic';

export async function POST(req) {
  if (!isAdmin()) return unauthorized();
  const form = await req.formData();
  const file = form.get('file');
  const brand = String(form.get('brand') || 'shared').replace(/[^a-z0-9-]/g, '');
  if (!file || typeof file === 'string') return Response.json({ error: 'No file' }, { status: 400 });
  if (!/^image\//.test(file.type)) return Response.json({ error: 'Images only' }, { status: 400 });
  if (file.size > 4 * 1024 * 1024) return Response.json({ error: 'Image must be under 4 MB' }, { status: 400 });
  try {
    return Response.json({ url: await uploadImage(file, brand) });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
