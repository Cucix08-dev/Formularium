import React, { useMemo } from "react";
import { analizza } from "../lib/frazioni.js";
import { evidenzia } from "../lib/evidenzia.jsx";

function renderUnita(unita, chiave, query) {
    return unita.map((u, i) => {
        const k = chiave + "-" + i;
        if (u.tipo === "gruppo") {
            return (
                <React.Fragment key={k}>
                    {u.apre}
                    {renderUnita(u.interno, k, query)}
                    {u.chiude}
                </React.Fragment>
            );
        }
        if (u.tipo === "frazione") {
            return (
                <span key={k} className="frazione">
                    <span className="frazione-sopra">{renderUnita(u.num, k + "n", query)}</span>
                    <span className="frazione-sotto">{renderUnita(u.den, k + "d", query)}</span>
                </span>
            );
        }
        if (u.tipo === "apice") {
            return <sup key={k}>{renderUnita(u.contenuto, k + "e", query)}</sup>;
        }
        if (u.tipo === "limite") {
            return (
                <span key={k} className="limite">
                    <span className="limite-nome">lim</span>
                    <span className="limite-punto">{renderUnita(u.punto, k + "p", query)}</span>
                </span>
            );
        }
        if (u.tipo === "radice") {
            return (
                <span key={k} className="radice">
                    {u.indice.length > 0 && (
                        <span className="radice-indice">
                            {renderUnita(
                                u.indice.map((indice) =>
                                    indice.tipo === "testo" && indice.valore === "ⁿ"
                                        ? { ...indice, valore: "n" }
                                        : indice,
                                ),
                                k + "i",
                                query,
                            )}
                        </span>
                    )}
                    <span className="radice-segno" aria-hidden="true">
                        √
                    </span>
                    <span className="radice-contenuto">{renderUnita(u.interno, k + "r", query)}</span>
                </span>
            );
        }
        if (u.tipo === "testo" && u.valore.includes("_")) {
            const pos = u.valore.indexOf("_");
            return (
                <React.Fragment key={k}>
                    {evidenzia(u.valore.slice(0, pos), query)}
                    <sub>{evidenzia(u.valore.slice(pos + 1), query)}</sub>
                </React.Fragment>
            );
        }
        if (u.tipo === "testo") {
            return <React.Fragment key={k}>{evidenzia(u.valore, query)}</React.Fragment>;
        }
        return u.valore;
    });
}

export default function Formula({ testo, query = "" }) {
    const contenuto = useMemo(() => renderUnita(analizza(testo), "f", query), [testo, query]);
    return (
        <span className="formula" role="math" aria-label={testo}>
            {contenuto}
        </span>
    );
}
