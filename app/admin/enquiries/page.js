'use client';
import { useEffect, useState } from 'react';
import { useAdmin, Login } from '@/components/admin/useAdmin';

const COLS = ['createdAt', 'brand', 'name', 'company', 'phone', 'businessType', 'emirate', 'products', 'volume', 'notes'];
const HEAD = ['Date', 'Brand', 'Name', 'Company', 'Phone', 'Business type', 'Emirate', 'Products', 'Volume', 'Notes'];

export default function Enquiries() {
  const { loading, ok, me, reload } = useAdmin();
  const [brand, setBrand] = useState('');
  const [rows, setRows] = useState(null);

  useEffect(() => {
    setBrand(new URLSearchParams(window.location.search).get('brand') || '');
  }, []);
  useEffect(() => {
    if (!ok) return;
    setRows(null);
    fetch(`/api/admin/enquiries?brand=${brand}`, { cache: 'no-store' }).then((r) => r.json()).then((j) => setRows(Array.isArray(j) ? j : []));
  }, [ok, brand]);

  if (loading) return <div className="adm pad">Loading…</div>;
  if (!ok) return <Login onDone={reload} />;

  const cell = (r, k) => (k === 'products' ? (r.products || []).join(', ') : k === 'createdAt' ? new Date(r.createdAt).toLocaleString() : r[k] || '');
  const csv = () => {
    const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const body = [HEAD.map(esc).join(','), ...(rows || []).map((r) => COLS.map((k) => esc(cell(r, k))).join(','))].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/csv' }));
    a.download = `enquiries${brand ? '-' + brand : ''}.csv`;
    a.click();
  };
  const remove = async (id) => {
    if (!window.confirm('Delete this enquiry permanently?')) return;
    await fetch('/api/admin/enquiries', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
    setRows(rows.filter((r) => r.id !== id));
  };

  return (
    <div className="adm">
      <header className="top">
        <div className="row"><a className="b b-g" href="/admin">← All sites</a><b>Enquiries</b></div>
        <div className="row">
          <select value={brand} onChange={(e) => setBrand(e.target.value)}>
            <option value="">All brands</option>
            {me.brands.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
          </select>
          <button className="b b-p" onClick={csv} disabled={!rows?.length}>Download CSV</button>
        </div>
      </header>
      <div className="pad">
        {rows === null ? <p>Loading…</p> : rows.length === 0 ? <p className="hint">No enquiries yet.</p> : (
          <div className="tablewrap">
            <table>
              <thead><tr>{HEAD.map((h) => <th key={h}>{h}</th>)}<th /></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    {COLS.map((k) => <td key={k}>{cell(r, k)}</td>)}
                    <td><button className="b b-g" onClick={() => remove(r.id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
