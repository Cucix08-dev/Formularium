import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { LINGUE, TESTI, localizza } from "../src/i18n/index.js";

const radice = join(dirname(fileURLToPath(import.meta.url)), "..");
const dirDati = join(radice, "src", "data");
const dirPubblica = join(radice, "public");

const ordine = ["base", "algebra", "geometria", "trigonometria", "analisi", "complementi"];
const file = readdirSync(dirDati)
    .filter((f) => f.endsWith(".json"))
    .sort((a, b) => {
        const ia = ordine.indexOf(a.replace(".json", ""));
        const ib = ordine.indexOf(b.replace(".json", ""));
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib) || a.localeCompare(b);
    });

const libroBase = file.flatMap((nome) => JSON.parse(readFileSync(join(dirDati, nome), "utf8")));

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const anc = (ci, si) => `c${ci}s${si}`;

function formulaHtml(formula) {
    if (formula && !Array.isArray(formula) && typeof formula === "object") {
        const intestazioni = formula.intestazioni.map((c) => `<th scope="col">${esc(c)}</th>`).join("");
        const righe = formula.righe.map((riga) => `<tr>${riga.map((c, i) =>
            i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`
        ).join("")}</tr>`).join("");
        return `<table class="tabella-formula"><thead><tr>${intestazioni}</tr></thead><tbody>${righe}</tbody></table>`;
    }
    if (Array.isArray(formula)) {
        return `<ol>${formula.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>`;
    }
    return `<span class="f">${esc(formula)}</span>`;
}

function generaHtml(lingua, libro) {
    const t = TESTI[lingua.codice];
    const totale = libro.reduce((n, c) => n + c.sezioni.reduce((m, s) => m + s.formule.length, 0), 0);

    const indiceHtml = libro
        .map(
            (cap, ci) => `<li><a href="#c${ci}">${esc(cap.titolo)}</a>
    <ul>${cap.sezioni
        .map((sez, si) => `<li><a href="#${anc(ci, si)}">${esc(sez.titolo)}</a></li>`)
        .join("")}</ul></li>`,
        )
        .join("");

    const corpoHtml = libro
        .map(
            (cap, ci) => `<section>
    <h2 id="c${ci}">${esc(cap.titolo)}</h2>
    ${cap.sezioni
        .map(
            (sez, si) => `<h3 id="${anc(ci, si)}">${esc(sez.titolo)}</h3>
        <dl>${sez.formule
            .map(([nome, formula]) => `<div><dt>${esc(nome)}</dt><dd>${formulaHtml(formula)}</dd></div>`)
            .join("")}</dl>`,
        )
        .join("")}
</section>`,
        )
        .join("\n");

    const lingueHtml = LINGUE.map((l) =>
        l.codice === lingua.codice
            ? `<span>${esc(l.nome)}</span>`
            : `<a href="./${esc(TESTI[l.codice].statico.replace("./", ""))}">${esc(l.nome)}</a>`,
    ).join(" · ");

    return `<!doctype html>
<html lang="${t.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>${esc(t.meta.titolo)}</title>
<meta name="description" content="${esc(t.meta.descrizione(totale))}">
<style>
:root{color-scheme:light;--carta:#fff;--fondo:#e9eef5;--inchiostro:#172033;--blu:#2447a8;--riga:#d5dfef}
@media (prefers-color-scheme:dark){:root{color-scheme:dark;--carta:#182030;--fondo:#0e131f;--inchiostro:#e6ebf5;--blu:#93b1ff;--riga:#2a364e}}
*{box-sizing:border-box}
body{margin:0;background:var(--fondo);color:var(--inchiostro);font:17px/1.6 "STIX Two Text",Cambria,serif}
a{color:var(--blu)}
header,main,footer{max-width:52rem;margin:0 auto;padding:1.5rem clamp(1rem,5vw,2.5rem)}
header h1{margin:0 0 .3rem;color:var(--blu)}
header p{margin:0}
.lingue{margin-top:.6rem;font-size:.85rem;opacity:.8}
.lingue span{font-weight:700}
nav{background:var(--carta);border:1px solid var(--riga);border-radius:10px;padding:1rem 1.25rem;margin:1.5rem 0}
nav ul{margin:.2rem 0 .8rem;padding-left:1.1rem}
nav ul ul{margin:.2rem 0 .4rem}
section{background:var(--carta);border:1px solid var(--riga);border-radius:10px;padding:1rem 1.25rem;margin:1rem 0}
h2{color:var(--blu);border-bottom:1px solid var(--blu);padding-bottom:.3rem}
h3{margin-top:1.4rem}
dl div{display:grid;grid-template-columns:15rem minmax(0,1fr);gap:1rem;padding:.45rem 0;border-bottom:1px solid var(--riga)}
dt{opacity:.8}
dd{margin:0;font-size:1.1rem}
.f{letter-spacing:.03em}
ol{margin:0;padding-left:1.3rem}
footer{font-size:.85rem;opacity:.7}
@media (max-width:640px){dl div{grid-template-columns:1fr;gap:0}}
</style>
</head>
<body>
<header>
<h1>Formularium</h1>
<p>${esc(t.meta.intestazione(totale))} <a href="./">${esc(t.meta.apriApp)}</a>.</p>
<div class="lingue">${lingueHtml}</div>
</header>
<main>
<nav aria-label="${esc(t.ui.indiceLabel)}"><ul>${indiceHtml}</ul></nav>
${corpoHtml}
</main>
<footer>${esc(t.meta.licenza)}</footer>
</body>
</html>
`;
}

mkdirSync(dirPubblica, { recursive: true });
for (const lingua of LINGUE) {
    const libro = localizza(libroBase, lingua.codice);
    const html = generaHtml(lingua, libro);
    writeFileSync(join(dirPubblica, TESTI[lingua.codice].statico.replace("./", "")), html, "utf8");
}
console.log(`Generati ${LINGUE.length} file statici (${libroBase.length} capitoli).`);
