export type Lang = "es" | "en";

export type Project = {
  id: string;
  name: string;
  kind: string;
  text: string;
  does: string[];
  stack: string;
  url?: string;
  urlLabel?: string;
  repo?: string;
  image?: { src: string; w: number; h: number; alt: string };
};

export type Job = { role: string; place: string; dates: string; points: string[] };
export type Study = { title: string; place: string; dates: string };

export type Content = {
  lang: Lang;
  meta: { title: string; description: string };
  nav: { work: string; experience: string; cv: string; order: string; skip: string; other: string; otherHref: string; otherLang: Lang };
  hero: { role: string; text: string; cta: string; cv: string; alt: string; tabs: { href: string; label: string }[] };
  live: { title: string; intro: string; want: string; added: string; projects: Project[] };
  local: { title: string; intro: string; projects: Project[]; list: string; code: string; early: string; earlyLinks: { label: string; href: string }[] };
  about: { title: string; letter: string[]; photoAlt: string; photoCredit: string };
  experience: { title: string; jobs: Job[]; studiesTitle: string; studies: Study[]; coursesTitle: string; courses: string[] };
  stack: { title: string; note: string; groups: { name: string; items: { name: string; use: string }[] }[]; languages: string };
  cv: { title: string; text: string; es: string; en: string; alt: string };
  order: {
    title: string; intro: string; what: string; options: { id: string; label: string }[];
    when: string; times: string[]; name: string; namePlaceholder: string;
    ticketTitle: string; empty: string; like: string; remove: string; forWhen: string; from: string;
    send: string; mail: string; barOne: string; barMany: string; barCta: string;
    hello: string; helloName: string; need: string; similar: string; whenMsg: string; subject: string;
  };
  footer: { title: string; text: string; place: string; phone: string; mail: string; credit: string; top: string };
  cvDoc: { profileTitle: string; profile: string; jobsTitle: string; projectsTitle: string; projects: { name: string; text: string }[]; studiesTitle: string; coursesTitle: string; skillsTitle: string; skills: { name: string; items: string }[]; languagesTitle: string; languages: string; role: string; place: string };
};
