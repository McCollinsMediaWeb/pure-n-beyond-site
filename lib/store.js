import { put, list, del } from '@vercel/blob';
import { unstable_noStore as noStore, revalidateTag } from 'next/cache';
import { SEEDS } from './brands';

export const hasBlob = () => !!process.env.BLOB_READ_WRITE_TOKEN;
const KEEP_VERSIONS = 30;

async function listAll(prefix) {
  noStore();
  let cursor;
  const out = [];
  do {
    const r = await list({ prefix, cursor, limit: 1000 });
    out.push(...r.blobs);
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  return out.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt) || (b.pathname || '').localeCompare(a.pathname || ''));
}

// Each save is written as a new file (sites/<brand>/<timestamp>.json).
// The newest file is the live site; older files are the version history.
export async function getSite(brand) {
  noStore();
  const seed = SEEDS[brand];
  if (hasBlob()) {
    try {
      const blobs = await listAll(`sites/${brand}/`);
      if (blobs.length) {
        const r = await fetch(blobs[0].url, { cache: 'no-store' });
        if (r.ok) {
          const data = await r.json();
          if ((Number(data?.seedVersion) || 0) >= (Number(seed?.seedVersion) || 0)) return data;
        }
      }
    } catch (e) {
      console.error('getSite failed, using seed', e);
    }
  }
  return structuredClone(seed);
}

export async function getSiteCached(brand) {
  return getSite(brand);
}

export async function saveSite(brand, data) {
  if (!hasBlob()) throw new Error('Storage is not connected. Connect Vercel Blob to this project first.');
  data.seedVersion = Math.max(Number(data.seedVersion) || 0, Number(SEEDS[brand]?.seedVersion) || 0);
  data.updatedAt = new Date().toISOString();
  await put(`sites/${brand}/${Date.now()}.json`, JSON.stringify(data), {
    access: 'public',
    contentType: 'application/json',
    addRandomSuffix: false,
  });
  const blobs = await listAll(`sites/${brand}/`);
  const old = blobs.slice(KEEP_VERSIONS).map((b) => b.url);
  if (old.length) await del(old);
  revalidateTag(`site-${brand}`);
  return data;
}

export async function listVersions(brand) {
  noStore();
  if (!hasBlob()) return [];
  const blobs = await listAll(`sites/${brand}/`);
  return blobs.map((b) => ({ url: b.url, uploadedAt: b.uploadedAt, size: b.size }));
}

export async function readVersion(url) {
  noStore();
  const r = await fetch(url, { cache: 'no-store' });
  if (!r.ok) throw new Error('Version not found');
  return r.json();
}

export async function uploadImage(file, brand) {
  if (!hasBlob()) throw new Error('Storage is not connected. Connect Vercel Blob to this project first.');
  const safe = (file.name || 'image').toLowerCase().replace(/[^a-z0-9.\-]+/g, '-');
  const b = await put(`uploads/${brand}/${safe}`, file, { access: 'public', addRandomSuffix: true });
  return b.url;
}

export async function saveEnquiry(e) {
  if (!hasBlob()) return null;
  const b = await put(`enquiries/${e.brand}/${Date.now()}.json`, JSON.stringify(e), {
    access: 'public',
    contentType: 'application/json',
    addRandomSuffix: true,
  });
  return b.url;
}

export async function listEnquiries(brand) {
  noStore();
  if (!hasBlob()) return [];
  const blobs = await listAll(brand ? `enquiries/${brand}/` : 'enquiries/');
  const top = blobs.slice(0, 300);
  const rows = await Promise.all(
    top.map(async (b) => {
      try {
        const r = await fetch(b.url, { cache: 'no-store' });
        const j = await r.json();
        return { ...j, id: b.url };
      } catch {
        return null;
      }
    })
  );
  return rows.filter(Boolean);
}

export async function deleteEnquiry(url) {
  if (!url.includes('/enquiries/')) throw new Error('Not an enquiry');
  await del(url);
}
