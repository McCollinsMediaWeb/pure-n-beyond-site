import crypto from 'crypto';
import { cookies } from 'next/headers';

const COOKIE = 'bs_admin';
const secret = () => process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || '';

function sign(v) {
  return crypto.createHmac('sha256', secret()).update(v).digest('hex');
}

export function checkPassword(pw) {
  const real = process.env.ADMIN_PASSWORD || '';
  if (!real) return false;
  const a = Buffer.from(String(pw));
  const b = Buffer.from(real);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function setSession() {
  const exp = String(Date.now() + 1000 * 60 * 60 * 24 * 7);
  cookies().set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export function clearSession() {
  cookies().delete(COOKIE);
}

export function isAdmin() {
  const v = cookies().get(COOKIE)?.value;
  if (!v || !secret()) return false;
  const [exp, sig] = v.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const good = sign(exp);
  return sig.length === good.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good));
}

export function unauthorized() {
  return Response.json({ error: 'Not signed in' }, { status: 401 });
}
