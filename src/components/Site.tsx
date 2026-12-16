import Image from "next/image";
import type { Content, Project } from "@/content/types";
import { person } from "@/content/person";
import { Down, Out } from "./icons";
import { Light } from "./Light";
import { PauseButton } from "./PauseButton";
import { Scene } from "./Scene";
import { Stack } from "./Stack";

const ext = { target: "_blank", rel: "noopener" } as const;
const wa = (text: string) => `https://wa.me/${person.phone}?text=${encodeURIComponent(text)}`;

function Word({ text, className }: { text: string; className: string }) {
  return <span className={className}>{[...text].map((l, i) => <i key={i} style={{ "--n": i } as React.CSSProperties}>{l}</i>)}</span>;
}

function Online({ p, code }: { p: Project; code: string }) {
  return (
    <article className="show" data-fade>
      <div className="show-text">
        <h3 data-line>{p.name}</h3>
        <p className="kind" data-line>{p.kind}</p>
        <p data-line>{p.text}</p>
        <ul className="does" data-line>{p.does.map((d) => <li key={d}>{d}</li>)}</ul>
        <p className="made" data-line>{p.stack}</p>
        <div className="actions" data-line>
          <a className="btn btn-full" href={p.url} {...ext}>{p.urlLabel}<Out /></a>
          {p.repo && <a className="link" href={p.repo} {...ext}>{code}</a>}
        </div>
      </div>
      <div className="show-screen">
        <div className="glass" data-light={p.image!.src}>
          <Image src={p.image!.src} width={p.image!.w} height={p.image!.h} alt={p.image!.alt} sizes="(min-width: 960px) 62vw, 92vw" quality={85} />
          {p.video && <video src={p.video} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />}
        </div>
      </div>
    </article>
  );
}

function Offline({ p, drift }: { p: Project; drift: number }) {
  return (
    <article className={`piece piece-${p.id}`}>
      {p.image && (
        <div data-drift={drift}>
          <div className="glass" data-light={p.image.src} data-reveal="glass">
            <Image src={p.image.src} width={p.image.w} height={p.image.h} alt={p.image.alt} sizes="(min-width: 960px) 56vw, 92vw" quality={85} />
          </div>
        </div>
      )}
      <div className="piece-text">
        <h3 data-reveal>{p.name}</h3>
        <p className="kind" data-reveal>{p.kind}</p>
        <p data-reveal>{p.text}</p>
        <ul className="does" data-reveal>{p.does.map((d) => <li key={d}>{d}</li>)}</ul>
        <p className="made" data-reveal>{p.stack}</p>
      </div>
    </article>
  );
}

export function Site({ c }: { c: Content }) {
  const projects = [...c.online.projects, ...c.offline.projects];
  const tiles = [...projects.map((p) => ({ id: p.id, name: p.name, src: p.image?.src })), { id: "TeamTalks", name: "TeamTalks", src: "/img/teamtalks.webp" }];
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Person", name: person.fullName, alternateName: person.name,
    jobTitle: c.hero.role, email: `mailto:${person.email}`, telephone: `+${person.phone}`,
    address: { "@type": "PostalAddress", addressLocality: "Saldaña", addressRegion: "Tolima", addressCountry: "CO" },
    sameAs: [person.github, person.linkedin], knowsLanguage: ["es", "en"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#contenido">{c.nav.skip}</a>
      <Light />

      <header className="bar">
        <a className="mark" href="#inicio">Juan Aranda</a>
        <nav>
          <a className="wide" href="#proyectos">{c.nav.work}</a>
          <a className="wide" href="#experiencia">{c.nav.experience}</a>
          <a className="wide" href="#hoja-de-vida">{c.nav.cv}</a>
          <a href="#contacto">{c.nav.contact}</a>
          <a className="lang" href={c.nav.otherHref} hrefLang={c.nav.otherLang} lang={c.nav.otherLang}>{c.nav.other}</a>
        </nav>
      </header>

      <main id="contenido">
        <section className="hero" id="inicio">
          <div className="hero-lamp" data-hero data-light={c.online.projects.map((p) => p.image!.src).join(" ")} />
          <div className="hero-figure">
            <div className="hero-photo">
              <Image src="/img/juan-aranda.webp" width={1254} height={1050} alt={c.hero.alt} priority quality={85} sizes="(min-width: 960px) 60vw, 112vw" />
            </div>
          </div>
          <h1 className="hero-name" aria-label={person.name}>
            <Word text="Juan" className="first" /> <Word text="Aranda" className="last" />
          </h1>
          <div className="hero-text">
            <p className="hero-role">{c.hero.role}</p>
            <p>{c.hero.text}</p>
          </div>
          <div className="actions hero-actions">
            <a className="btn btn-full" href="#proyectos">{c.hero.cta}</a>
            <a className="btn btn-soft" href={person.cv[c.lang]} download><Down />{c.hero.cv}</a>
          </div>
        </section>

        <section className="stage" id="proyectos">
          <div className="head wrap">
            <h2 data-reveal>{c.online.title}</h2>
            <p data-reveal>{c.online.intro}</p>
          </div>
          <div className="stage-track" style={{ "--n": c.online.projects.length } as React.CSSProperties}>
            <div className="stage-view">
              {c.online.projects.map((p) => <Online key={p.id} p={p} code={c.online.code} />)}
              <div className="stage-nav" role="group" aria-label={c.online.list}>
                {c.online.projects.map((p) => <button key={p.id} type="button">{p.name}</button>)}
              </div>
              <PauseButton pause={c.online.pause} play={c.online.play} />
            </div>
          </div>
        </section>

        <section className="offline wrap">
          <div className="head">
            <h2 data-reveal>{c.offline.title}</h2>
            <p data-reveal>{c.offline.intro}</p>
          </div>
          <div className="pieces">
            {c.offline.projects.map((p, i) => <Offline key={p.id} p={p} drift={i ? 50 : 20} />)}
          </div>
          <p className="early" data-reveal>
            {c.offline.early}{" "}
            {c.offline.earlyLinks.map((l) => <a key={l.href} className="link" href={l.href} {...ext}>{l.label}</a>)}
          </p>
        </section>

        <section className="place">
          <figure>
            <div className="place-photo" data-light="/img/puente-rio-saldana.webp">
              <Image src="/img/puente-rio-saldana.webp" width={1600} height={1040} alt={c.about.photoAlt} sizes="100vw" />
            </div>
            <figcaption className="wrap"><a href="https://commons.wikimedia.org/wiki/File:PUENTE_SOBRE_RIO_SALDA%C3%91A_-_panoramio.jpg" {...ext}>{c.about.photoCredit}</a></figcaption>
          </figure>
          <div className="wrap place-text">
            <h2 data-reveal>{c.about.title}</h2>
            <div className="place-lines">
              {c.about.lines.map((l) => <p key={l}>{l.split(" ").map((w, i) => <span key={i}><span className="w">{w}</span> </span>)}</p>)}
            </div>
          </div>
        </section>

        <section className="jobs wrap" id="experiencia">
          <h2 data-reveal>{c.experience.title}</h2>
          <div className="jobs-list">
            {c.experience.jobs.map((j) => (
              <article key={j.place} className="job">
                <div data-reveal>
                  <h3>{j.place}</h3>
                  <p className="kind">{j.role}</p>
                  <p className="made">{j.dates}</p>
                </div>
                <ul className="does" data-reveal>{j.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className="studies">
            <h2 data-reveal>{c.experience.studiesTitle}</h2>
            <ul>
              {c.experience.studies.map((s) => (
                <li key={s.title} data-reveal><h3>{s.title}</h3><p>{s.place}</p><p className="made">{s.dates}</p></li>
              ))}
            </ul>
            <div className="courses" data-reveal>
              <h3>{c.experience.coursesTitle}</h3>
              <ul className="does">{c.experience.courses.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="stack wrap">
          <div className="head">
            <h2 data-reveal>{c.stack.title}</h2>
            <p data-reveal>{c.stack.intro}</p>
          </div>
          <Stack t={c.stack} tiles={tiles} />
          <p className="also" data-reveal>{c.stack.also}</p>
        </section>

        <section className="cv wrap" id="hoja-de-vida">
          <div className="sheet" data-reveal>
            <a href={person.cv[c.lang]} {...ext} data-light={`/img/hoja-${c.lang}.webp`}>
              <Image src={`/img/hoja-${c.lang}.webp`} width={900} height={1165} alt={c.cv.alt} sizes="(min-width: 960px) 34vw, 78vw" quality={85} />
            </a>
          </div>
          <div className="cv-text">
            <h2 data-reveal>{c.cv.title}</h2>
            <p data-reveal>{c.cv.text}</p>
            <div className="actions" data-reveal>
              {(c.lang === "es" ? (["es", "en"] as const) : (["en", "es"] as const)).map((l, i) => (
                <a key={l} className={`btn ${i ? "btn-soft" : "btn-full"}`} href={person.cv[l]} download><Down />{c.cv[l]}</a>
              ))}
            </div>
          </div>
        </section>

        <section className="contact wrap" id="contacto">
          <h2 data-reveal>{c.contact.title}</h2>
          <p className="contact-text" data-reveal>{c.contact.text}</p>
          <div className="doors" data-reveal>
            <a href={wa(c.contact.projectMsg)} {...ext} data-light="">{c.contact.project}<Out /></a>
            <a href={wa(c.contact.jobMsg)} {...ext}>{c.contact.job}<Out /></a>
          </div>
          <address data-reveal>
            <p><a href={`https://wa.me/${person.phone}`} {...ext}>{person.phoneLabel}</a><span>{c.contact.phone}</span></p>
            <p><a href={`mailto:${person.email}`}>{person.email}</a><span>{c.contact.mail}</span></p>
            <p><a href={person.linkedin} {...ext}>LinkedIn</a><span>sebastian-aranda</span></p>
            <p><a href={person.github} {...ext}>GitHub</a><span>saebxq0711</span></p>
          </address>
        </section>
      </main>

      <footer className="wrap foot">
        <p>{c.contact.credit}</p>
        <p>{c.contact.place}</p>
        <a className="link" href="#inicio">{c.contact.top}</a>
      </footer>
      <Scene />
    </>
  );
}
