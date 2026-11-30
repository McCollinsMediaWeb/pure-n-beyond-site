'use client';
import { useRef, useState } from 'react';

export function ImageField({ value, onChange, brand }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const upload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true); setErr('');
    const fd = new FormData();
    fd.append('file', file);
    fd.append('brand', brand || 'shared');
    try {
      const r = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || 'Upload failed');
      onChange(j.url);
    } catch (x) { setErr(x.message); }
    setBusy(false);
    e.target.value = '';
  };
  return (
    <div className="imgf">
      <div className="thumb">{value ? <img src={value} alt="" /> : <span>No image</span>}</div>
      <div className="imgf-c">
        <input value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder="Image link, or upload" />
        <div className="row">
          <button type="button" className="b b-s" onClick={() => ref.current?.click()} disabled={busy}>{busy ? 'Uploading…' : 'Upload image'}</button>
          {value ? <button type="button" className="b b-g" onClick={() => onChange('')}>Remove</button> : null}
        </div>
        {err ? <p className="err">{err}</p> : null}
        <input ref={ref} type="file" accept="image/*" hidden onChange={upload} />
      </div>
    </div>
  );
}

function ListField({ f, value, onChange, brand }) {
  const items = Array.isArray(value) ? value : [];
  const [open, setOpen] = useState(-1);
  const upd = (i, v) => onChange(items.map((x, j) => (j === i ? v : x)));
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const n = [...items];
    [n[i], n[j]] = [n[j], n[i]];
    onChange(n);
    setOpen(j);
  };
  const add = () => {
    const blank = Object.fromEntries(f.fields.map((x) => [x.key, x.type === 'list' ? [] : '']));
    onChange([...items, blank]);
    setOpen(items.length);
  };
  const title = (it, i) => it?.name || it?.title || it?.value || it?.label || it?.code || `${f.itemLabel || 'Item'} ${i + 1}`;
  return (
    <div className="list">
      {items.map((it, i) => (
        <div className={`li ${open === i ? 'open' : ''}`} key={i}>
          <div className="li-h">
            <button type="button" className="li-t" onClick={() => setOpen(open === i ? -1 : i)}>
              {it?.image || it?.src ? <img src={it.image || it.src} alt="" /> : null}
              <span>{title(it, i)}</span>
            </button>
            <div className="li-a">
              <button type="button" title="Move up" onClick={() => move(i, -1)}>↑</button>
              <button type="button" title="Move down" onClick={() => move(i, 1)}>↓</button>
              <button type="button" title="Duplicate" onClick={() => onChange([...items.slice(0, i + 1), structuredClone(it), ...items.slice(i + 1)])}>⧉</button>
              <button type="button" title="Delete" onClick={() => onChange(items.filter((_, j) => j !== i))}>✕</button>
            </div>
          </div>
          {open === i ? (
            <div className="li-b">
              {f.fields.map((sf) => (
                <Field key={sf.key} f={sf} value={it?.[sf.key]} brand={brand} onChange={(v) => upd(i, { ...it, [sf.key]: v })} />
              ))}
            </div>
          ) : null}
        </div>
      ))}
      <button type="button" className="b b-g add" onClick={add}>+ Add {(f.itemLabel || 'item').toLowerCase()}</button>
    </div>
  );
}

export function Field({ f, value, onChange, brand }) {
  let input;
  switch (f.type) {
    case 'textarea':
      input = <textarea rows={f.rows || 3} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />;
      break;
    case 'number':
      input = <input type="number" value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))} />;
      break;
    case 'color':
      input = (
        <div className="row">
          <input type="color" value={value || '#000000'} onChange={(e) => onChange(e.target.value)} />
          <input value={value || ''} onChange={(e) => onChange(e.target.value)} />
        </div>
      );
      break;
    case 'select':
      input = (
        <select value={value ?? f.options[0]?.value} onChange={(e) => onChange(e.target.value)}>
          {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      );
      break;
    case 'lines':
      input = (
        <textarea rows={4} value={(Array.isArray(value) ? value : []).join('\n')}
          onChange={(e) => onChange(e.target.value.split('\n').map((s) => s.trimStart()).filter((s, i, a) => s !== '' || i === a.length - 1))} />
      );
      break;
    case 'image':
      input = <ImageField value={value} onChange={onChange} brand={brand} />;
      break;
    case 'list':
      return (
        <div className="fld fld-list">
          <span className="lab">{f.label}</span>
          <ListField f={f} value={value} onChange={onChange} brand={brand} />
        </div>
      );
    default:
      input = <input type={f.type === 'url' ? 'url' : 'text'} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />;
  }
  return (
    <label className="fld">
      <span className="lab">{f.label}</span>
      {input}
    </label>
  );
}

export function FieldGroup({ fields, obj, onChange, brand }) {
  return fields.map((f) => (
    <Field key={f.key} f={f} value={obj?.[f.key]} brand={brand} onChange={(v) => onChange({ ...obj, [f.key]: v })} />
  ));
}
