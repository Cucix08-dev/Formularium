import React from "react";

export default function Indice({ struttura, pagina, totale, vai, aperto, chiusura }) {
    const classi = ["indice"];
    if (aperto) classi.push("aperto");
    if (chiusura) classi.push("chiudendo");
    return (
        <aside className={classi.join(" ")}>
            <div className="indice-interno">
                <div className="indice-testa">
                    <h2>Indice</h2>
                    <span>{totale} pagine</span>
                </div>
                <nav className="indice-lista">
                    {struttura.map((c, i) => {
                        const attivo = pagina >= c.inizio && pagina < c.inizio + c.sezioni.length;
                        const ritardo = chiusura ? (struttura.length - 1 - i) * 20 : i * 45;
                        return (
                            <div
                                key={c.titolo}
                                className={attivo ? "capitolo attivo" : "capitolo"}
                                style={{ animationDelay: `${ritardo}ms` }}
                            >
                                <button
                                    className="capitolo-titolo"
                                    onClick={() => vai(c.inizio)}
                                    aria-current={attivo ? "page" : undefined}
                                >
                                    <span className="num">{i + 1}</span>
                                    <span className="nome">{c.titolo}</span>
                                </button>
                                {attivo && (
                                    <div className="sezioni">
                                        {c.sezioni.map((s) => (
                                            <button
                                                key={s.titolo}
                                                className={s.pagina === pagina ? "sezione attiva" : "sezione"}
                                                onClick={() => vai(s.pagina)}
                                                aria-current={s.pagina === pagina ? "page" : undefined}
                                            >
                                                {s.titolo}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </nav>
            </div>
        </aside>
    );
}
