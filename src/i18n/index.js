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

const PAROLE_UCRAINE = [
    ["discontinuità", "розрив неперервності"], ["permutazioni", "перестановки"], ["combinazioni", "комбінації"],
    ["disposizioni", "розміщення"], ["disuguaglianza", "нерівність"], ["disequazione", "нерівність"],
    ["equazione", "рівняння"], ["integrale", "інтеграл"], ["integrali", "інтеграли"],
    ["esponenziale", "експонента"], ["logaritmo", "логарифм"], ["logaritmi", "логарифми"],
    ["arcoseno", "арксинус"], ["arcocoseno", "арккосинус"], ["arcotangente", "арктангенс"],
    ["arcocotangente", "арккотангенс"], ["cotangente", "котангенс"], ["cosecante", "косеканс"],
    ["secante", "секанс"], ["tangente", "тангенс"], ["coseno", "косинус"], ["seno", "синус"],
    ["radici", "корені"], ["radice", "корінь"], ["potenze", "степенів"], ["potenza", "степінь"],
    ["quadrato", "квадрат"], ["quadrati", "квадратів"], ["cubo", "куб"], ["trinomio", "тричлен"],
    ["binomio", "двочлен"], ["somma", "сума"], ["prodotto", "добуток"], ["differenza", "різниця"],
    ["quoziente", "частка"], ["frazione", "дріб"], ["valore", "значення"], ["assoluto", "абсолютний"],
    ["teorema", "теорема"], ["criterio", "ознака"], ["confronto", "порівняння"], ["convergenza", "збіжність"],
    ["convergenze", "збіжності"], ["convergenza", "збіжність"], ["convergenza assoluta", "абсолютна збіжність"],
    ["geometrica", "геометрична"], ["armonica", "гармонічна"], ["serie", "ряд"], ["serie", "ряди"],
    ["progressione", "прогресія"], ["aritmetica", "арифметична"], ["monotonia", "монотонність"],
    ["limite", "границя"], ["limiti", "границі"], ["asintoto", "асимптота"], ["asintoti", "асимптоти"],
    ["verticale", "вертикальна"], ["orizzontale", "горизонтальна"], ["obliquo", "похила"],
    ["continuità", "неперервність"], ["derivata", "похідна"], ["derivate", "похідні"],
    ["differenziale", "диференціал"], ["funzione", "функція"], ["inversa", "обернена"],
    ["costante", "стала"], ["concavità", "увігнутість"], ["flesso", "точка перегину"],
    ["retta", "пряма"], ["normale", "нормаль"], ["tangente", "дотична"], ["area", "площа"],
    ["volume", "об'єм"], ["raggio", "радіус"], ["circonferenza", "коло"], ["arco", "дуга"],
    ["settore", "сектор"], ["corona", "кільце"], ["triangolo", "трикутник"], ["rettangolo", "прямокутник"],
    ["trapezio", "трапеція"], ["rombo", "ромб"], ["parallelogramma", "паралелограм"],
    ["parallelepipedo", "паралелепіпед"], ["cilindro", "циліндр"], ["cono", "конус"],
    ["piramide", "піраміда"], ["sfera", "сфера"], ["prisma", "призма"], ["ellisse", "еліпс"],
    ["iperbole", "гіпербола"], ["parabola", "парабола"], ["vertice", "вершина"], ["fuoco", "фокус"],
    ["direttrice", "директриса"], ["eccentricità", "ексцентриситет"], ["classificazione", "класифікація"],
    ["distanza", "відстань"], ["punto", "точка"], ["punti", "точки"], ["rette", "прямі"],
    ["angolo", "кут"], ["angoli", "кути"], ["gradi", "градуси"], ["radianti", "радіани"],
    ["periodicità", "періодичність"], ["quadrante", "чверть"], ["identità", "тотожність"],
    ["duplicazione", "подвійний кут"], ["bisezione", "половинний кут"], ["triplicazione", "потрійний кут"],
    ["parametrica", "параметрична"], ["parametro", "параметр"], ["linearità", "лінійність"],
    ["binomiale", "біноміальна"], ["probabilità", "ймовірність"], ["evento", "подія"],
    ["complementare", "доповняльна"], ["incompatibili", "несумісні"], ["indipendenti", "незалежні"],
    ["mediana", "медіана"], ["varianza", "дисперсія"], ["media", "середнє"], ["distribuzione", "розподіл"],
    ["uniforme", "рівномірний"], ["normale", "нормальний"], ["campionaria", "вибіркова"],
    ["notazione", "запис"], ["scientifica", "науковий"], ["divisibilità", "подільність"],
    ["insieme", "множина"], ["sottoinsieme", "підмножина"], ["negazione", "заперечення"],
    ["quantificatori", "квантори"], ["esistenziale", "існування"], ["operazioni", "операції"],
    ["frazioni", "дроби"], ["potenze", "степені"], ["valore", "значення"], ["cambio", "заміна"],
    ["sostituzione", "підстановка"], ["generalizzato", "узагальнений"], ["generico", "загальний"],
    ["generalizzata", "узагальнена"], ["definito", "визначений"], ["improprio", "невласний"],
    ["semplici", "прості"], ["laterali", "односторонні"], ["zeri", "нулі"], ["zero", "нуль"],
    ["molteplicità", "кратність"], ["dominio", "область визначення"], ["segni", "знаки"], ["segno", "знак"],
    ["dispari", "непарний"], ["pari", "парний"], ["pari", "парний"], ["seno", "синус"],
    ["oscillante", "коливається"], ["continua", "неперервна"], ["continui", "неперервні"],
    ["derivabile", "диференційовна"], ["ammette", "має"], ["massimo", "максимум"], ["minimo", "мінімум"],
    ["assume", "набуває"], ["valori", "значень"], ["tra", "між"], ["entrambi", "обидва"],
    ["finiti", "скінченні"], ["esiste", "існує"], ["convessa", "опукла"], ["convesso", "опуклий"],
    ["concava", "увігнута"], ["concavo", "увігнутий"], ["scomposto", "розкладений"],
    ["fattori", "множники"], ["lineari", "лінійні"], ["quadratici", "квадратичні"],
    ["semiperimetro", "півпериметр"], ["apotema", "апофема"], ["proiezione", "проєкція"],
    ["ipotenusa", "гіпотенуза"], ["soluzione", "розв'язок"], ["soluzioni", "розв'язки"],
    ["intersezione", "перетин"], ["insiemi", "множини"], ["centro", "центр"], ["sostituire", "підставити"],
    ["mcd", "НСД"], ["mcm", "НСК"], ["necessaria", "необхідна"], ["comportamento", "поведінка"],
    ["tutti", "усі"], ["variabile", "змінна"], ["eliminare", "виключити"], ["operazioni", "операції"],
];

function traduciFormulaUcraina(testo) {
    let risultato = testo;
    for (const [italiano, ucraino] of PAROLE_UCRAINE) {
        const re = new RegExp(`(?<![\\p{L}\\p{N}])${italiano}(?![\\p{L}\\p{N}])`, "giu");
        risultato = risultato.replace(re, ucraino);
    }
    const frasi = [
        [/\bsi pone\b/giu, "позначимо"],
        [/\bcasi favorevoli\b/giu, "сприятливі випадки"],
        [/\bcasi possibili\b/giu, "усі можливі випадки"],
        [/\bstesso comportamento\b/giu, "однакова поведінка"],
        [/\binsiemi soluzione\b/giu, "множини розв'язків"],
        [/\bsingole disequazioni\b/giu, "окремих нерівностей"],
        [/\bconverge\b/giu, "збігається"], [/\bdiverge\b/giu, "розбігається"],
        [/\bcrescente\b/giu, "зростає"], [/\bdecrescente\b/giu, "спадає"],
        [/\bse\b/giu, "якщо"], [/\bper\b/giu, "для"], [/\bcon\b/giu, "з"],
        [/\bè\b/giu, "є"], [/\bpari\b/giu, "парне"], [/\bdispari\b/giu, "непарне"],
        [/\bstesso carattere\b/giu, "однаковий характер збіжності"],
        [/\binconcludente\b/giu, "ознака не дає висновку"],
    ];
    for (const [re, sostituzione] of frasi) risultato = risultato.replace(re, sostituzione);
    return risultato;
}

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
    const uno = (v) => {
        if (t.espressioni[v]) return t.espressioni[v];
        const normalizzata = normalizzaFunzioni(v, lingua);
        return lingua === "uk" ? traduciFormulaUcraina(normalizzata) : normalizzata;
    };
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
                const nomeLoc = lingua === "it" ? nome : (t.nomiSpeciali?.[id] ?? t.nomi[nome] ?? (lingua === "uk" ? traduciFormulaUcraina(nome) : nome));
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
