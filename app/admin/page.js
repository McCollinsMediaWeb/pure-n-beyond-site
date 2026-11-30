'use client';
import { useAdmin, Login } from '@/components/admin/useAdmin';

export default function AdminHome() {
  const { loading, ok, me, reload } = useAdmin();
  if (loading) return <div className="adm pad">Loading…</div>;
  if (!ok) return <Login onDone={reload} />;
  const logout = async () => { await fetch('/api/admin/logout', { method: 'POST' }); reload(); };
  return (
    <div className="adm">
      <header className="top">
        <b>Brand sites admin</b>
        <div className="row">
          <a className="b b-g" href="/admin/enquiries">Enquiries</a>
          <button className="b b-g" onClick={logout}>Sign out</button>
        </div>
      </header>
      <div className="pad">
        {!me.storage ? (
          <div className="warn">Storage is not connected yet, so changes cannot be saved. In Vercel, open this project, go to Storage, create a Blob store and connect it, then redeploy.</div>
        ) : null}
        <h1>Websites</h1>
        <div className="grid">
          {me.brands.map((b) => (
            <div className="card" key={b.slug}>
              <h2>{b.name}</h2>
              <div className="row">
                <a className="b b-p" href={`/admin/${b.slug}`}>Edit site</a>
                <a className="b b-g" href="/" target="_blank" rel="noopener">View live</a>
                <a className="b b-g" href={`/admin/enquiries?brand=${b.slug}`}>Enquiries</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
