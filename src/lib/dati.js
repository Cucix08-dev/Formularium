export const pulisci = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export const idFormula = (capitolo, sezione, nome) => `${capitolo}::${sezione}::${nome}`;

export function testoFormula(formula) {
    if (formula && !Array.isArray(formula) && typeof formula === "object") {
        return [formula.intestazioni.join(" | "), ...formula.righe.map((riga) => riga.join(" | "))].join("\n");
    }
    return Array.isArray(formula) ? formula.join("\n") : formula;
}
