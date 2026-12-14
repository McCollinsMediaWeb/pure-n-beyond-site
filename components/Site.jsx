import EnquiryForm from './EnquiryForm';
import Parallax from './Parallax';

const yes = (v, d = true) => (v === undefined || v === '' ? d : v === 'yes' || v === true);

function fontHref(font) {
  const f = encodeURIComponent(font || 'Inter').replace(/%20/g, '+');
  return `https://fonts.googleapis.com/css2?family=${f}:wght@400;500;600;700&family=Tajawal:wght@500;700&display=swap`;
}

function Head({ s }) {
  if (!s.title && !s.subtitle) return null;
  return (
    <div className={`head ${s.align === 'center' ? 'center' : ''}`}>
      {s.title ? <h2>{s.title}</h2> : null}
      {s.subtitle ? <p className="sub">{s.subtitle}</p> : null}
    </div>
  );
}

function Hero({ s, site, enquiryId }) {
  const imgs = (s.images || []).filter((i) => i && i.src);
  const hasBanner = s.layout !== 'text-only' && Boolean(s.bannerDesktop || s.bannerMobile);
  const showImgs = s.layout !== 'text-only' && !hasBanner && imgs.length > 0;
  const desktopSrc = s.bannerDesktop || s.bannerMobile;
  const mobileSrc = s.bannerMobile || s.bannerDesktop;
  return (
    <div className={`wrap hero hero-${s.layout || 'text-left'}${hasBanner ? ' hero-has-banner' : ''}`}>
      <div className="ht">
        {s.tagline ? <p className="tag">{s.tagline}</p> : null}
        <h1>{s.title}</h1>
        {s.arabic ? <p className="ar" lang="ar" dir="rtl">{s.arabic}</p> : null}
        {s.lede ? <p className="sub lede">{s.lede}</p> : null}
        <div className="btns">
          {s.primaryLabel ? <a className="btn btn-a" href={`#${enquiryId}`}>{s.primaryLabel}</a> : null}
          {s.secondaryLabel ? (
            <a className="btn btn-o" href={s.secondaryLink || site.amazonStore || '#'} target="_blank" rel="noopener">{s.secondaryLabel}</a>
          ) : null}
        </div>
      </div>
      {hasBanner ? (
        <div className="hero-banner">
          <picture>
            {s.bannerMobile && s.bannerDesktop ? (
              <source media="(max-width: 899px)" srcSet={mobileSrc} />
            ) : null}
            <img src={desktopSrc} alt={s.title || site.name || ''} />
          </picture>
        </div>
      ) : showImgs ? (
        <div className="shelf" style={{ height: `clamp(240px, 36vw, ${Number(s.imageHeight) || 440}px)` }}>
          {imgs.map((im, i) => (
            <div className="hs" key={i} style={{ height: `${Number(im.height) || 80}%` }}>
              <img src={im.src} alt="" data-depth={(-0.03 - (i % 3) * 0.02).toFixed(2)} />
              <i />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Facts({ s }) {
  return (
    <div className="wrap">
      <div className={`facts facts-${s.layout || 'row'}`}>
        {(s.items || []).map((f, i) => (
          <div key={i}><b>{f.value}</b><span>{f.label}</span></div>
        ))}
      </div>
    </div>
  );
}

function Categories({ s }) {
  return (
    <div className="wrap">
      <Head s={s} />
      <div className={`cg cg-${s.layout || 'cards'}`}>
        {(s.items || []).map((c, i) => {
          const inner = (
            <>
              {s.layout !== 'text' ? (c.image ? <img src={c.image} alt={c.name || ''} loading="lazy" /> : <span className="ph" aria-hidden="true">{(c.name || '').slice(0, 1)}</span>) : null}
              <div><b>{c.name}</b>{c.desc ? <span>{c.desc}</span> : null}</div>
            </>
          );
          return c.link ? (
            <a className="cat" key={i} href={c.link} target="_blank" rel="noopener">{inner}</a>
          ) : (
            <div className="cat" key={i}>{inner}</div>
          );
        })}
      </div>
    </div>
  );
}

function Products({ s }) {
  return (
    <div className="wrap">
      <Head s={s} />
      <div className={`rg card-${s.cardStyle || 'plain'}`} style={{ '--cols': s.layout || '4' }}>
        {(s.items || []).map((p, i) => (
          <a className="card" key={i} href={p.link || '#'} target={p.link ? '_blank' : undefined} rel="noopener">
            <div className="shot">{p.image ? <img src={p.image} alt={p.name} loading="lazy" /> : null}<i /></div>
            {p.code ? <small className="code">{p.code}</small> : null}
            <b>{p.name}</b>
            {p.size ? <span>{p.size}</span> : null}
            {p.link && s.linkLabel ? <em>{s.linkLabel}</em> : null}
          </a>
        ))}
      </div>
      {s.note ? <p className="note">{s.note}</p> : null}
    </div>
  );
}

function Lists({ s }) {
  const L = (items) => (
    <ul className="ls">
      {(items || []).map((it, i) => (
        <li key={i}><b>{it.title}</b>{it.text ? <span>{it.text}</span> : null}</li>
      ))}
    </ul>
  );
  return (
    <div className="wrap">
      <Head s={s} />
      <div className={`lists lists-${s.layout || 'two-column'}`}>
        <div>{s.leftTitle ? <h3>{s.leftTitle}</h3> : null}{L(s.leftItems)}</div>
        <div>{s.rightTitle ? <h3>{s.rightTitle}</h3> : null}{L(s.rightItems)}</div>
      </div>
    </div>
  );
}

function Text({ s }) {
  const paras = String(s.body || '').split(/\n\s*\n/).filter((p) => p.trim());
  const side = s.layout !== 'single' && (s.side || []).length > 0;
  return (
    <div className="wrap">
      <Head s={{ ...s, subtitle: '' }} />
      <div className={`txt ${side ? 'txt-side' : ''}`}>
        <div className="prose">{paras.map((p, i) => <p key={i}>{p}</p>)}</div>
        {side ? (
          <dl className="side">
            {s.side.map((r, i) => (<div key={i}><dt>{r.label}</dt><dd>{r.value}</dd></div>))}
          </dl>
        ) : null}
      </div>
    </div>
  );
}

function Table({ s }) {
  return (
    <div className="wrap">
      <Head s={s} />
      <div className="tbl">
        {(s.rows || []).map((r, i) => (
          <div className="tr" key={i}>
            <span className="tc">{r.code}</span>
            <span className="tn">{r.name}</span>
            <span className="tv">{r.variant}</span>
            <span className="ts">{r.size}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Cta({ s, site }) {
  return (
    <div className="wrap">
      <div className={`cta cta-${s.layout || 'boxed'}`}>
        <div>{s.title ? <h2>{s.title}</h2> : null}{s.subtitle ? <p className="sub">{s.subtitle}</p> : null}</div>
        {s.buttonLabel ? (
          <a className="btn btn-a" href={s.buttonLink || site.amazonStore || '#'} target="_blank" rel="noopener">{s.buttonLabel}</a>
        ) : null}
      </div>
    </div>
  );
}

function Enquiry({ s, site }) {
  return (
    <div className={`wrap enq enq-${s.layout || 'split'}`}>
      <div>
        <h2>{s.title}</h2>
        {s.subtitle ? <p className="sub">{s.subtitle}</p> : null}
        <div className="contact">
          {site.contact?.whatsappDisplay ? <div><b>WhatsApp</b><span>{site.contact.whatsappDisplay}</span></div> : null}
          {site.contact?.email ? <div><b>Email</b><span>{site.contact.email}</span></div> : null}
          {site.contact?.deliveryNote ? <div><b>Delivery</b><span>{site.contact.deliveryNote}</span></div> : null}
        </div>
      </div>
      <EnquiryForm brand={site.brand} brandName={site.name} whatsapp={site.contact?.whatsapp} section={s} />
    </div>
  );
}

const RENDER = { hero: Hero, facts: Facts, categories: Categories, products: Products, lists: Lists, text: Text, table: Table, cta: Cta, enquiry: Enquiry };

export default function Site({ site, preview = false }) {
  const t = site.theme || {};
  const style = {
    '--a': t.accent, '--a2': t.accentDark, '--tint': t.tint, '--ink': t.ink, '--body': t.body,
    '--f': `'${t.font || 'Inter'}', system-ui, sans-serif`, '--hw': t.headingWeight || 700,
    '--r': `${Number(t.radius ?? 18)}px`,
    '--btnr': t.buttonShape === 'square' ? '3px' : t.buttonShape === 'rounded' ? '10px' : '999px',
    '--max': `${Number(t.maxWidth) || 1200}px`,
  };
  const sections = (site.sections || []).filter((s) => s.visible !== false);
  const enq = sections.find((s) => s.type === 'enquiry');
  const enquiryId = enq ? enq.anchor || enq.id : 'enquiry';
  const menu = sections.filter((s) => yes(s.inMenu, false) && s.anchor);
  const nav = site.nav || {};
  return (
    <div className="site" style={style}>
      <link rel="stylesheet" href={fontHref(t.font)} />
      {yes(nav.show) ? (
        <nav className={`nav ${yes(nav.sticky) ? 'sticky' : ''}`}>
          <div className="wrap nv">
            <a href="#top" aria-label={site.name}>
              {site.logo ? <img src={site.logo} alt={site.name} style={{ height: `${site.logoHeight || 36}px` }} /> : <b className="wordmark">{site.name}</b>}
            </a>
            <div className="nl">
              {menu.map((m) => (<a key={m.id} href={`#${m.anchor}`}>{m.menuLabel || m.title || m.anchor}</a>))}
              {nav.amazonLabel && site.amazonStore ? <a href={site.amazonStore} target="_blank" rel="noopener">{nav.amazonLabel}</a> : null}
              {nav.cta ? <a className="btn btn-a" href={`#${enquiryId}`}>{nav.cta}</a> : null}
            </div>
          </div>
        </nav>
      ) : null}
      <main id="top">
        {sections.map((s) => {
          const C = RENDER[s.type];
          if (!C) return null;
          const isHeroBanner = s.type === 'hero' && s.layout !== 'text-only' && Boolean(s.bannerDesktop || s.bannerMobile);
          return (
            <section key={s.id} id={s.anchor || s.id} className={`band t-${s.type} bg-${s.background || 'white'} pad-${s.padding || 'normal'}${isHeroBanner ? ' hero-banner-band' : ''}`}>
              <C s={s} site={site} enquiryId={enquiryId} />
            </section>
          );
        })}
      </main>
      <footer className="foot">
        <div className="wrap ft">
          {site.logo ? <img src={site.logo} alt={site.name} style={{ height: `${Math.max(20, (site.logoHeight || 36) - 6)}px` }} /> : <b>{site.name}</b>}
          {site.footer?.text ? <span>{site.footer.text}</span> : null}
          {yes(site.footer?.showAmazon) && site.amazonStore ? <a href={site.amazonStore} target="_blank" rel="noopener">Amazon.ae store</a> : null}
          {site.contact?.whatsappDisplay ? <span>WhatsApp {site.contact.whatsappDisplay}</span> : null}
        </div>
      </footer>
      {!preview ? <Parallax /> : null}
    </div>
  );
}
