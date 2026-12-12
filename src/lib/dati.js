export const pulisci = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export const idFormula = (capitolo, sezione, nome) => `${capitolo}::${sezione}::${nome}`;

export function testoFormula(formula) {
    return Array.isArray(formula) ? formula.join("\n") : formula;
}
