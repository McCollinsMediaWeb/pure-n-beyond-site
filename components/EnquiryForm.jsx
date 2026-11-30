'use client';
import { useState } from 'react';

const EMIRATES = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain'];

export default function EnquiryForm({ brand, brandName, whatsapp, section }) {
  const unit = section.volumeUnit || 'cartons';
  const types = section.businessTypes?.length ? section.businessTypes : ['Retailer', 'Distributor', 'Other'];
  const volumes = [`Under 10 ${unit}`, `10 to 50 ${unit}`, `50 to 200 ${unit}`, `More than 200 ${unit}`, 'Not sure yet'];
  const [f, setF] = useState({ name: '', company: '', phone: '', businessType: types[0], emirate: EMIRATES[0], products: [], volume: volumes[0], notes: '' });
  const [msg, setMsg] = useState({ text: '', err: false });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const toggle = (p) => setF({ ...f, products: f.products.includes(p) ? f.products.filter((x) => x !== p) : [...f.products, p] });

  const text = () =>
    `Hi, I would like trade pricing on ${brandName}.\n\nName: ${f.name}\nCompany: ${f.company}` +
    (f.phone ? `\nPhone: ${f.phone}` : '') +
    `\nBusiness type: ${f.businessType}\nEmirate: ${f.emirate}\nProducts: ${f.products.join(', ') || 'Not specified'}\nMonthly volume: ${f.volume}` +
    (f.notes ? `\nNotes: ${f.notes}` : '');

  const valid = () => {
    if (!f.name.trim() || !f.company.trim()) {
      setMsg({ text: 'Please add your name and company.', err: true });
      return false;
    }
    return true;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!valid()) return;
    // Save the enquiry to the admin inbox, then open WhatsApp with it filled in.
    try {
      fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, brand }),
        keepalive: true,
      }).catch(() => {});
    } catch {}
    if (whatsapp) {
      const a = document.createElement('a');
      a.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(text())}`;
      a.target = '_blank';
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
    setMsg({ text: section.successText || 'Thank you. We will be in touch.', err: false });
  };

  const copy = async () => {
    if (!valid()) return;
    try {
      await navigator.clipboard.writeText(text());
      setMsg({ text: 'Enquiry copied.', err: false });
    } catch {
      setMsg({ text: 'Copy is blocked here. Use the send button instead.', err: true });
    }
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="row2">
        <label>Your name<input value={f.name} onChange={set('name')} autoComplete="name" /></label>
        <label>Company<input value={f.company} onChange={set('company')} autoComplete="organization" /></label>
      </div>
      <div className="row2">
        <label>Phone (optional)<input value={f.phone} onChange={set('phone')} autoComplete="tel" inputMode="tel" /></label>
        <label>Business type<select value={f.businessType} onChange={set('businessType')}>{types.map((t) => <option key={t}>{t}</option>)}</select></label>
      </div>
      <div className="row2">
        <label>Emirate<select value={f.emirate} onChange={set('emirate')}>{EMIRATES.map((t) => <option key={t}>{t}</option>)}</select></label>
        <label>Estimated monthly volume<select value={f.volume} onChange={set('volume')}>{volumes.map((t) => <option key={t}>{t}</option>)}</select></label>
      </div>
      {section.productOptions?.length ? (
        <fieldset>
          <legend>Products you are interested in</legend>
          <div className="chks">
            {section.productOptions.map((p) => (
              <label className="chk" key={p}>
                <input type="checkbox" checked={f.products.includes(p)} onChange={() => toggle(p)} />
                <span>{p}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
      <label>Anything else<textarea value={f.notes} onChange={set('notes')} placeholder="Products, sizes, delivery frequency" /></label>
      <div className="fa">
        <button className="btn btn-a" type="submit">{section.buttonLabel || 'Send enquiry'}</button>
        <button className="btn btn-o" type="button" onClick={copy}>Copy enquiry</button>
        <span className={`msg ${msg.err ? 'err' : ''}`} aria-live="polite">{msg.text}</span>
      </div>
    </form>
  );
}
