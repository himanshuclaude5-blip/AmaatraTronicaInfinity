import { useEffect, useRef, useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { TextInput } from '@astryxdesign/core/TextInput';
import { Selector } from '@astryxdesign/core/Selector';
import { CheckboxInput } from '@astryxdesign/core/CheckboxInput';
import { Query } from '@lucasmarkes/hairline/react';
import { CoinStacks, DelhiBorder, Formwork, GreenPark, Layouts, PoolSide, SitePin, TowerFloors, TownPlan } from './Drawings.jsx';
import { CONFIG, DISTANCES, EOI, FUTURE, HOMES, PLAN, RATES, faqs, inr, priceOf, short } from './data.js';
import { PHOTOS } from './photos.js';
import { PAGES, pageById } from './pages.js';
import { Icon, Mark } from './Icons.jsx';

const NAV = PAGES.filter((p) => p.id !== 'home');
const href = (id) => pageById(id).file;

const PHONE_LABEL = CONFIG.phone || '+91 00000 00000';
const MAP = 'https://www.google.com/maps?q=Tronica+City,+Loni,+Uttar+Pradesh+201102';

/* Scrolls to the enquiry form and puts the cursor in its first field. */
const openForm = () => {
  const card = document.getElementById('enquire');
  if (!card) return;
  card.scrollIntoView();
  (card.querySelector('input[name="name"]') || card).focus({ preventScroll: true });
};

function CallLink({ className, ask, children }) {
  if (CONFIG.phone) {
    return (
      <a className={className} href={`tel:${CONFIG.phone.replace(/\s/g, '')}`}>
        {children}
      </a>
    );
  }
  return (
    <a className={className} href="#enquire" onClick={(e) => { e.preventDefault(); ask('callback'); }}>
      {children}
    </a>
  );
}

function BrochureButton({ ask, label = 'Brochure', size = 'lg', variant = 'primary' }) {
  const open = () => {
    if (CONFIG.brochureUrl) window.open(CONFIG.brochureUrl, '_blank', 'noopener');
    else ask('brochure');
  };
  return <Button label={label} variant={variant} size={size} icon={<Icon name="download" />} onClick={open} />;
}

function Brand() {
  return (
    <>
      <Mark />
      <span className="logo__text">
        <span>Tronica Infinity</span>{' '}
        <span className="logo__by">by Amaatra Group</span>
      </span>
    </>
  );
}

function Header({ page, ask }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <aside className="announce" aria-label="Announcement">
        <a href={href('prices')}>
          <strong>New launch.</strong> Pre-launch price {inr(RATES.prelaunch.rate)} a sq. ft. on the Delhi-Dehradun Highway
        </a>
      </aside>
      <header className="nav">
        <div className="container nav__row">
          <a className="logo" href={href('home')} aria-current={page === 'home' ? 'page' : undefined}>
            <Brand />
          </a>
          <button
            ref={toggle}
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
          <nav id="site-nav" aria-label="Main" className={open ? 'nav__menu is-open' : 'nav__menu'}>
            <div className="nav__links">
              {NAV.map((p) => (
                <a key={p.id} href={p.file} aria-current={page === p.id ? 'page' : undefined} onClick={() => setOpen(false)}>
                  {p.label}
                </a>
              ))}
            </div>
            <div className="nav__actions">
              <CallLink className="phone" ask={ask}>
                <Icon name="phone" />
                <span>{PHONE_LABEL}</span>
              </CallLink>
              <BrochureButton ask={ask} size="md" />
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}

const EMPTY = { name: '', mobile: '', consent: false };

const INTERESTS = [
  { value: 'unsure', label: 'Not sure yet' },
  ...HOMES.map((h) => ({ value: h.id, label: `${h.name}, ${h.area.toLocaleString('en-IN')} sq. ft.` })),
  { value: 'brochure', label: 'Brochure' },
  { value: 'visit', label: 'Site visit' },
  { value: 'callback', label: 'A call back' },
];

function validate(v) {
  const errors = {};
  if (!v.name.trim()) errors.name = 'Enter your name.';
  if (!/^(\+?91)?[6-9]\d{9}$/.test(v.mobile.replace(/[\s-]/g, ''))) errors.mobile = 'Enter a 10-digit Indian mobile number.';
  if (!v.consent) errors.consent = 'Tick the box so we are allowed to contact you.';
  return errors;
}

function EnquiryForm({ interest, setInterest }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState({ kind: 'idle', text: '' });
  const form = useRef(null);

  const set = (key) => (value) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const status = (key) => (errors[key] ? { type: 'error', message: errors[key] } : undefined);

  async function submit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const bad = Object.keys(found);
    if (bad.length) {
      setState({ kind: 'error', text: bad.length === 1 ? '1 field needs a fix.' : `${bad.length} fields need a fix.` });
      form.current.querySelector(`[name="${bad[0]}"]`)?.focus();
      return;
    }
    if (!CONFIG.endpoint) {
      setState({ kind: 'warn', text: 'Nothing was sent: this form is not connected yet.' });
      return;
    }
    setState({ kind: 'busy', text: 'Sending…' });
    try {
      const res = await fetch(CONFIG.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, interest: INTERESTS.find((i) => i.value === interest)?.label }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState({ kind: 'ok', text: 'Sent. Your enquiry has been received.' });
      setValues(EMPTY);
    } catch {
      setState({ kind: 'error', text: 'That did not go through. Check your connection and try again.' });
    }
  }

  return (
    <div id="enquire" className="enquiry" tabIndex={-1}>
      <h2>Enquire now</h2>
      <p className="enquiry__sub">Ask for the price list, floor plans or a site visit.</p>
      <form ref={form} onSubmit={submit} noValidate>
        <noscript><p>This form needs JavaScript to run.</p></noscript>
        <TextInput label="Full name" htmlName="name" autoComplete="name" isRequired value={values.name} onChange={set('name')} status={status('name')} size="lg" />
        <TextInput label="Mobile number" htmlName="mobile" type="tel" inputMode="tel" autoComplete="tel" isRequired value={values.mobile} onChange={set('mobile')} status={status('mobile')} size="lg" />
        <Selector label="Interested in" htmlName="interest" size="lg" value={interest} onChange={setInterest} options={INTERESTS} />
        <CheckboxInput
          label="I agree to be contacted by phone, SMS, WhatsApp or email about this project (required)."
          htmlName="consent"
          value={values.consent}
          onChange={set('consent')}
          status={status('consent')}
        />
        <Button label="Send enquiry" type="submit" variant="primary" size="lg" isLoading={state.kind === 'busy'} />
        <p className={`form__status form__status--${state.kind}`} role="status">{state.text}</p>
      </form>
    </div>
  );
}

function Hero({ interest, setInterest }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__arches" aria-hidden="true"><i /><i /><i /></div>
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="tag">New launch by Amaatra Group</p>
          <h1 id="hero-title">
            2 and 3 BHK homes at <span>Tronica Infinity</span>
          </h1>
          <p className="hero__lead">
            1,100 to 1,770 sq. ft. in Tronica City on the <strong>Delhi-Dehradun Highway</strong>, at the Delhi border, with 70% open
            green area, a 2-acre central park and Mivan construction.
          </p>
          <dl className="stats">
            <div>
              <dt>Starting price</dt>
              <dd>
                {short(priceOf(HOMES[0], RATES.prelaunch))}
                <a href="#price-note" aria-label="Price footnote">*</a>
              </dd>
            </div>
            <div>
              <dt>Per sq. ft., pre-launch</dt>
              <dd>{inr(RATES.prelaunch.rate)}</dd>
            </div>
            <div>
              <dt>Open green area</dt>
              <dd>70%</dd>
            </div>
          </dl>
        </div>
        <EnquiryForm interest={interest} setInterest={setInterest} />
      </div>
    </section>
  );
}

/* The heading band at the top of every inner page. */
function PageHero({ kicker, title, lead }) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <div className="hero__arches" aria-hidden="true"><i /><i /><i /></div>
      <div className="container page-hero__in">
        <p className="kicker">{kicker}</p>
        <h1 id="page-title">{title}</h1>
        <p className="page-hero__lead">{lead}</p>
      </div>
    </section>
  );
}

const BANNER = {
  src: './amenities/banner.webp',
  alt: 'A woman in a straw hat reading on a lounger by a swimming pool, with two drinks on a side table and apartment buildings behind.',
};
const PARK = PHOTOS.find((p) => p.src.endsWith('park.webp'));

function Panorama({ image, className = '' }) {
  return (
    <figure className={`panorama ${className}`}>
      <img src={image.src} width="1920" height="640" alt={image.alt} />
      <figcaption>Illustrative artist’s impression. It does not show the approved design.</figcaption>
    </figure>
  );
}

const ABOUT =
  'Amaatra Group is launching Tronica Infinity, premium 2 and 3 BHK residences in Tronica City, a government-planned integrated township on the Delhi-Dehradun Highway, with modern architecture and world-class lifestyle amenities.';

/* Home: a short introduction that hands over to the Overview page. */
function Welcome() {
  return (
    <section className="section" aria-labelledby="welcome-title">
      <div className="container">
        <Panorama image={BANNER} />
        <div className="head head--tight">
          <p className="kicker">About the project</p>
          <h2 id="welcome-title">Open green living on the Delhi border</h2>
          <p>{ABOUT}</p>
          <div className="center">
            <Button label="Read the overview" variant="secondary" size="lg" href={href('overview')} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Home: one card per inner page, each led by the figure a buyer looks for there. */
function Explore() {
  const cards = [
    ['overview', '2 & 3 BHK', 'Homes from 1,100 to 1,770 sq. ft. in a planned township'],
    ['prices', `${short(priceOf(HOMES[0], RATES.prelaunch))}*`, 'Starting price at the pre-launch rate'],
    ['payment', `${PLAN.length} stages`, 'Payments linked to construction, after your EOI'],
    ['amenities', '2 acres', 'Central park, with a pool and clubhouse'],
    ['location', '0 km', 'From the Delhi border, on the highway'],
  ];
  return (
    <section className="section" aria-labelledby="explore-title">
      <div className="container">
        <div className="head">
          <p className="kicker">Explore</p>
          <h2 id="explore-title">Find what you need</h2>
        </div>
        <ul className="explore">
          {cards.map(([id, figure, text]) => (
            <li key={id}>
              <a href={href(id)}>
                <h3>{pageById(id).label}</h3>
                <p className="explore__figure">{figure}</p>
                <p>{text}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Overview({ ask }) {
  const facts = [
    ['Developer', CONFIG.builderName],
    ['Location', 'Tronica City, Delhi-Dehradun Highway'],
    ['Homes', '2 and 3 BHK apartments'],
    ['Sizes', '1,100 to 1,770 sq. ft.'],
    ['Construction', 'Mivan aluminium formwork'],
    ['Open green area', '70%, with a 2-acre central park'],
    ['Pre-launch rate', `${inr(RATES.prelaunch.rate)} a sq. ft.`],
    ['Project RERA no.', CONFIG.projectRera || 'To be published'],
  ];
  return (
    <>
      <section className="section overview" aria-labelledby="overview-title">
        <div className="container">
          <Panorama image={PARK} className="panorama--park" />
          <div className="overview__grid">
            <div>
              <p className="kicker">About the project</p>
              <h2 id="overview-title">Tronica Infinity</h2>
              <p className="intro">{ABOUT}</p>
            </div>
            <div>
              <ul className="ticks">
                {[
                  'Mivan aluminium formwork construction',
                  '70% open green area with a 2-acre central park',
                  '2 km from the Eastern Peripheral Expressway',
                  'About 15 minutes’ drive from Akshardham',
                ].map((t) => (
                  <li key={t}>
                    <Icon name="check" />
                    {t}
                  </li>
                ))}
              </ul>
              <BrochureButton ask={ask} label="Download brochure" />
            </div>
          </div>
        </div>
      </section>
      <section className="section sand" aria-labelledby="facts-title">
        <div className="container">
          <div className="head">
            <p className="kicker">Key facts</p>
            <h2 id="facts-title">The project at a glance</h2>
          </div>
          <dl className="facts">
            {facts.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

const HIGHLIGHTS = [
  [TownPlan, 'Government-planned township', 'An integrated township laid out under government planning.', 'Point to raise a sector.'],
  [DelhiBorder, '0 km from Delhi', 'On the Delhi-Dehradun Highway, 2 km from the Eastern Peripheral Expressway.', 'Move across to drive in.'],
  [GreenPark, '70% open green area', 'With a dedicated 2-acre central park.', 'Point to grow the trees.'],
  [Formwork, 'Mivan construction', 'Walls and slabs are cast in reusable aluminium formwork.', 'Move up to cast more floors.'],
];

function Highlights() {
  return (
    <section className="section sand" aria-labelledby="why-title">
      <div className="container">
        <div className="head">
          <p className="kicker">Why Tronica Infinity</p>
          <h2 id="why-title">Project highlights</h2>
        </div>
        <ul className="highlights">
          {HIGHLIGHTS.map(([Figure, title, text, hint]) => (
            <li key={title} className="highlight">
              <div className="highlight__art">
                <Figure className="figure-art--light" />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
                <p className="highlight__hint">{hint}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Prices({ ask }) {
  const biggest = HOMES.at(-1);
  return (
    <section className="section" aria-labelledby="prices-title">
      <div className="container">
        <h2 id="prices-title" className="visually-hidden">Rates and layouts</h2>

        <dl className="rates">
          <div>
            <dt>Pre-launch price</dt>
            <dd>{inr(RATES.prelaunch.rate)}</dd>
            <dd className="rates__unit">per sq. ft.</dd>
          </div>
          <div>
            <dt>Launch price</dt>
            <dd className="rates__later">{inr(RATES.launch.rate)}</dd>
            <dd className="rates__unit">per sq. ft.</dd>
          </div>
          <div>
            <dt>Book early and save up to</dt>
            <dd>{short(priceOf(biggest, RATES.launch) - priceOf(biggest, RATES.prelaunch))}</dd>
            <dd className="rates__unit">on the {biggest.name}</dd>
          </div>
        </dl>

        <ul className="cards cards--4">
          {HOMES.map((h) => (
            <li key={h.id} className="home">
              <h3>{h.name}</h3>
              <p className="home__detail">{h.detail}</p>
              <p className="home__area">
                <strong>{h.area.toLocaleString('en-IN')}</strong> sq. ft.
              </p>
              <span className="home__size" aria-hidden="true" style={{ '--share': h.area / biggest.area }} />
              <dl>
                <div>
                  <dt>Pre-launch</dt>
                  <dd className="home__now">{short(priceOf(h, RATES.prelaunch))}*</dd>
                </div>
                <div>
                  <dt>At launch</dt>
                  <dd>{short(priceOf(h, RATES.launch))}*</dd>
                </div>
              </dl>
              <Button label="Get cost sheet" variant="secondary" size="lg" onClick={() => ask(h.id)}>
                Get cost sheet<span className="visually-hidden"> for the {h.name}</span>
              </Button>
            </li>
          ))}
        </ul>
        <p className="note">* Area × rate. Taxes and other charges are not included; ask for the cost sheet.</p>
        <div className="center">
          <Button label="See the payment plan" variant="secondary" size="lg" href={href('payment')} />
        </div>
      </div>
    </section>
  );
}

function Payment({ ask }) {
  const [homeId, setHomeId] = useState(HOMES[0].id);
  const home = HOMES.find((h) => h.id === homeId) ?? HOMES[0];
  const price = priceOf(home, RATES.prelaunch);
  let paid = 0;

  return (
    <section className="section night payment" aria-labelledby="payment-title">
      <div className="container">
        <h2 id="payment-title" className="visually-hidden">Payment stages</h2>

        <div className="payment__bar">
          <p className="payment__eoi">
            Expression of interest (EOI) <strong>{EOI.join(' or ')}</strong>
          </p>
          <div className="payment__pick">
            <Selector
              label="Show amounts for"
              size="lg"
              value={homeId}
              onChange={setHomeId}
              options={HOMES.map((h) => ({ value: h.id, label: `${h.name}, ${short(priceOf(h, RATES.prelaunch))}` }))}
            />
          </div>
        </div>

        <ol className="steps">
          {PLAN.map((p) => {
            paid += p.share;
            return (
              <li key={p.id} style={{ '--paid': paid }}>
                <div className="steps__tower" aria-hidden="true"><span /></div>
                <p className="steps__share">{p.share}%</p>
                <h3>{p.stage}</h3>
                <p>{p.detail}</p>
                <p className="steps__amount">{short((price * p.share) / 100)}</p>
              </li>
            );
          })}
        </ol>

        <p className="payment__note" role="status">
          Amounts are for the {home.name} at the pre-launch rate, {short(price)} in all. The towers above show the share paid by each stage.
        </p>
        <div className="center">
          <Button label="Register your EOI" variant="primary" size="lg" onClick={() => ask(home.id)} />
        </div>
      </div>
    </section>
  );
}

function Amenities() {
  return (
    <section className="section" aria-labelledby="amenities-title">
      <div className="container">
        <h2 id="amenities-title" className="visually-hidden">Amenity images</h2>
        <ul className="mosaic">
          {PHOTOS.map((p) => (
            <li key={p.title}>
              <figure>
                <img src={p.src} alt={p.alt} width="1200" height="900" loading="lazy" />
                <figcaption>{p.title}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="note">Illustrative artist’s impressions. They do not show the approved design; the built project may differ.</p>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section className="section" aria-labelledby="location-title">
      <div className="container location__grid">
        <div>
          <p className="kicker">Location advantage</p>
          <h2 id="location-title">Distances from the project</h2>
          <dl className="distances">
            {DISTANCES.map((d) => (
              <div key={d.place}>
                <dt>{d.place}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
          <h3 className="future">
            Future connectivity <span>Proposed</span>
          </h3>
          <ul className="ticks ticks--plain">
            {FUTURE.map((f) => (
              <li key={f}>
                <Icon name={f.startsWith('RRTS') ? 'train' : 'road'} />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="map">
          <iframe title="Map of Tronica City, Ghaziabad" src={`${MAP}&z=12&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <a href={MAP} target="_blank" rel="noopener noreferrer">Open in Google Maps (new tab)</a>
        </div>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="section sand" aria-labelledby="faq-title">
      <div className="container faq">
        <div className="faq__side">
          <p className="kicker">Good to know</p>
          <h2 id="faq-title">Frequently asked questions</h2>
          <div className="faq__art">
            <Query className="figure-art figure-art--page" label="A question mark that turns towards the pointer, with a ball that rolls after it." intensity={0.7} />
          </div>
        </div>
        <div>
          {faqs().map((f, i) => (
            <details key={f.q} name="faq" open={i === 0}>
              <summary>
                <h3>{f.q}</h3>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Visit({ ask }) {
  return (
    <section className="visit" aria-labelledby="visit-title">
      <div className="container visit__grid">
        <div className="visit__copy">
          <h2 id="visit-title">Planning a site visit?</h2>
          <p>See the location and ask about layouts with the sales team.</p>
          <Button label="Book a site visit" variant="primary" size="lg" icon={<Icon name="calendar" />} onClick={() => ask('visit')} />
        </div>
        <div className="visit__art">
          <SitePin className="figure-art" />
        </div>
      </div>
    </section>
  );
}

/* Inner pages have no hero form, so each closes with one. What sits beside it belongs to that page. */
function EnquiryBand({ title, text, hint, Figure, interest, setInterest }) {
  return (
    <section className="visit" aria-labelledby="visit-title">
      <div className="container visit__grid visit__grid--form">
        <div className="visit__copy">
          <h2 id="visit-title">{title}</h2>
          <p>{text}</p>
          <div className="visit__art">
            <Figure className="figure-art" />
          </div>
          <p className="visit__hint">{hint}</p>
        </div>
        <EnquiryForm interest={interest} setInterest={setInterest} />
      </div>
    </section>
  );
}

const fill = (value, fallback) => value || <span className="fill">{fallback}</span>;

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__cols">
          <div>
            <p className="logo">
              <Brand />
            </p>
            <p>2 and 3 BHK apartments in Tronica City, Delhi-Dehradun Highway, Ghaziabad, Uttar Pradesh.</p>
            <dl className="rera">
              <div><dt>Project RERA no.</dt><dd>{fill(CONFIG.projectRera, 'to be published')}</dd></div>
              <div><dt>Agent RERA no.</dt><dd>{fill(CONFIG.agentRera, 'to be added')}</dd></div>
              <div><dt>Developer</dt><dd>{fill(CONFIG.builderName, 'to be announced')}</dd></div>
            </dl>
          </div>
          <div>
            <h2>Sales and site visits</h2>
            <ul>
              <li><Icon name="phone" />{PHONE_LABEL}</li>
              <li><Icon name="mail" />{CONFIG.email ? <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a> : fill('', 'sales email')}</li>
              <li><Icon name="pin" /><span>{fill(CONFIG.officeAddress, 'site office address')}, Tronica City, Ghaziabad</span></li>
            </ul>
          </div>
          <nav aria-label="Footer">
            <h2>Quick links</h2>
            {PAGES.map((p) => (
              <a key={p.id} href={p.file}>{p.label}</a>
            ))}
          </nav>
        </div>
        <div className="footer__legal">
          <p id="price-note">
            * 2 BHK of 1,100 sq. ft. at the pre-launch rate: {inr(priceOf(HOMES[0], RATES.prelaunch))}, before taxes and other charges.
          </p>
          <p>
            <strong>Disclaimer:</strong> Images are illustrative artist’s impressions. Specifications, prices, areas,
            amenities and connectivity are indicative and may change; distances and travel times are approximate. Proposed road and
            rail projects are not guaranteed. This is not an offer or a contract. Check all details, including RERA registration,
            before you buy.
          </p>
          <p>© 2026 {fill(CONFIG.companyName, 'Company name')}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function Contact({ ask }) {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const card = document.getElementById('enquire');
    const io = new IntersectionObserver((entries) => setHidden(entries[0].isIntersecting));
    if (card) io.observe(card);
    return () => io.disconnect();
  }, []);

  const chat = CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}` : '#enquire';
  const onChat = CONFIG.whatsapp ? undefined : (e) => { e.preventDefault(); ask('callback'); };

  return (
    <aside className="contact" aria-label="Contact" hidden={hidden}>
      <CallLink className="contact__call" ask={ask}>
        <Icon name="phone" />
        <span>Call</span>
      </CallLink>
      <a className="contact__chat" href={chat} onClick={onChat}>
        <Icon name="chat" />
        <span>WhatsApp</span>
      </a>
      <button type="button" className="contact__enquire" onClick={() => ask()}>
        Enquire now
      </button>
    </aside>
  );
}

const INNER = {
  overview: {
    hero: ['Overview', 'Open green living on the Delhi border', 'A government-planned township, homes built with Mivan formwork and 70% open green area.'],
    Body: Overview,
    band: {
      title: 'See what is planned',
      text: 'Ask for the brochure to read about the township and the homes in it.',
      hint: 'Move up or down the tower to pick a floor.',
      Figure: TowerFloors,
    },
  },
  prices: {
    hero: ['Price & plans', 'Choose your residence', 'Four layouts, from a 2 BHK to a 3 BHK with a dressing room.'],
    Body: Prices,
    band: {
      title: 'Get your cost sheet',
      text: 'Pick a layout in the form and ask for its price with taxes and other charges.',
      hint: 'Point at a layout. These are sketches, not floor plans.',
      Figure: Layouts,
    },
  },
  payment: {
    hero: ['Payment plan', 'Pay as construction progresses', 'A construction-linked plan in five stages.'],
    Body: Payment,
    band: {
      title: 'Planning your EOI?',
      text: `The expression of interest is ${EOI.join(' or ')}. Get the refund terms in writing before you pay.`,
      hint: 'Move across to see how much is paid by each stage.',
      Figure: CoinStacks,
    },
  },
  amenities: {
    hero: ['Amenities', 'World-class amenities', 'Somewhere to swim, play, walk and meet your neighbours.'],
    Body: Amenities,
    band: {
      title: 'Ask about the amenities',
      text: 'Find out what is planned for the pool, clubhouse, games room, parks and play area.',
      hint: 'Move across the water.',
      Figure: PoolSide,
    },
  },
  location: {
    hero: ['Location', 'On the Delhi-Dehradun Highway', 'At the Delhi border, with an expressway 2 km away and new road and rail links proposed.'],
    Body: Location,
    band: {
      title: 'Planning a site visit?',
      text: 'See the location and ask about layouts with the sales team.',
      hint: 'Point anywhere to move the pin.',
      Figure: SitePin,
    },
  },
};

export default function App({ page = 'home' }) {
  const [interest, setInterest] = useState('unsure');
  const ask = (what) => {
    if (what) setInterest(what);
    openForm();
  };
  const inner = INNER[page];

  return (
    <div id="top">
      <a className="skip" href="#main">Skip to content</a>
      <Header page={page} ask={ask} />
      <main id="main" tabIndex={-1}>
        {inner ? (
          <>
            <PageHero kicker={inner.hero[0]} title={inner.hero[1]} lead={inner.hero[2]} />
            <inner.Body ask={ask} />
            <EnquiryBand {...inner.band} interest={interest} setInterest={setInterest} />
          </>
        ) : (
          <>
            <Hero interest={interest} setInterest={setInterest} />
            <Welcome />
            <Highlights />
            <Explore />
            <Questions />
            <Visit ask={ask} />
          </>
        )}
      </main>
      <Footer />
      <Contact ask={ask} />
    </div>
  );
}
