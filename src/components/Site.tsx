import Image from "next/image";
import type { Content, Project } from "@/content/types";
import { person } from "@/content/person";
import { Down, Out } from "./icons";
import { LocalIndex } from "./LocalIndex";
import { Motion } from "./Motion";
import { Order, OrderBar } from "./Order";
import { OrderProvider } from "./OrderProvider";
import { WantButton } from "./WantButton";

function Live({ p, t, sizes, className }: { p: Project; t: Content["live"]; sizes: string; className: string }) {
  return (
    <article className={`dish ${className}`}>
      <a className="dish-shot" href={p.url} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true" data-reveal>
        <Image src={p.image!.src} width={p.image!.w} height={p.image!.h} alt="" sizes={sizes} quality={85} />
      </a>
      <div className="dish-text" data-reveal>
        <h3>{p.name}</h3>
        <p className="kind">{p.kind}</p>
        <p>{p.text}</p>
        <ul className="does">{p.does.map((d) => <li key={d}>{d}</li>)}</ul>
        <p className="stack-line">{p.stack}</p>
        <div className="actions">
          <a className="btn btn-ink" href={p.url} target="_blank" rel="noopener">{p.urlLabel}<Out /></a>
          <WantButton name={p.name} want={t.want} added={t.added} />
        </div>
      </div>
    </article>
  );
}

export function Site({ c }: { c: Content }) {
  const [quikly, fulgor, rrhh] = c.live.projects;
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Person", name: person.fullName, alternateName: person.name,
    jobTitle: c.hero.role, email: `mailto:${person.email}`, telephone: `+${person.phone}`,
    address: { "@type": "PostalAddress", addressLocality: "Saldaña", addressRegion: "Tolima", addressCountry: "CO" },
    sameAs: [person.github, person.linkedin], knowsLanguage: ["es", "en"],
  };

  return (
    <OrderProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#contenido">{c.nav.skip}</a>

      <div className="hero" id="inicio">
        <header className="bar">
          <a className="mark" href="#inicio">Juan Aranda</a>
          <nav>
            <a href="#proyectos">{c.nav.work}</a>
            <a href="#experiencia">{c.nav.experience}</a>
            <a href="#hoja-de-vida">{c.nav.cv}</a>
            <a className="lang" href={c.nav.otherHref} hrefLang={c.nav.otherLang} lang={c.nav.otherLang}>{c.nav.other}</a>
          </nav>
        </header>

        <div className="hero-name">
          <h1><span>Juan Sebastian</span> <span>Aranda</span></h1>
        </div>
        <div className="hero-text">
          <p className="hero-role">{c.hero.role}</p>
          <p>{c.hero.text}</p>
          <div className="actions">
            <a className="btn btn-ink" href="#pedido">{c.hero.cta}</a>
            <a className="btn btn-plain" href={person.cv[c.lang]} download><Down />{c.hero.cv}</a>
          </div>
        </div>
        <Image className="hero-photo" src="/img/juan-aranda.webp" width={1254} height={1050} alt={c.hero.alt} priority quality={85} sizes="(min-width: 960px) 54vw, 100vw" />
        <nav className="tabs" aria-label={c.nav.work}>
          {c.hero.tabs.map((t) => <a key={t.href} href={t.href}><span>{t.label}</span></a>)}
        </nav>
      </div>

      <main id="contenido">
        <section className="live wrap" id="proyectos">
          <div className="head">
            <h2 data-reveal>{c.live.title}</h2>
            <p data-reveal>{c.live.intro}</p>
          </div>
          <Live p={quikly} t={c.live} className="dish-wide" sizes="(min-width: 960px) 68vw, 100vw" />
          <div className="pair">
            <Live p={fulgor} t={c.live} className="dish-a" sizes="(min-width: 960px) 56vw, 100vw" />
            <Live p={rrhh} t={c.live} className="dish-b" sizes="(min-width: 960px) 60vw, 100vw" />
          </div>
        </section>

        <section className="local">
          <div className="wrap">
            <div className="head">
              <h2 data-reveal>{c.local.title}</h2>
              <p data-reveal>{c.local.intro}</p>
            </div>
            <LocalIndex projects={c.local.projects} label={c.local.list} code={c.local.code} want={c.live.want} added={c.live.added} />
            <p className="early" data-reveal>
              {c.local.early}{" "}
              {c.local.earlyLinks.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener">{l.label}</a>)}
            </p>
          </div>
        </section>

        <section className="about wrap">
          <figure data-reveal>
            <div className="drift"><Image src="/img/puente-rio-saldana.webp" width={1600} height={1040} alt={c.about.photoAlt} sizes="(min-width: 960px) 58vw, 100vw" /></div>
            <figcaption><a href="https://commons.wikimedia.org/wiki/File:PUENTE_SOBRE_RIO_SALDA%C3%91A_-_panoramio.jpg" target="_blank" rel="noopener">{c.about.photoCredit}</a></figcaption>
          </figure>
          <div className="letter">
            <h2 data-reveal>{c.about.title}</h2>
            {c.about.letter.map((p) => <p key={p} data-reveal>{p}</p>)}
          </div>
        </section>

        <section className="jobs wrap" id="experiencia">
          <h2 data-reveal>{c.experience.title}</h2>
          <div className="jobs-list">
            {c.experience.jobs.map((j) => (
              <article key={j.place} data-reveal>
                <div>
                  <h3>{j.place}</h3>
                  <p>{j.role}</p>
                  <p className="dates">{j.dates}</p>
                </div>
                <ul className="does">{j.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
          </div>
          <h2 data-reveal>{c.experience.studiesTitle}</h2>
          <div className="studies">
            {c.experience.studies.map((s) => (
              <div key={s.title} data-reveal>
                <h3>{s.title}</h3>
                <p>{s.place}</p>
                <p className="dates">{s.dates}</p>
              </div>
            ))}
            <div className="courses" data-reveal>
              <h3>{c.experience.coursesTitle}</h3>
              <ul className="does">{c.experience.courses.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="pantry">
          <div className="wrap pantry-grid">
            <div className="menu" data-reveal>
              <div className="menu-body">
                <h2>{c.stack.title}</h2>
                <p className="menu-note">{c.stack.note}</p>
                <div className="menu-groups">
                  {c.stack.groups.map((g) => (
                    <div key={g.name}>
                      <h3>{g.name}</h3>
                      <dl>{g.items.map((i) => <div key={i.name}><dt>{i.name}</dt><dd>{i.use}</dd></div>)}</dl>
                    </div>
                  ))}
                </div>
                <p className="menu-note">{c.stack.languages}</p>
              </div>
            </div>
            <div className="resume" id="hoja-de-vida">
              <a className="resume-page" href={person.cv[c.lang]} target="_blank" rel="noopener" data-reveal>
                <Image src={`/img/hoja-de-vida-${c.lang}.webp`} width={900} height={1165} alt={c.cv.alt} sizes="(min-width: 960px) 30vw, 70vw" />
              </a>
              <h2 data-reveal>{c.cv.title}</h2>
              <p data-reveal>{c.cv.text}</p>
              <div className="actions" data-reveal>
                <a className={`btn ${c.lang === "es" ? "btn-ink" : "btn-plain"}`} href={person.cv.es} download><Down />{c.cv.es}</a>
                <a className={`btn ${c.lang === "en" ? "btn-ink" : "btn-plain"}`} href={person.cv.en} download><Down />{c.cv.en}</a>
              </div>
            </div>
          </div>
        </section>

        <section className="order" id="pedido">
          <div className="wrap">
            <div className="head">
              <h2 data-reveal>{c.order.title}</h2>
              <p data-reveal>{c.order.intro}</p>
            </div>
            <Order t={c.order} />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="card">
          <div className="card-body">
            <div className="card-note">
              <h2>{c.footer.title}</h2>
              <p>{c.footer.text}</p>
            </div>
            <address>
              <a href={`https://wa.me/${person.phone}`} target="_blank" rel="noopener">{person.phoneLabel}<span>{c.footer.phone}</span></a>
              <a href={`mailto:${person.email}`}>{person.email}<span>{c.footer.mail}</span></a>
              <a href={person.linkedin} target="_blank" rel="noopener">LinkedIn<span>sebastian-aranda</span></a>
              <a href={person.github} target="_blank" rel="noopener">GitHub<span>saebxq0711</span></a>
              <p>{c.footer.place}</p>
            </address>
            <div className="stamp"><Image src="/img/juan-aranda-retrato.webp" width={600} height={800} alt="" sizes="160px" /></div>
            <p className="imprint">{c.footer.credit} <a href="#inicio">{c.footer.top}</a></p>
          </div>
        </div>
      </footer>

      <OrderBar t={c.order} />
      <Motion />
    </OrderProvider>
  );
}
