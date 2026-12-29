import { useEffect, useRef, useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { RadioList, RadioListItem } from '@astryxdesign/core/RadioList';
import { Table, proportional } from '@astryxdesign/core/Table';
import { TextInput } from '@astryxdesign/core/TextInput';
import { Selector } from '@astryxdesign/core/Selector';
import { CheckboxInput } from '@astryxdesign/core/CheckboxInput';
import { Terrain, Elevator, Stack } from '@lucasmarkes/hairline/react';
import { AMENITIES, CONFIG, EOI, HOMES, PLAN, RATES, ROUTES, inr, lakh, priceOf, short } from './data.js';

const NAV = [
  ['location', 'Location'],
  ['homes', 'Homes and prices'],
  ['plan', 'Payment plan'],
];

const goTo = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView();
  el.focus({ preventScroll: true });
};

function useActiveSection(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const seen = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        setActive(ids.find((id) => seen.get(id)) || '');
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const NAV_IDS = [...NAV.map(([id]) => id), 'enquire'];

function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV_IDS);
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
        <a href="#homes">Pre-launch price is open at {inr(RATES.prelaunch.rate)} a sq. ft.</a>
      </aside>
      <header className="nav">
        <div className="container nav__row">
          <a className="wordmark" href="#top">Tronica City</a>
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
          <nav id="site-nav" aria-label="Main" className={open ? 'nav__links is-open' : 'nav__links'}>
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <a className="nav__cta" href="#enquire" aria-current={active === 'enquire' ? 'location' : undefined} onClick={() => setOpen(false)}>
              Register interest
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__head">
          <h1 id="hero-title">Homes at zero kilometres from Delhi.</h1>
          <div className="hero__side">
            <p className="lead">
              2 and 3 BHK apartments in Tronica City, a government-planned township, from {'₹60\u00a0lakh'}
              <sup><a href="#price-note" aria-label="Price footnote">*</a></sup>.
            </p>
            <div className="actions" id="hero-actions">
              <Button label="Register interest" variant="primary" size="lg" onClick={() => goTo('enquire')} />
              <Button label="See homes and prices" variant="secondary" size="lg" onClick={() => goTo('homes')} />
            </div>
          </div>
        </div>
        <figure className="hero__figure">
          <img
            src="./poolside.webp"
            width="1122"
            height="364"
            fetchPriority="high"
            alt="A woman reading on a lounger beside a curved swimming pool, with landscaped gardens and apartment buildings behind."
          />
          <figcaption>Artist’s impression from the launch material. The built project may differ.</figcaption>
        </figure>
      </div>
    </section>
  );
}

function OpenGround() {
  return (
    <section className="ground band" aria-labelledby="ground-title">
      <div className="container ground__grid">
        <div>
          <h2 id="ground-title">Most of the ground stays open.</h2>
          <dl className="figures">
            <div>
              <dt>open green area</dt>
              <dd>70%</dd>
            </div>
            <div>
              <dt>acres of central park</dt>
              <dd>2</dd>
            </div>
          </dl>
        </div>
        <div className="drawing">
          <Terrain className="figure-art" label="Line drawing of a block of pillars that rise around the pointer." intensity={0.7} />
          <p className="drawing__hint">An illustration, not a site plan. Point at it to move it.</p>
        </div>
      </div>
    </section>
  );
}

function Inside() {
  return (
    <section className="inside" aria-labelledby="inside-title">
      <div className="container inside__grid">
        <div className="drawing">
          <Elevator className="figure-art" label="Line drawing of a lift travelling between four floors, following the pointer." />
        </div>
        <div>
          <h2 id="inside-title">What the project includes</h2>
          <ul className="rows">
            {AMENITIES.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <p className="inside__build">
            Construction uses <strong>Mivan</strong> aluminium formwork, and the architecture is modern.
          </p>
        </div>
      </div>
    </section>
  );
}

function Location() {
  const [filter, setFilter] = useState('all');
  const shown = ROUTES.filter((r) => filter === 'all' || r.status === filter);
  return (
    <section id="location" tabIndex={-1} className="location band" aria-labelledby="location-title">
      <div className="container">
        <div className="section-head">
          <h2 id="location-title">Where Tronica City connects</h2>
          <SegmentedControl label="Show connections" value={filter} onChange={setFilter}>
            <SegmentedControlItem value="all" label="All" />
            <SegmentedControlItem value="today" label="Open today" />
            <SegmentedControlItem value="proposed" label="Proposed" />
          </SegmentedControl>
        </div>
        <p className="visually-hidden" role="status">{shown.length} connections shown.</p>
        <ul className="lines">
          {ROUTES.map((r) => (
            <li key={r.id} className={`line line--${r.status}`} hidden={!shown.includes(r)}>
              <div className="line__info">
                <h3>{r.name}</h3>
                <p>
                  <span className="line__status">{r.status === 'today' ? 'Open today.' : 'Proposed.'}</span> {r.note}
                </p>
              </div>
              <ol className="track" aria-label={`Stops on ${r.name}`}>
                <li className={r.from ? 'stop stop--from' : 'stop stop--none'} aria-hidden={r.from ? undefined : true}>{r.from}</li>
                <li className="stop stop--here">Tronica City</li>
                <li className={r.to ? 'stop stop--to' : 'stop stop--none'} aria-hidden={r.to ? undefined : true}>{r.to}</li>
              </ol>
            </li>
          ))}
        </ul>
        <p className="note">Schematic, not to scale. Proposed links are not built and may change or be dropped.</p>
      </div>
    </section>
  );
}

function Homes({ home, rate, setHomeId, setRateId }) {
  const price = priceOf(home, rate);
  const saving = priceOf(home, RATES.launch) - priceOf(home, RATES.prelaunch);
  const [announce, setAnnounce] = useState('');
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setAnnounce(`${home.name}, ${short(price)} at the ${rate.label.toLowerCase()} rate.`);
  }, [home, rate, price]);

  return (
    <section id="homes" tabIndex={-1} className="homes" aria-labelledby="homes-title">
      <div className="container">
        <div className="section-head">
          <h2 id="homes-title">Choose a home, see the price</h2>
        </div>
        <div className="homes__grid">
          <div className="homes__controls">
            <div className="field">
              <span className="field__label" aria-hidden="true">Price stage</span>
              <SegmentedControl label="Price stage" value={rate.id} onChange={setRateId} layout="fill" size="lg">
                <SegmentedControlItem value="prelaunch" label="Pre-launch" />
                <SegmentedControlItem value="launch" label="Launch" />
              </SegmentedControl>
            </div>
            <RadioList label="Home" value={home.id} onChange={setHomeId}>
              {HOMES.map((h) => (
                <RadioListItem
                  key={h.id}
                  value={h.id}
                  label={h.name}
                  description={`${h.area.toLocaleString('en-IN')} sq. ft.`}
                />
              ))}
            </RadioList>
          </div>

          <div className="price">
            <h3>{home.name}</h3>
            <p className="price__big">{short(price)}</p>
            <p className="price__exact">
              {home.area.toLocaleString('en-IN')} sq. ft. × {inr(rate.rate)} = {inr(price)}
            </p>
            <p className="price__saving">
              {rate.id === 'prelaunch'
                ? `${short(saving)} less than at the launch rate.`
                : `${short(saving)} more than at the pre-launch rate.`}
            </p>
            <ul className="sizes" aria-label="Sizes compared">
              {HOMES.map((h) => (
                <li key={h.id} className={h.id === home.id ? 'is-on' : undefined}>
                  <span>{h.name}</span>
                  <span className="num">{h.area.toLocaleString('en-IN')}</span>
                  <span className="sizes__bar" aria-hidden="true" style={{ '--share': h.area / HOMES.at(-1).area }} />
                </li>
              ))}
            </ul>
            <Button label="Register interest in this home" variant="secondary" size="lg" onClick={() => goTo('enquire')} />
          </div>
        </div>
        <p className="visually-hidden" role="status">{announce}</p>
        <p className="note">Indicative price: area × rate. Ask for the cost sheet to confirm taxes and other charges.</p>
      </div>
    </section>
  );
}

function Plan({ home, rate }) {
  const [stageId, setStageId] = useState('rera');
  const price = priceOf(home, rate);
  let paid = 0;
  const rows = PLAN.map((p) => {
    paid += p.share;
    return { ...p, amount: (price * p.share) / 100, total: (price * paid) / 100 };
  });
  const cell = (row, content) => <span data-active={row.id === stageId || undefined}>{content}</span>;
  const columns = [
    { key: 'stage', header: 'Stage', width: proportional(2.2, { minWidth: 112 }), renderCell: (r) => cell(r, r.stage) },
    { key: 'share', header: 'Share', width: proportional(1, { minWidth: 48 }), align: 'end', renderCell: (r) => cell(r, `${r.share}%`) },
    { key: 'amount', header: 'Due, ₹\u00a0lakh', width: proportional(1.2, { minWidth: 62 }), align: 'end', renderCell: (r) => cell(r, lakh(r.amount)) },
    { key: 'total', header: 'Total, ₹\u00a0lakh', width: proportional(1.2, { minWidth: 62 }), align: 'end', renderCell: (r) => cell(r, lakh(r.total)) },
  ];

  return (
    <section id="plan" tabIndex={-1} className="plan band" aria-labelledby="plan-title">
      <div className="container">
        <div className="plan__top">
          <div>
            <h2 id="plan-title">Pay as the building goes up</h2>
            <p className="lead">
              Figures are for the {home.name} at {short(price)}. <a href="#homes">Change home</a>
            </p>
            <p className="plan__eoi">
              Expression of interest (EOI): <strong>{EOI.join(' or ')}</strong>.
            </p>
          </div>
          <div className="drawing">
            <Stack className="figure-art" label="Line drawing of five stacked frames that lift apart under the pointer, one for each payment stage." />
          </div>
        </div>

        <div className="bar" role="group" aria-label="Highlight a payment stage">
          {PLAN.map((p) => (
            <button
              key={p.id}
              type="button"
              style={{ '--share': p.share }}
              aria-pressed={p.id === stageId}
              aria-label={`${p.share}%, ${p.stage}`}
              onClick={() => setStageId(p.id)}
            >
              {p.share}%
            </button>
          ))}
        </div>

        <div className="plan__table">
          <Table data={rows} columns={columns} idKey="id" density="spacious" />
        </div>
      </div>
    </section>
  );
}

const EMPTY = { name: '', mobile: '', email: '', eoi: 'undecided', consent: false };

function validate(v) {
  const errors = {};
  if (!v.name.trim()) errors.name = 'Enter your name.';
  if (!/^(\+?91)?[6-9]\d{9}$/.test(v.mobile.replace(/[\s-]/g, ''))) errors.mobile = 'Enter a 10-digit Indian mobile number.';
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = 'Write the email as name@example.com, or leave it empty.';
  if (!v.consent) errors.consent = 'Tick the box so we are allowed to contact you.';
  return errors;
}

function Enquire({ home, rate, setHomeId }) {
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
        body: JSON.stringify({ ...values, home: home.name, priceStage: rate.label }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState({ kind: 'ok', text: 'Sent. Your enquiry has been received.' });
      setValues(EMPTY);
    } catch {
      setState({ kind: 'error', text: 'That did not go through. Check your connection and try again.' });
    }
  }

  return (
    <section id="enquire" tabIndex={-1} className="enquire" aria-labelledby="enquire-title">
      <div className="container enquire__grid">
        <div>
          <h2 id="enquire-title">Register your interest</h2>
          <p className="lead">Tell us which home you want. The pre-launch rate is {inr(RATES.prelaunch.rate)} a sq. ft.</p>
          {CONFIG.phone && (
            <p className="enquire__phone">
              Or call <a href={`tel:${CONFIG.phone.replace(/\s/g, '')}`}>{CONFIG.phone}</a>
            </p>
          )}
        </div>

        <form ref={form} onSubmit={submit} noValidate>
          <noscript><p>This form needs JavaScript to run.</p></noscript>
          <div className="form__pair">
            <TextInput label="Full name" htmlName="name" autoComplete="name" isRequired value={values.name} onChange={set('name')} status={status('name')} size="lg" />
            <TextInput label="Mobile number" htmlName="mobile" type="tel" inputMode="tel" autoComplete="tel" isRequired value={values.mobile} onChange={set('mobile')} status={status('mobile')} size="lg" />
          </div>
          <TextInput label="Email" htmlName="email" type="email" autoComplete="email" isOptional value={values.email} onChange={set('email')} status={status('email')} size="lg" />
          <Selector
            label="Home"
            htmlName="home"
            size="lg"
            value={home.id}
            onChange={setHomeId}
            options={HOMES.map((h) => ({ value: h.id, label: `${h.name}, ${h.area.toLocaleString('en-IN')} sq. ft.` }))}
          />
          <RadioList label="EOI amount" orientation="horizontal" value={values.eoi} onChange={set('eoi')}>
            {EOI.map((a) => (
              <RadioListItem key={a} value={a} label={a} />
            ))}
            <RadioListItem value="undecided" label="Not decided" />
          </RadioList>
          <CheckboxInput
            label="Contact me about this project using these details."
            htmlName="consent"
            isRequired
            value={values.consent}
            onChange={set('consent')}
            status={status('consent')}
          />
          <Button label="Send enquiry" type="submit" variant="primary" size="lg" isLoading={state.kind === 'busy'} />
          <p className={`form__status form__status--${state.kind}`} role="status">{state.text}</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__mark">Tronica City</p>
        <div className="footer__cols">
          <nav aria-label="Footer">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
            <a href="#enquire">Register interest</a>
          </nav>
          <dl>
            <div>
              <dt>Builder</dt>
              <dd>{CONFIG.builderName || <span className="fill">Name to be announced</span>}</dd>
            </div>
            <div>
              <dt>RERA registration</dt>
              <dd>{CONFIG.reraNumber || <span className="fill">Number to be published</span>}</dd>
            </div>
          </dl>
          <div className="footer__legal">
            <p id="price-note">* 2 BHK of 1,100 sq. ft. at the pre-launch rate: {inr(priceOf(HOMES[0], RATES.prelaunch))}.</p>
            <p>Images are artist’s impressions. Prices are indicative. This page is not an offer or a contract.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function MobileBar({ home, rate }) {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const seen = new Map();
    const targets = ['hero-actions', 'enquire'].map((id) => document.getElementById(id)).filter(Boolean);
    targets.push(document.querySelector('.footer'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting));
      setHidden([...seen.values()].some(Boolean));
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <aside className="dock" aria-label="Selected home" hidden={hidden}>
      <p>
        <span>{home.name}</span>
        <strong>{short(priceOf(home, rate))}</strong>
      </p>
      <Button label="Register interest" variant="primary" size="lg" onClick={() => goTo('enquire')} />
    </aside>
  );
}

export default function App() {
  const [homeId, setHomeId] = useState(HOMES[0].id);
  const [rateId, setRateId] = useState('prelaunch');
  const home = HOMES.find((h) => h.id === homeId) ?? HOMES[0];
  const rate = RATES[rateId] ?? RATES.prelaunch;

  return (
    <div id="top">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <OpenGround />
        <Inside />
        <Location />
        <Homes home={home} rate={rate} setHomeId={setHomeId} setRateId={setRateId} />
        <Plan home={home} rate={rate} />
        <Enquire home={home} rate={rate} setHomeId={setHomeId} />
      </main>
      <Footer />
      <MobileBar home={home} rate={rate} />
    </div>
  );
}
