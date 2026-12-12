import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "data");
const file = readdirSync(dir).filter((f) => f.endsWith(".json"));

let errori = 0;
let capitoli = 0;
let sezioni = 0;
let formule = 0;

function errore(msg) {
    console.error("x " + msg);
    errori++;
}

const stringaPiena = (v) => typeof v === "string" && v.trim().length > 0;

for (const nome of file) {
    let dati;
    try {
        dati = JSON.parse(readFileSync(join(dir, nome), "utf8"));
    } catch (e) {
        errore(`${nome}: JSON non valido (${e.message})`);
        continue;
    }
    if (!Array.isArray(dati)) {
        errore(`${nome}: la radice deve essere un array`);
        continue;
    }
    dati.forEach((cap, ci) => {
        const dove = `${nome}[${ci}]`;
        if (!stringaPiena(cap?.titolo)) errore(`${dove}: "titolo" mancante`);
        if (!Array.isArray(cap?.sezioni)) {
            errore(`${dove}: "sezioni" deve essere un array`);
            return;
        }
        capitoli++;
        cap.sezioni.forEach((sez, si) => {
            const d2 = `${dove}.sezioni[${si}]`;
            if (!stringaPiena(sez?.titolo)) errore(`${d2}: "titolo" mancante`);
            if (!Array.isArray(sez?.formule)) {
                errore(`${d2}: "formule" deve essere un array`);
                return;
            }
            sezioni++;
            sez.formule.forEach((coppia, fi) => {
                const d3 = `${d2}.formule[${fi}]`;
                if (!Array.isArray(coppia) || coppia.length !== 2) {
                    errore(`${d3}: deve essere [nome, formula]`);
                    return;
                }
                const [nomeF, formulaF] = coppia;
                if (!stringaPiena(nomeF)) errore(`${d3}: nome non valido`);
                const okStringa = stringaPiena(formulaF);
                const okElenco =
                    Array.isArray(formulaF) && formulaF.length > 0 && formulaF.every(stringaPiena);
                const okTabella = formulaF && typeof formulaF === "object" && !Array.isArray(formulaF) &&
                    Array.isArray(formulaF.intestazioni) && formulaF.intestazioni.every(stringaPiena) &&
                    Array.isArray(formulaF.righe) && formulaF.righe.length > 0 &&
                    formulaF.righe.every((riga) => Array.isArray(riga) && riga.length === formulaF.intestazioni.length && riga.every(stringaPiena));
                if (!okStringa && !okElenco && !okTabella) {
                    errore(`${d3}: la formula deve essere una stringa o un elenco non vuoto`);
                }
                formule++;
            });
        });
    });
}

if (errori) {
    console.error(`\n${errori} errore/i nei dati.`);
    process.exit(1);
}
console.log(`Dati ok: ${file.length} file, ${capitoli} capitoli, ${sezioni} sezioni, ${formule} formule.`);
