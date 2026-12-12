const FUNZIONI = new Set([
    "arcsen", "arccos", "arctg", "arccotg",
    "senh", "cosh", "tgh",
    "sen", "cos", "tg", "cotg", "sec", "cosec",
    "ln", "log",
    "arcsin", "arctan", "arccot",
    "arsinh", "arcosh", "artanh",
    "sinh", "tanh",
    "sin", "tan", "cot", "csc",
]);

const OPERATORI = new Set([
    "=", "+", "−", "-", "±", "∓", "·", "×", "÷", "/",
    "<", ">", "≤", "≥", "≠", "≈", "⇔", "⇒", "→",
    ":", ";", ",", "^", "∫", "Σ", "∏",
]);

const CHIUSURE = { "(": ")", "[": "]", "{": "}" };

const isSpazio = (c) => /\s/.test(c);
const isApertura = (c) => c === "(" || c === "[" || c === "{";
const isChiusura = (c) => c === ")" || c === "]" || c === "}";
const isOperatore = (c) => OPERATORI.has(c);

function isModificatore(c) {
    const n = c.codePointAt(0);
    if (n >= 0x2070 && n <= 0x209f) return true;
    if (n === 0x00b2 || n === 0x00b3 || n === 0x00b9) return true;
    if (n >= 0x1d2c && n <= 0x1d6a) return true;
    return false;
}

function èIndiceRadice(c) {
    const n = c.codePointAt(0);
    return n === 0x207f || (n >= 0x1d2c && n <= 0x1d6a);
}

function nomeFunzione(v) {
    let i = 0;
    while (i < v.length && /[A-Za-z]/.test(v[i])) i++;
    return v.slice(0, i);
}

function èFunzioneBase(v) {
    const nome = nomeFunzione(v);
    if (!FUNZIONI.has(nome)) return false;
    const resto = v.slice(nome.length);
    if (resto === "") return true;
    if (/^_[A-Za-z0-9]+$/.test(resto)) return true;
    for (const c of resto) {
        if (!isModificatore(c)) return false;
    }
    return true;
}

function iniziaConFunzione(unita, inizio) {
    const u = unita[inizio];
    return Boolean(u && u.tipo === "testo" && FUNZIONI.has(nomeFunzione(u.valore)));
}

const èNumeroPuro = (v) => /^\d+(\.\d+)?$/.test(v);

function èUnario(unita, idx) {
    const prev = idx - 1;
    if (prev < 0) return true;
    const u = unita[prev];
    return u.tipo === "spazio" || u.tipo === "operatore";
}

function trovaChiusura(str, start, apre, chiude) {
    let livello = 0;
    for (let i = start; i < str.length; i++) {
        if (str[i] === apre) livello++;
        else if (str[i] === chiude) {
            livello--;
            if (livello === 0) return i;
        }
    }
    return str.length;
}

function tokenizza(str) {
    const unita = [];
    let i = 0;
    while (i < str.length) {
        const c = str[i];
        if (isApertura(c)) {
            const chiude = CHIUSURE[c];
            const fine = trovaChiusura(str, i, c, chiude);
            const interno = processa(tokenizza(str.slice(i + 1, fine)));
            unita.push({ tipo: "gruppo", apre: c, chiude, interno });
            i = fine + 1;
        } else if (c === "|") {
            const fine = str.indexOf("|", i + 1);
            if (fine === -1) {
                unita.push({ tipo: "testo", valore: "|" });
                i++;
            } else {
                const interno = processa(tokenizza(str.slice(i + 1, fine)));
                unita.push({ tipo: "gruppo", apre: "|", chiude: "|", interno });
                i = fine + 1;
            }
        } else if (c === "^") {
            const j = i + 1;
            if (j < str.length && isApertura(str[j])) {
                const chiude = CHIUSURE[str[j]];
                const fine = trovaChiusura(str, j, str[j], chiude);
                const contenuto = processa(tokenizza(str.slice(j + 1, fine)));
                unita.push({ tipo: "apice", contenuto });
                i = fine + 1;
            } else {
                let k = j;
                while (
                    k < str.length &&
                    !isSpazio(str[k]) &&
                    !isApertura(str[k]) &&
                    !isChiusura(str[k]) &&
                    str[k] !== "|" &&
                    !isOperatore(str[k])
                ) {
                    k++;
                }
                if (k === j) {
                    unita.push({ tipo: "testo", valore: "^" });
                    i++;
                } else {
                    const contenuto = processa(tokenizza(str.slice(j, k)));
                    unita.push({ tipo: "apice", contenuto });
                    i = k;
                }
            }
        } else if (c === "√") {
            const precedente = unita[unita.length - 1];
            let indice = [];
            if (precedente && precedente.tipo === "testo") {
                const caratteri = Array.from(precedente.valore);
                const ultimo = caratteri[caratteri.length - 1];
                if (ultimo && èIndiceRadice(ultimo)) {
                    indice = [{ tipo: "testo", valore: ultimo }];
                    caratteri.pop();
                    if (caratteri.length) precedente.valore = caratteri.join("");
                    else unita.pop();
                }
            }
            const inizio = i + 1;
            if (inizio < str.length && isApertura(str[inizio])) {
                const chiude = CHIUSURE[str[inizio]];
                const fine = trovaChiusura(str, inizio, str[inizio], chiude);
                const interno = processa(tokenizza(str.slice(inizio + 1, fine)));
                unita.push({ tipo: "radice", indice, interno });
                i = fine + 1;
            } else {
                let fine = inizio;
                while (
                    fine < str.length &&
                    !isSpazio(str[fine]) &&
                    !isApertura(str[fine]) &&
                    !isChiusura(str[fine]) &&
                    str[fine] !== "|" &&
                    str[fine] !== "√" &&
                    !isOperatore(str[fine])
                ) {
                    fine++;
                }
                if (fine === inizio) {
                    unita.push({ tipo: "testo", valore: "√" });
                    i++;
                } else {
                    const interno = processa(tokenizza(str.slice(inizio, fine)));
                    unita.push({ tipo: "radice", indice, interno });
                    i = fine;
                }
            }
        } else if (isSpazio(c)) {
            let j = i;
            while (j < str.length && isSpazio(str[j])) j++;
            unita.push({ tipo: "spazio", valore: str.slice(i, j) });
            i = j;
        } else if (isOperatore(c)) {
            unita.push({ tipo: "operatore", valore: c });
            i++;
        } else if (isChiusura(c)) {
            unita.push({ tipo: "testo", valore: c });
            i++;
        } else {
            let j = i;
            while (
                j < str.length &&
                !isSpazio(str[j]) &&
                !isApertura(str[j]) &&
                !isChiusura(str[j]) &&
                str[j] !== "|" &&
                str[j] !== "√" &&
                !isOperatore(str[j])
            ) {
                j++;
            }
            unita.push({ tipo: "testo", valore: str.slice(i, j) });
            i = j;
        }
    }
    return unita;
}

function raccogliAdiacenti(unita, inizio) {
    let fine = inizio;
    while (fine < unita.length) {
        const u = unita[fine];
        if (u.tipo === "testo" || u.tipo === "gruppo" || u.tipo === "apice" || u.tipo === "radice") {
            fine++;
            continue;
        }
        break;
    }
    return fine;
}

function raccogliDestra(unita, inizio) {
    if (inizio >= unita.length) return inizio;
    const primo = unita[inizio];
    if (primo.tipo !== "testo" && primo.tipo !== "gruppo" && primo.tipo !== "apice" && primo.tipo !== "radice")
        return inizio;
    let fine = raccogliAdiacenti(unita, inizio);
    if (fine === inizio + 1 && primo.tipo === "testo" && èFunzioneBase(primo.valore)) {
        let q = fine;
        if (q < unita.length && unita[q].tipo === "spazio") {
            let r = q;
            while (r < unita.length && unita[r].tipo === "spazio") r++;
            if (r < unita.length && (unita[r].tipo === "testo" || unita[r].tipo === "gruppo")) {
                fine = raccogliAdiacenti(unita, r);
            }
        }
    }
    return fine;
}

function raccogliSinistra(unita, fine) {
    let p = fine - 1;
    if (p < 0) return fine;
    const u = unita[p];
    if (u.tipo !== "testo" && u.tipo !== "gruppo" && u.tipo !== "apice" && u.tipo !== "radice") return fine;
    let inizio = p;
    while (inizio > 0) {
        const prev = inizio - 1;
        const pu = unita[prev];
        if (pu.tipo === "spazio") {
            let q = prev;
            while (q >= 0 && unita[q].tipo === "spazio") q--;
            if (q < 0) break;
            const qu = unita[q];
            if (qu.tipo === "testo" && èFunzioneBase(qu.valore)) {
                inizio = q;
                continue;
            }
            if (
                qu.tipo === "testo" &&
                èNumeroPuro(qu.valore) &&
                iniziaConFunzione(unita, inizio) &&
                (q - 1 < 0 || unita[q - 1].tipo === "spazio")
            ) {
                inizio = q;
                continue;
            }
            break;
        }
        if (pu.tipo === "testo" || pu.tipo === "gruppo" || pu.tipo === "apice" || pu.tipo === "radice") {
            inizio = prev;
            continue;
        }
        if (pu.tipo === "operatore" && (pu.valore === "−" || pu.valore === "-") && èUnario(unita, prev)) {
            inizio = prev;
            continue;
        }
        break;
    }
    return inizio;
}

function trovaLimite(unita, i) {
    let j = i + 1;
    while (j < unita.length && unita[j].tipo === "spazio") j++;
    if (j >= unita.length || unita[j].tipo !== "testo") return null;
    if (!/^[A-Za-z][A-Za-z0-9₀-₉⁻⁺]*$/.test(unita[j].valore)) return null;
    let k = j + 1;
    while (k < unita.length && unita[k].tipo === "spazio") k++;
    if (k >= unita.length || unita[k].tipo !== "operatore" || unita[k].valore !== "→") return null;
    let t = k + 1;
    while (t < unita.length && unita[t].tipo === "spazio") t++;
    if (t >= unita.length) return null;
    let targetEnd;
    if (unita[t].tipo === "testo") {
        targetEnd = t + 1;
    } else if (
        unita[t].tipo === "operatore" &&
        (unita[t].valore === "+" || unita[t].valore === "−" || unita[t].valore === "-") &&
        t + 1 < unita.length &&
        unita[t + 1].tipo === "testo"
    ) {
        targetEnd = t + 2;
    } else {
        return null;
    }
    return { varStart: j, targetEnd };
}

function raggruppaLimiti(unita) {
    const fuori = [];
    let i = 0;
    while (i < unita.length) {
        const u = unita[i];
        if (u.tipo === "testo" && u.valore === "lim") {
            const r = trovaLimite(unita, i);
            if (r) {
                fuori.push({ tipo: "limite", punto: unita.slice(r.varStart, r.targetEnd) });
                i = r.targetEnd;
                continue;
            }
        }
        fuori.push(u);
        i++;
    }
    return fuori;
}

function intervalloNumeratore(unita, idx) {
    let fine = idx;
    while (fine - 1 >= 0 && unita[fine - 1].tipo === "spazio") fine--;
    return { inizio: raccogliSinistra(unita, fine), fine };
}

function intervalloDenominatore(unita, idx) {
    let inizio = idx + 1;
    while (inizio < unita.length && unita[inizio].tipo === "spazio") inizio++;
    return { inizio, fine: raccogliDestra(unita, inizio) };
}

function processa(unita) {
    unita = raggruppaLimiti(unita);
    const idx = unita.findIndex((u) => u.tipo === "operatore" && u.valore === "/");
    if (idx === -1) return unita;
    const num = intervalloNumeratore(unita, idx);
    const den = intervalloDenominatore(unita, idx);
    if (num.inizio >= num.fine || den.inizio >= den.fine) {
        const copia = unita.slice();
        copia[idx] = { tipo: "testo", valore: "/" };
        return processa(copia);
    }
    const nuove = [
        ...unita.slice(0, num.inizio),
        {
            tipo: "frazione",
            num: processa(unita.slice(num.inizio, num.fine)),
            den: processa(unita.slice(den.inizio, den.fine)),
        },
        ...unita.slice(den.fine),
    ];
    return processa(nuove);
}

export function analizza(testo) {
    return processa(tokenizza(testo));
}
