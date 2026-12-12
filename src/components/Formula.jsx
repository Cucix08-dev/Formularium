import React, { useMemo } from "react";
import { analizza } from "../lib/frazioni.js";

function renderUnita(unita, chiave) {
    return unita.map((u, i) => {
        const k = chiave + "-" + i;
        if (u.tipo === "gruppo") {
            return (
                <React.Fragment key={k}>
                    {u.apre}
                    {renderUnita(u.interno, k)}
                    {u.chiude}
                </React.Fragment>
            );
        }
        if (u.tipo === "frazione") {
            return (
                <span key={k} className="frazione">
                    <span className="frazione-sopra">{renderUnita(u.num, k + "n")}</span>
                    <span className="frazione-sotto">{renderUnita(u.den, k + "d")}</span>
                </span>
            );
        }
        if (u.tipo === "apice") {
            return <sup key={k}>{renderUnita(u.contenuto, k + "e")}</sup>;
        }
        if (u.tipo === "limite") {
            return (
                <span key={k} className="limite">
                    <span className="limite-nome">lim</span>
                    <span className="limite-punto">{renderUnita(u.punto, k + "p")}</span>
                </span>
            );
        }
        if (u.tipo === "testo" && u.valore.includes("_")) {
            const pos = u.valore.indexOf("_");
            return (
                <React.Fragment key={k}>
                    {u.valore.slice(0, pos)}
                    <sub>{u.valore.slice(pos + 1)}</sub>
                </React.Fragment>
            );
        }
        return u.valore;
    });
}

export default function Formula({ testo }) {
    const contenuto = useMemo(() => renderUnita(analizza(testo), "f"), [testo]);
    return <>{contenuto}</>;
}
