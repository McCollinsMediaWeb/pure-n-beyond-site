'use client';
import { useEffect, useState } from 'react';

export function useAdmin() {
  const [state, setState] = useState({ loading: true, ok: false, me: null });
  const load = async () => {
    const r = await fetch('/api/admin/me', { cache: 'no-store' });
    if (r.ok) setState({ loading: false, ok: true, me: await r.json() });
    else setState({ loading: false, ok: false, me: null });
  };
  useEffect(() => { load(); }, []);
  return { ...state, reload: load };
}

export function Login({ onDone }) {
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const go = async (e) => {
    e.preventDefault();
    setErr('');
    const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: pw }) });
    if (r.ok) onDone();
    else setErr((await r.json()).error || 'Could not sign in');
  };
  return (
    <div className="adm login">
      <form onSubmit={go} className="card">
        <h1>Admin sign in</h1>
        <label className="fld"><span className="lab">Password</span>
          <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus /></label>
        {err ? <p className="err">{err}</p> : null}
        <button className="b b-p" type="submit">Sign in</button>
      </form>
    </div>
  );
}
