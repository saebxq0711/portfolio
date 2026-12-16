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
  video?: string;
};

export type Job = { role: string; place: string; dates: string; points: string[] };
export type Study = { title: string; place: string; dates: string };

export type Content = {
  lang: Lang;
  meta: { title: string; description: string };
  nav: { work: string; experience: string; cv: string; contact: string; menu: string; close: string; skip: string; other: string; otherHref: string; otherLang: Lang };
  hero: { role: string; text: string; cta: string; cv: string; alt: string };
  online: { title: string; intro: string; list: string; code: string; pause: string; play: string; projects: Project[] };
  offline: { title: string; intro: string; projects: Project[]; early: string; earlyLinks: { label: string; href: string }[] };
  about: { title: string; lines: string[]; photoAlt: string; photoCredit: string };
  experience: { title: string; jobs: Job[]; studiesTitle: string; studies: Study[]; coursesTitle: string; courses: string[] };
  stack: { title: string; intro: string; usedIn: string; items: { name: string; in: string[] }[]; also: string };
  cv: { title: string; text: string; es: string; en: string; alt: string };
  contact: {
    title: string; text: string;
    project: string; projectMsg: string; job: string; jobMsg: string;
    phone: string; mail: string; place: string; credit: string; top: string;
  };
  cvDoc: { profileTitle: string; profile: string; jobsTitle: string; projectsTitle: string; projects: { name: string; text: string }[]; studiesTitle: string; coursesTitle: string; skillsTitle: string; skills: { name: string; items: string }[]; languagesTitle: string; languages: string; role: string; place: string };
};
