import { checkPassword, setSession } from '@/lib/auth';

export async function POST(req) {
  const { password } = await req.json().catch(() => ({}));
  if (!process.env.ADMIN_PASSWORD) return Response.json({ error: 'ADMIN_PASSWORD is not set in Vercel yet.' }, { status: 500 });
  if (!checkPassword(password || '')) return Response.json({ error: 'Wrong password' }, { status: 401 });
  setSession();
  return Response.json({ ok: true });
}
