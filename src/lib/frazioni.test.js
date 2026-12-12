import { describe, expect, it } from "vitest";
import { analizza } from "./frazioni.js";

describe("analizza", () => {
    it("restituisce un array vuoto per stringa vuota", () => {
        expect(analizza("")).toEqual([]);
    });

    it("tokenizza il testo semplice", () => {
        const r = analizza("a+b");
        expect(r.map((u) => u.tipo)).toEqual(["testo", "operatore", "testo"]);
    });

    it("riconosce una frazione semplice", () => {
        const r = analizza("a/b");
        expect(r).toHaveLength(1);
        expect(r[0].tipo).toBe("frazione");
        expect(r[0].num).toEqual([{ tipo: "testo", valore: "a" }]);
        expect(r[0].den).toEqual([{ tipo: "testo", valore: "b" }]);
    });

    it("riconosce un apice", () => {
        const r = analizza("a^2");
        expect(r[1].tipo).toBe("apice");
        expect(r[1].contenuto).toEqual([{ tipo: "testo", valore: "2" }]);
    });

    it("raggruppa le parentesi", () => {
        const r = analizza("(a+b)");
        expect(r[0].tipo).toBe("gruppo");
        expect(r[0].apre).toBe("(");
        expect(r[0].chiude).toBe(")");
    });

    it("riconosce un limite", () => {
        const r = analizza("lim x → 0");
        expect(r[0].tipo).toBe("limite");
    });

    it("gestisce frazioni con espressioni tra parentesi", () => {
        const r = analizza("(a+b)/c");
        expect(r[0].tipo).toBe("frazione");
        expect(r[0].num[0].tipo).toBe("gruppo");
    });

    it("non va in errore con più divisioni", () => {
        expect(() => analizza("a/b/c")).not.toThrow();
        expect(analizza("a/b/c")[0].tipo).toBe("frazione");
    });

    it("riconosce il valore assoluto", () => {
        const r = analizza("|x|");
        expect(r[0].tipo).toBe("gruppo");
        expect(r[0].apre).toBe("|");
    });
});
