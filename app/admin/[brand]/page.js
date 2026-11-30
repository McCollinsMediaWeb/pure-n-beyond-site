'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useAdmin, Login } from '@/components/admin/useAdmin';
import { Field, FieldGroup } from '@/components/admin/Fields';
import { SECTION_TYPES, SITE_FIELDS, COMMON, newSection } from '@/lib/schema';

export default function Editor({ params }) {
  const brand = params.brand;
  const { loading, ok, reload } = useAdmin();
  const [site, setSite] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [status, setStatus] = useState('');
  const [tab, setTab] = useState('sections');
  const [open, setOpen] = useState(null);
  const [device, setDevice] = useState('desktop');
  const [versions, setVersions] = useState([]);
  const [addType, setAddType] = useState('products');
  const frame = useRef(null);
  const ready = useRef(false);

  const load = useCallback(async () => {
    const r = await fetch(`/api/admin/site/${brand}`, { cache: 'no-store' });
    if (r.ok) { setSite(await r.json()); setDirty(false); }
    else setStatus('Could not load this site.');
  }, [brand]);

  useEffect(() => { if (ok) load(); }, [ok, load]);

  // Push every change to the live preview frame.
  useEffect(() => {
    const send = () => frame.current?.contentWindow?.postMessage({ type: 'site', site }, window.location.origin);
    if (site && ready.current) { const t = setTimeout(send, 120); return () => clearTimeout(t); }
  }, [site]);

  useEffect(() => {
    const on = (e) => {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type === 'ready') {
        ready.current = true;
        frame.current?.contentWindow?.postMessage({ type: 'site', site: siteRef.current }, window.location.origin);
      }
    };
    window.addEventListener('message', on);
    return () => window.removeEventListener('message', on);
  }, []);
  const siteRef = useRef(site);
  siteRef.current = site;

  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  if (loading) return <div className="adm pad">Loading…</div>;
  if (!ok) return <Login onDone={reload} />;
  if (!site) return <div className="adm pad">{status || 'Loading site…'}</div>;

  const change = (next) => { setSite(next); setDirty(true); setStatus(''); };
  const setSection = (i, s) => change({ ...site, sections: site.sections.map((x, j) => (j === i ? s : x)) });
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= site.sections.length) return;
    const n = [...site.sections];
    [n[i], n[j]] = [n[j], n[i]];
    change({ ...site, sections: n });
  };
  const remove = (i) => {
    if (!window.confirm('Delete this section? You can undo by not saving, or restore an earlier version.')) return;
    change({ ...site, sections: site.sections.filter((_, j) => j !== i) });
  };
  const duplicate = (i) => {
    const c = structuredClone(site.sections[i]);
    c.id = `${c.type}-${Math.random().toString(36).slice(2, 7)}`;
    if (c.anchor) c.anchor = `${c.anchor}-2`;
    change({ ...site, sections: [...site.sections.slice(0, i + 1), c, ...site.sections.slice(i + 1)] });
  };
  const add = () => {
    const s = newSection(addType);
    change({ ...site, sections: [...site.sections, s] });
    setOpen(s.id);
  };
  const save = async () => {
    setStatus('Publishing…');
    const r = await fetch(`/api/admin/site/${brand}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(site) });
    const j = await r.json();
    if (r.ok) { setSite(j); setDirty(false); setStatus('Published. The live site updates within a few seconds.'); }
    else setStatus(j.error || 'Could not save');
  };
  const loadVersions = async () => {
    setTab('versions');
    const r = await fetch(`/api/admin/versions/${brand}`, { cache: 'no-store' });
    setVersions(r.ok ? await r.json() : []);
  };
  const openVersion = async (url) => {
    const r = await fetch(`/api/admin/versions/${brand}?url=${encodeURIComponent(url)}`);
    if (r.ok) { change(await r.json()); setStatus('Earlier version loaded. Click Publish to make it live.'); }
  };
  const resetOriginal = async () => {
    if (!window.confirm('Load the original launch version of this site? It goes live only when you click Publish.')) return;
    const r = await fetch(`/api/admin/site/${brand}?original=1`);
    if (r.ok) { change(await r.json()); setStatus('Original version loaded. Click Publish to make it live.'); }
  };
  const scrollTo = (s) => frame.current?.contentWindow?.postMessage({ type: 'scroll', id: s.anchor || s.id }, window.location.origin);

  return (
    <div className="adm ed">
      <header className="top">
        <div className="row">
          <a className="b b-g" href="/admin">← All sites</a>
          <b>{site.name}</b>
          {dirty ? <span className="pill">Unsaved changes</span> : null}
        </div>
        <div className="row">
          <span className="status">{status}</span>
          <div className="seg">
            <button className={device === 'desktop' ? 'on' : ''} onClick={() => setDevice('desktop')}>Desktop</button>
            <button className={device === 'mobile' ? 'on' : ''} onClick={() => setDevice('mobile')}>Mobile</button>
          </div>
          <a className="b b-g" href="/" target="_blank" rel="noopener">View live</a>
          <button className="b b-g" onClick={() => { if (!dirty || window.confirm('Discard unsaved changes?')) load(); }}>Discard</button>
          <button className="b b-p" onClick={save} disabled={!dirty}>Publish</button>
        </div>
      </header>
      <div className="split">
        <aside className="panel">
          <div className="tabs">
            <button className={tab === 'sections' ? 'on' : ''} onClick={() => setTab('sections')}>Sections</button>
            <button className={tab === 'brand' ? 'on' : ''} onClick={() => setTab('brand')}>Brand and theme</button>
            <button className={tab === 'settings' ? 'on' : ''} onClick={() => setTab('settings')}>Menu, footer, SEO</button>
            <button className={tab === 'versions' ? 'on' : ''} onClick={loadVersions}>History</button>
          </div>

          {tab === 'sections' ? (
            <div className="secs">
              {site.sections.map((s, i) => {
                const def = SECTION_TYPES[s.type];
                if (!def) return null;
                const isOpen = open === s.id;
                return (
                  <div className={`sec ${isOpen ? 'open' : ''} ${s.visible === false ? 'hidden' : ''}`} key={s.id}>
                    <div className="sec-h">
                      <button className="sec-t" onClick={() => { setOpen(isOpen ? null : s.id); scrollTo(s); }}>
                        <small>{def.label}</small>
                        <span>{s.title || s.tagline || s.leftTitle || def.label}</span>
                      </button>
                      <div className="li-a">
                        <button title={s.visible === false ? 'Show' : 'Hide'} onClick={() => setSection(i, { ...s, visible: s.visible === false })}>{s.visible === false ? '◌' : '●'}</button>
                        <button title="Move up" onClick={() => move(i, -1)}>↑</button>
                        <button title="Move down" onClick={() => move(i, 1)}>↓</button>
                        <button title="Duplicate" onClick={() => duplicate(i)}>⧉</button>
                        <button title="Delete" onClick={() => remove(i)}>✕</button>
                      </div>
                    </div>
                    {isOpen ? (
                      <div className="sec-b">
                        <Field f={{ key: 'layout', label: 'Layout', type: 'select', options: def.layouts }} value={s.layout} onChange={(v) => setSection(i, { ...s, layout: v })} />
                        <FieldGroup fields={def.fields} obj={s} brand={brand} onChange={(v) => setSection(i, v)} />
                        <details className="more">
                          <summary>Section style and menu</summary>
                          <FieldGroup fields={COMMON} obj={s} brand={brand} onChange={(v) => setSection(i, v)} />
                        </details>
                      </div>
                    ) : null}
                  </div>
                );
              })}
              <div className="addsec">
                <select value={addType} onChange={(e) => setAddType(e.target.value)}>
                  {Object.entries(SECTION_TYPES).map(([k, d]) => <option key={k} value={k}>{d.label}</option>)}
                </select>
                <button className="b b-s" onClick={add}>+ Add section</button>
              </div>
            </div>
          ) : null}

          {tab === 'brand' ? (
            <div className="grp">
              <h3>Brand</h3>
              <FieldGroup fields={SITE_FIELDS.brandFields} obj={site} brand={brand} onChange={change} />
              <h3>Theme</h3>
              <FieldGroup fields={SITE_FIELDS.theme} obj={site.theme} brand={brand} onChange={(v) => change({ ...site, theme: v })} />
              <h3>Contact</h3>
              <FieldGroup fields={SITE_FIELDS.contact} obj={site.contact} brand={brand} onChange={(v) => change({ ...site, contact: v })} />
            </div>
          ) : null}

          {tab === 'settings' ? (
            <div className="grp">
              <h3>Top menu</h3>
              <p className="hint">Sections appear in the menu when “Show in top menu” is Yes in that section's style settings.</p>
              <FieldGroup fields={SITE_FIELDS.nav} obj={site.nav} brand={brand} onChange={(v) => change({ ...site, nav: v })} />
              <h3>Footer</h3>
              <FieldGroup fields={SITE_FIELDS.footer} obj={site.footer} brand={brand} onChange={(v) => change({ ...site, footer: v })} />
              <h3>Search and sharing</h3>
              <FieldGroup fields={SITE_FIELDS.seo} obj={site.seo} brand={brand} onChange={(v) => change({ ...site, seo: v })} />
            </div>
          ) : null}

          {tab === 'versions' ? (
            <div className="grp">
              <h3>Published versions</h3>
              <p className="hint">The last 30 published versions are kept. Opening one loads it into the editor; it goes live when you click Publish.</p>
              {versions.length === 0 ? <p className="hint">No saved versions yet.</p> : null}
              {versions.map((v, i) => (
                <div className="ver" key={v.url}>
                  <span>{new Date(v.uploadedAt).toLocaleString()}{i === 0 ? ' (live)' : ''}</span>
                  <button className="b b-g" onClick={() => openVersion(v.url)}>Open</button>
                </div>
              ))}
              <button className="b b-g" onClick={resetOriginal} style={{ marginTop: 16 }}>Load original launch version</button>
            </div>
          ) : null}
        </aside>
        <div className="stage">
          <iframe ref={frame} src="/admin/preview" title="Preview" className={`pv pv-${device}`} />
        </div>
      </div>
    </div>
  );
}
