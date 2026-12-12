import { idFormula } from "../lib/dati.js";
import it from "./it.js";
import en from "./en.js";
import ja from "./ja.js";
import uk from "./uk.js";

export const TESTI = { it, en, ja, uk };

export const LINGUE = [
    { codice: "it", nome: "Italiano", breve: "IT" },
    { codice: "en", nome: "English", breve: "EN" },
    { codice: "uk", nome: "Українська", breve: "UK" },
    { codice: "ja", nome: "日本語", breve: "日本語" },
];

export const CHIAVE_LINGUA = "formularium-lingua";

const FUNZIONI = {
    en: [
        [/\barccotg\b/g, "arccot"],
        [/\barcsen\b/g, "arcsin"],
        [/\barctg\b/g, "arctan"],
        [/\bsenh\b/g, "sinh"],
        [/\btgh\b/g, "tanh"],
        [/\bcotg\b/g, "cot"],
        [/\bcosec\b/g, "csc"],
        [/\bsen\b/g, "sin"],
        [/\btg\b/g, "tan"],
    ],
    ja: [
        [/\barccotg\b/g, "arccot"],
        [/\barcsen\b/g, "arcsin"],
        [/\barctg\b/g, "arctan"],
        [/\bsenh\b/g, "sinh"],
        [/\btgh\b/g, "tanh"],
        [/\bcotg\b/g, "cot"],
        [/\bcosec\b/g, "csc"],
        [/\bsen\b/g, "sin"],
        [/\btg\b/g, "tan"],
    ],
    uk: [
        [/\barccotg\b/g, "arccot"],
        [/\barcsen\b/g, "arcsin"],
        [/\barctg\b/g, "arctan"],
        [/\bsenh\b/g, "sinh"],
        [/\btgh\b/g, "tanh"],
        [/\bcotg\b/g, "cot"],
        [/\bcosec\b/g, "csc"],
        [/\bsen\b/g, "sin"],
        [/\btg\b/g, "tan"],
    ],
};

function normalizzaFunzioni(testo, lingua) {
    const regole = FUNZIONI[lingua];
    if (!regole) return testo;
    let out = testo;
    for (const [re, rep] of regole) out = out.replace(re, rep);
    return out;
}

function traduciValore(valore, lingua) {
    if (lingua === "it") return valore;
    const t = TESTI[lingua];
    const uno = (v) => t.espressioni[v] ?? normalizzaFunzioni(v, lingua);
    if (Array.isArray(valore)) return valore.map((v) => traduciValore(v, lingua));
    if (valore && typeof valore === "object") {
        return Object.fromEntries(Object.entries(valore).map(([k, v]) => [k, traduciValore(v, lingua)]));
    }
    return uno(valore);
}

export function localizza(libro, lingua) {
    if (!TESTI[lingua]) lingua = "it";
    const t = TESTI[lingua];
    return libro.map((c) => ({
        titolo: lingua === "it" ? c.titolo : (t.capitoli[c.titolo] ?? c.titolo),
        sezioni: c.sezioni.map((s) => ({
            titolo: lingua === "it" ? s.titolo : (t.sezioni[s.titolo] ?? s.titolo),
            formule: s.formule.map(([nome, formula]) => {
                const id = idFormula(c.titolo, s.titolo, nome);
                const nomeLoc = lingua === "it" ? nome : (t.nomiSpeciali?.[id] ?? t.nomi[nome] ?? nome);
                return [nomeLoc, traduciValore(formula, lingua), id];
            }),
        })),
    }));
}

export function linguaIniziale() {
    if (typeof window === "undefined") return "it";
    try {
        const salvata = localStorage.getItem(CHIAVE_LINGUA);
        if (salvata && TESTI[salvata]) return salvata;
    } catch {
        /* localStorage non disponibile */
    }
    const nav = (navigator.language || "it").toLowerCase();
    if (nav.startsWith("ja")) return "ja";
    if (nav.startsWith("uk")) return "uk";
    if (nav.startsWith("en")) return "en";
    return "it";
}
