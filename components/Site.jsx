import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import EnquiryForm from './EnquiryForm';
import Parallax from './Parallax';

const yes = (v, d = true) => (v === undefined || v === '' ? d : v === 'yes' || v === true);
const isExternal = (u) => /^https?:\/\//i.test(u || '');

function fontHref(font) {
  const f = encodeURIComponent(font || 'Outfit').replace(/%20/g, '+');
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

  let picture = null;
  if (hasBanner) {
    const altText = s.bannerAlt || 'Woman using a Pure n Beyond cotton pad, with cotton buds and cosmetic pads on the counter';
    const { props: mobProps } = getImageProps({
      src: mobileSrc,
      alt: altText,
      width: 1747,
      height: 1536,
      sizes: '100vw',
      unoptimized: true,
      priority: true,
    });
    const mobSrcSet = mobProps.srcSet || mobProps.src;
    const { props: deskProps } = getImageProps({
      src: desktopSrc,
      alt: altText,
      width: 3360,
      height: 1536,
      sizes: '100vw',
      unoptimized: true,
      priority: true,
    });
    picture = (
      <picture>
        {s.bannerMobile && s.bannerDesktop ? (
          <source media="(max-width: 899px)" srcSet={mobSrcSet} />
        ) : null}
        <img {...deskProps} alt={altText} style={undefined} />
      </picture>
    );
  }

  return (
    <div className={`wrap hero hero-${s.layout || 'text-left'}${hasBanner ? ' hero-has-banner' : ''}`}>
      <div className="ht">
        {s.tagline ? <p className="tag">{s.tagline}</p> : null}
        <h1>{s.title}</h1>
        {s.arabic ? <p className="ar" lang="ar" dir="rtl">{s.arabic}</p> : null}
        {s.lede ? <p className="sub lede">{s.lede}</p> : null}
        <div className="btns">
          {s.primaryLabel ? <Link className="btn btn-a" href={`#${enquiryId}`}>{s.primaryLabel}</Link> : null}
          {s.secondaryLabel ? (
            <a className="btn btn-o" href={s.secondaryLink || site.amazonStore || '#'} target="_blank" rel="noopener">{s.secondaryLabel}</a>
          ) : null}
        </div>
      </div>
      {hasBanner ? (
        <div className="hero-banner">{picture}</div>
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
  const isTiles = s.layout === 'tiles' || s.layout === 'cards';
  return (
    <div className="wrap">
      <Head s={s} />
      <div className={`cg cg-${s.layout || 'tiles'}`}>
        {(s.items || []).map((c, i) => {
          const inner = (
            <>
              {s.layout !== 'text' ? (
                c.image ? (
                  <Image
                    src={c.image}
                    alt={c.name || ''}
                    width={isTiles ? 1600 : 120}
                    height={isTiles ? 1200 : 120}
                    unoptimized
                  />
                ) : (
                  <span className="ph" aria-hidden="true">{(c.name || '').slice(0, 1)}</span>
                )
              ) : null}
              <div className="cat-b"><b>{c.name}</b>{c.desc ? <span>{c.desc}</span> : null}</div>
            </>
          );
          if (!c.link) return <div className="cat" key={i}>{inner}</div>;
          return isExternal(c.link) ? (
            <a className="cat" key={i} href={c.link} target="_blank" rel="noopener">{inner}</a>
          ) : (
            <Link className="cat" key={i} href={c.link}>{inner}</Link>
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
          <a className="card" key={i} href={p.link || '#'} target={p.link ? '_blank' : undefined} rel={p.link ? 'noopener' : undefined}>
            <div className="shot">
              {p.image ? (
                <Image
                  src={p.image}
                  alt={p.name || ''}
                  width={600}
                  height={450}
                  unoptimized
                />
              ) : null}
              <i />
            </div>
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

const VALUE_ICONS = {
  cotton: (
    <svg viewBox="0 0 48 48" stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="24" cy="20" r="7" />
      <circle cx="15" cy="25" r="6" />
      <circle cx="33" cy="25" r="6" />
      <circle cx="24" cy="29" r="6" />
      <path d="M24 35v9M19 44h10" />
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 48 48" stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M24 41s-14-8.5-14-19a8 8 0 0 1 14-5 8 8 0 0 1 14 5c0 10.5-14 19-14 19z" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 48 48" stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M24 5l15 6v11c0 10-6.5 17-15 21C15.5 39 9 32 9 22V11z" />
      <path d="M17 24l5 5 9-10" />
    </svg>
  ),
  family: (
    <svg viewBox="0 0 48 48" stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="17" cy="15" r="5" />
      <circle cx="32" cy="18" r="4" />
      <path d="M8 40v-6a9 9 0 0 1 18 0v6M26 40v-4a6 6 0 0 1 12 0v4" />
    </svg>
  ),
};

function About({ s }) {
  const buttonHref = s.buttonLink || '#range';
  const ext = isExternal(buttonHref);
  return (
    <div className="wrap">
      <div className="pnb-story">
        {s.image ? (
          <div className="ps-img">
            <Image
              src={s.image}
              alt={s.imageAlt || s.title || ''}
              width={1400}
              height={1048}
              unoptimized
            />
          </div>
        ) : null}
        <div className="ps-txt">
          {s.tagline ? <p className="tag">{s.tagline}</p> : null}
          {s.title ? <h2>{s.title}</h2> : null}
          {s.body ? <p>{s.body}</p> : null}
          {s.buttonLabel ? (
            ext ? (
              <a className="btn btn-a" href={buttonHref} target="_blank" rel="noopener">{s.buttonLabel}</a>
            ) : (
              <Link className="btn btn-a" href={buttonHref}>{s.buttonLabel}</Link>
            )
          ) : null}
        </div>
      </div>
      {(s.values || []).length ? (
        <div className="pnb-vals">
          {s.values.map((v, i) => (
            <div className="pv" key={i}>
              <span className="pi">{VALUE_ICONS[v.icon] || VALUE_ICONS.cotton}</span>
              <b>{v.title}</b>
              {v.text ? <p>{v.text}</p> : null}
            </div>
          ))}
        </div>
      ) : null}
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
  const c = site.contact || {};
  const hasContact = Boolean(c.whatsappDisplay || c.email || c.deliveryNote);
  return (
    <div className={`wrap enq enq-${s.layout || 'split'}`}>
      <div>
        <h2>{s.title}</h2>
        {s.subtitle ? <p className="sub">{s.subtitle}</p> : null}
        {hasContact ? (
          <div className="contact">
            {c.whatsappDisplay ? <div><b>WhatsApp</b><span>{c.whatsappDisplay}</span></div> : null}
            {c.email ? <div><b>Email</b><span>{c.email}</span></div> : null}
            {c.deliveryNote ? <div><b>Delivery</b><span>{c.deliveryNote}</span></div> : null}
          </div>
        ) : null}
      </div>
      <EnquiryForm brand={site.brand} brandName={site.name} whatsapp={c.whatsapp} section={s} />
    </div>
  );
}

const RENDER = {
  hero: Hero,
  facts: Facts,
  categories: Categories,
  products: Products,
  about: About,
  lists: Lists,
  text: Text,
  table: Table,
  cta: Cta,
  enquiry: Enquiry,
};

export default function Site({ site, preview = false }) {
  const t = site.theme || {};
  const fontStack = t.font && t.font !== 'Outfit'
    ? `'${t.font}', var(--font-outfit), system-ui, sans-serif`
    : "var(--font-outfit), 'Outfit', system-ui, sans-serif";
  const style = {
    '--a': t.accent, '--a2': t.accentDark, '--tint': t.tint, '--ink': t.ink, '--body': t.body,
    '--f': fontStack, '--hw': t.headingWeight || 700,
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
      {t.font && t.font !== 'Outfit' ? <link rel="stylesheet" href={fontHref(t.font)} /> : null}
      {yes(nav.show) ? (
        <nav className={`nav ${yes(nav.sticky) ? 'sticky' : ''}`}>
          <div className="wrap nv">
            <Link href="#top" aria-label={site.name}>
              {site.logo ? (
                <Image
                  src={site.logo}
                  alt={site.name}
                  width={368}
                  height={79}
                  style={{ height: `${site.logoHeight || 36}px`, width: 'auto' }}
                  unoptimized
                  priority
                />
              ) : (
                <b className="wordmark">{site.name}</b>
              )}
            </Link>
            <div className="nl">
              {menu.map((m) => (<Link key={m.id} href={`#${m.anchor}`}>{m.menuLabel || m.title || m.anchor}</Link>))}
              {nav.amazonLabel && site.amazonStore ? <a href={site.amazonStore} target="_blank" rel="noopener">{nav.amazonLabel}</a> : null}
              {nav.cta ? <Link className="btn btn-a" href={`#${enquiryId}`}>{nav.cta}</Link> : null}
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
          {site.logo ? (
            <Image
              src={site.logo}
              alt={site.name}
              width={368}
              height={79}
              style={{ height: `${Math.max(20, (site.logoHeight || 36) - 6)}px`, width: 'auto' }}
              unoptimized
            />
          ) : (
            <b>{site.name}</b>
          )}
          {site.footer?.text ? <span>{site.footer.text}</span> : null}
          {yes(site.footer?.showAmazon) && site.amazonStore ? <a href={site.amazonStore} target="_blank" rel="noopener">Amazon.ae store</a> : null}
        </div>
      </footer>
      {!preview ? <Parallax /> : null}
    </div>
  );
}
