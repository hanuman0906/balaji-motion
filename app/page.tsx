import Header from "@/components/Header";
import Motion from "@/components/Motion";
import Split from "@/components/Split";
import Slot from "@/components/Slot";
import Gallery from "@/components/Gallery";
import EnquiryForm from "@/components/EnquiryForm";
import Art from "@/components/Art";
import Owners from "@/components/OwnerCard";
import HeroSceneLoader from "@/components/HeroSceneLoader";
import { about, company, contact, heroPhrases, intro, nav, steps, services, testimonials, whyUs, asset } from "@/lib/content";

const marquee = services.map((s) => s.title);

export default function Page() {
  return (
    <>
      <Header />
      <Motion />
      <main>
        {/* ───────── HERO ───────── */}
        <section className="hero" id="home">
          <div className="hero-bg" data-parallax="7" aria-hidden="true"><Slot name="hero-bg" eager /></div>
          <HeroSceneLoader />
          <div className="hero-glow" aria-hidden="true" />
          <div className="wrap hero-copy">
            <p className="kicker" data-in><i /> {company.kicker} · Pune</p>
            <p className="welcome" data-in>Welcome To</p>
            <h1 aria-label="Balaji Defence Engineering Solutions">
              <Split text="Balaji Defence" chars />
              <br />
              <Split text="Engineering Solutions" className="dim" chars />
            </h1>
            <p className="swap-line" data-in>
              <span className="swap" aria-live="off">
                {heroPhrases.map((p) => <span key={p}>{p}</span>)}
              </span>
            </p>
            <p className="lead" data-in>{company.intro}</p>
            <div className="cta" data-in>
              <a href="#contact" className="btn" data-magnetic><span className="btn-label">Contact Us</span></a>
              <a href="#services" className="btn btn-ghost" data-magnetic>Our Services <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div className="wrap hero-foot">
            <span className="mono" data-in>{company.tagline}</span>
            <span className="scroll-cue mono" data-in aria-hidden="true">Scroll <i /></span>
          </div>
        </section>

        {/* ───────── MARQUEE ───────── */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <div className="marquee-set" key={k}>
                {marquee.map((m) => (<span key={m + k}>{m}<b>✦</b></span>))}
                {marquee.map((m) => (<span key={m + k + "b"}>{m}<b>✦</b></span>))}
              </div>
            ))}
          </div>
        </div>

        {/* ───────── WHAT WE DO ───────── */}
        <section className="section intro" id="what-we-do">
          <div className="wrap">
            <p className="eyebrow" data-reveal>What We Do</p>
            <h2 className="statement"><Split text={intro.statement} /></h2>
            <ul className="caps" data-reveal>
              {intro.capabilities.map((c) => (
                <li key={c.t}><Art name={c.art} /><span>{c.t}</span></li>
              ))}
            </ul>
            <p className="serving" data-reveal><span className="mono">Serving</span>{intro.serving.map((x) => (<b key={x}>{x}</b>))}</p>
          </div>
        </section>

        {/* ───────── ABOUT ───────── */}
        <section className="section about" id="about">
          <div className="wrap about-grid">
            <div className="about-media">
              <div className="frame" data-mask>
                <Slot name="about-workshop" alt="Balaji Defence Engineering workshop" />
              </div>
              <div className="years" data-reveal data-delay="0.2">
                <b><span data-count={about.years}>0</span>+</b>
                <span>Years Experience</span>
              </div>
            </div>
            <div className="about-copy">
              <p className="eyebrow" data-reveal>About Us</p>
              <h2 className="h2"><Split text="Balaji Defence Engineering Solutions" /></h2>
              {about.paragraphs.map((p, i) => <p key={i} className="body" data-reveal>{p}</p>)}
              <ul className="triad" data-reveal>
                <li><b>Cost</b></li><li><b>Quality</b></li><li><b>Time</b></li>
              </ul>
              <div data-reveal><a href="#contact" className="btn" data-magnetic><span className="btn-label">Contact Us</span></a></div>
            </div>
          </div>
        </section>

        {/* ───────── OWNER ───────── */}
        <Owners />

        {/* ───────── SERVICES · pinned horizontal ───────── */}
        <section className="h-section" id="services">
          <div className="wrap h-head">
            <div>
              <p className="eyebrow" data-reveal>Our Services</p>
              <h2 className="h2"><Split text="See Our Latest Services" /></h2>
            </div>
            <div className="h-progress" aria-hidden="true"><i /></div>
          </div>
          <div className="h-viewport">
            <div className="h-track">
              {services.map((s, i) => (
                <article className="h-card" key={s.id}>
                  <div className="h-img"><Slot name={s.slot} alt={s.title} showLabel={false} fallback={<Art name={s.art} />} />
                    <span className="art-badge"><Art name={s.art} /></span></div>
                  <div className="h-body">
                    <span className="mono num">0{i + 1}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </article>
              ))}
              <a href="#contact" className="h-card h-end">
                <span className="mono">Do you have any question?</span>
                <b>{company.phone}</b>
                <span className="btn" data-magnetic>Contact Us</span>
              </a>
            </div>
          </div>
        </section>

        {/* ───────── HOW WE WORK ───────── */}
        <section className="section process" id="process">
          <div className="wrap">
            <p className="eyebrow" data-reveal>How We Work</p>
            <h2 className="h2"><Split text="From enquiry to delivery" /></h2>
            <ol className="tl">
              <span className="tl-line" aria-hidden="true"><i /></span>
              {steps.map((st, i) => (
                <li className="step" key={st.t}>
                  <div className="step-art"><Art name={st.art} /></div>
                  <div className="step-body" data-reveal>
                    <span className="mono num">Step 0{i + 1}</span>
                    <h3>{st.t}</h3>
                    <p>{st.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── BAND · micron ───────── */}
        <section className="band" aria-label="Precision machining">
          <div className="band-bg" data-parallax="9"><Slot name="band-machining" /></div>
          <div className="band-shade" />
          <div className="wrap band-copy">
            <p className="eyebrow" data-reveal>Machining</p>
            <h2 className="h1-lg"><Split text="High-tolerance components. Accuracy to micron levels." /></h2>
          </div>
        </section>

        {/* ───────── GALLERY ───────── */}
        <section className="section" id="gallery">
          <div className="wrap">
            <p className="eyebrow" data-reveal>Our Work</p>
            <h2 className="h2"><Split text="Project Gallery" /></h2>
            <Gallery />
          </div>
        </section>

        {/* ───────── WHY US ───────── */}
        <section className="section why" id="why-us">
          <div className="why-bg" data-parallax="9"><Slot name="why-bg" /></div>
          <div className="why-shade" />
          <div className="wrap why-grid">
            <div>
              <p className="eyebrow" data-reveal>Why Choose Us</p>
              <h2 className="h2"><Split text="Balaji Defence Engineering Solutions" /></h2>
              <p className="body" data-reveal>{whyUs.text}</p>
            </div>
            <ul className="metrics">
              {whyUs.metrics.map((m) => (
                <li key={m.label} data-reveal>
                  <div className="m-top"><span>{m.label}</span><b><span data-count={m.value}>0</span>%</b></div>
                  <div className="bar"><i data-bar={m.value} /></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────── TESTIMONIALS ───────── */}
        <section className="section" id="testimonials">
          <div className="wrap">
            <p className="eyebrow" data-reveal>Testimonials</p>
            <h2 className="h2"><Split text="Our Client Says" /></h2>
            <div className="quotes">
              {testimonials.map((t, i) => (
                <figure className="quote" key={t.name} data-reveal data-delay={i * 0.12}>
                  <blockquote>{t.quote}</blockquote>
                  <figcaption><b>{t.name}</b><span>{t.role}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── CONTACT ───────── */}
        <section className="section contact" id="contact">
          <div className="wrap contact-grid">
            <div>
              <p className="eyebrow" data-reveal>Get a Quote</p>
              <h2 className="h2"><Split text="Request a Free Enquiry" /></h2>
              <p className="body" data-reveal>{contact.lead}</p>
              <ul className="perks">
                {contact.perks.map((p) => (<li key={p.t} data-reveal><b>{p.t}</b><span>{p.d}</span></li>))}
              </ul>
              <dl className="details" data-reveal>
                <div><dt>Our Location</dt><dd>{company.address[0]}<br />{company.address[1]}<br /><a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="u">Open in Google Maps ↗</a></dd></div>
                <div><dt>Phone Number</dt><dd><a href={company.phoneHref} className="u">{company.phone}</a></dd></div>
                <div><dt>Email Address</dt><dd><a href={`mailto:${company.email}`} className="u">{company.email}</a></dd></div>
                <div><dt>Working Hours</dt><dd>{company.hours}</dd></div>
              </dl>
            </div>
            <div data-reveal><EnquiryForm /></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap foot-grid">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/img/logo.webp")} alt="Balaji Defence Solutions logo" width={72} height={72} className="foot-logo" />
            <p className="foot-name">Balaji Defence<br />Engineering Solutions</p>
            <p className="muted">{company.intro}</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>{[{ href: "#home", label: "Home" }, ...nav].filter((n) => n.href !== "#why-us" && n.href !== "#testimonials").map((n) => (<li key={n.href}><a href={n.href}>{n.label}</a></li>))}</ul>
          </div>
          <div>
            <h4>Our Services</h4>
            <ul>{services.map((s) => (<li key={s.id}><a href="#services">{s.title}</a></li>))}</ul>
          </div>
          <div>
            <h4>Contact Us</h4>
            <ul className="muted">
              <li>{company.address.join(", ")}</li>
              <li><a href={company.phoneHref}>{company.phone}</a></li>
              <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="wrap foot-base">
          <span>© 2026 Balaji Defence Engineering Solutions. All rights reserved.</span>
          <span className="mono">{company.tagline}</span>
        </div>
        <div className="wrap fine demo-note">Motion redesign concept. Copy and project photos from balajidefence.in.</div>
      </footer>
    </>
  );
}
