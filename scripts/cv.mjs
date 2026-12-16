// Genera las hojas de vida en PDF desde el mismo contenido de la página: npm run cv
import { chromium } from "playwright-core";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { es } from "../src/content/es.ts";
import { en } from "../src/content/en.ts";
import { person } from "../src/content/person.ts";

const root = join(import.meta.dirname, "..");
const photo = readFileSync(join(root, "public/img/juan-aranda-retrato.webp")).toString("base64");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const a = (href, label) => `<a href="${href}">${esc(label)}</a>`;

function html(c) {
  const d = c.cvDoc;
  return `<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8"><title>${person.fullName}, ${d.role}</title>
<link href="https://fonts.googleapis.com/css2?family=Zilla+Slab:wght@400;500;700&display=block" rel="stylesheet"><style>
@page{size:Letter;margin:0}*{box-sizing:border-box;margin:0}
body{font:400 9.4pt/1.32 "Zilla Slab",serif;color:#1c1013;width:8.5in}
header{background:#6b1026;color:#fff;padding:.3in .6in .28in;display:grid;grid-template-columns:1fr ${c.lang === "es" ? ".98in" : "0"};gap:.3in;align-items:center}
h1{font-size:27pt;line-height:.95;letter-spacing:-.03em;color:#f5b700}
.role{font-size:13pt;font-weight:700;margin:5pt 0 7pt}
.contact{display:flex;flex-wrap:wrap;gap:1pt 14pt}
a{color:inherit;text-decoration:none}
header img{width:.98in;height:1.22in;object-fit:cover;object-position:50% 20%}
main{padding:.2in .6in .22in;display:grid;gap:8pt}
h2{font-size:13.5pt;line-height:1.1;letter-spacing:-.01em;color:#6b1026;margin-bottom:4pt}
h3{font-size:10.4pt;font-weight:700;line-height:1.25}
.row{display:flex;justify-content:space-between;gap:14pt;align-items:baseline}.row span{white-space:nowrap;color:#5b4f52}
.job+.job{margin-top:6pt}ul{padding-left:11pt}li::marker{color:#6b1026}
.two{display:grid;grid-template-columns:1fr 1fr;gap:0 .34in}.study+.study{margin-top:4.5pt}.study p{color:#5b4f52}
b{font-weight:700}section{break-inside:avoid}.tight p+p{margin-top:2.2pt}
</style></head><body><header><div><h1>${person.fullName}</h1><p class="role">${d.role}</p><div class="contact">
${a(`tel:+${person.phone}`, person.phoneLabel)}${a(`mailto:${person.email}`, person.email)}<span>${d.place}</span>
${a(person.site, person.siteLabel)}${a(person.github, person.githubLabel)}${a(person.linkedin, person.linkedinLabel)}</div></div>
${c.lang === "es" ? `<img src="data:image/webp;base64,${photo}" alt="">` : ""}</header><main>
<section><h2>${d.profileTitle}</h2><p>${esc(d.profile)}</p></section>
<section><h2>${d.jobsTitle}</h2>${c.experience.jobs.map((j) => `<div class="job"><div class="row"><h3>${esc(j.role)}. ${esc(j.place)}</h3><span>${esc(j.dates)}</span></div><ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>`).join("")}</section>
<section class="tight"><h2>${d.projectsTitle}</h2>${d.projects.map((p) => `<p><b>${esc(p.name)}.</b> ${esc(p.text)}</p>`).join("")}</section>
<section class="tight"><h2>${d.skillsTitle}</h2>${d.skills.map((s) => `<p><b>${esc(s.name)}:</b> ${esc(s.items)}</p>`).join("")}</section>
<div class="two"><section><h2>${d.studiesTitle}</h2>${c.experience.studies.map((s) => `<div class="study"><h3>${esc(s.title)}</h3><p>${esc(s.place)}. ${esc(s.dates)}</p></div>`).join("")}</section>
<section><h2>${d.coursesTitle}</h2><ul>${c.experience.courses.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><h2 style="margin-top:8pt">${d.languagesTitle}</h2><p>${esc(d.languages)}</p></section></div>
</main></body></html>`;
}

function browserPath() {
  const base = join(homedir(), "AppData/Local/ms-playwright");
  if (!existsSync(base)) return undefined;
  const found = readdirSync(base).filter((n) => /^chromium-\d+$/.test(n)).sort().reverse()
    .map((n) => join(base, n, "chrome-win64/chrome.exe")).find(existsSync);
  return found;
}

const executablePath = browserPath();
const browser = await chromium.launch(executablePath ? { executablePath } : { channel: "chrome" });
for (const c of [es, en]) {
  const page = await browser.newPage({ viewport: { width: 816, height: 1056 }, deviceScaleFactor: 2 });
  await page.setContent(html(c), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const height = await page.evaluate(() => document.body.scrollHeight);
  if (height > 1056) console.warn(`Aviso: la hoja ${c.lang} mide ${height}px y pasa de una página (1056px).`);
  await page.pdf({ path: join(root, "public", person.cv[c.lang]), format: "Letter", printBackground: true, tagged: true });
  await page.screenshot({ path: join(root, `.next/cv-${c.lang}.png`), clip: { x: 0, y: 0, width: 816, height: 1056 } });
  console.log(`Lista: public${person.cv[c.lang]} (${height}px)`);
}
await browser.close();
