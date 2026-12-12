import React, { useEffect, useRef } from "react";

export default function Indice({ struttura, pagina, totale, vai, aperto, chiudi, testi }) {
    const ref = useRef(null);

    useEffect(() => {
        if (!aperto) return;
        const mq = window.matchMedia("(max-width: 760px)");
        if (!mq.matches) return;
        const el = ref.current;
        if (!el) return;

        const focusabili = () =>
            el.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const primi = focusabili();
        if (primi.length) primi[0].focus();

        const onKey = (e) => {
            if (e.key !== "Tab") return;
            const f = focusabili();
            if (!f.length) return;
            const primo = f[0];
            const ultimo = f[f.length - 1];
            if (e.shiftKey && document.activeElement === primo) {
                e.preventDefault();
                ultimo.focus();
            } else if (!e.shiftKey && document.activeElement === ultimo) {
                e.preventDefault();
                primo.focus();
            }
        };
        el.addEventListener("keydown", onKey);
        return () => el.removeEventListener("keydown", onKey);
    }, [aperto]);

    return (
        <aside ref={ref} className={aperto ? "indice aperto" : "indice"} aria-label={testi.indiceLabel}>
            <div className="indice-interno">
                <div className="indice-testa">
                    <h2>{testi.indice}</h2>
                    <span>{testi.pagine(totale)}</span>
                    <button type="button" className="chiudi-indice" onClick={chiudi} aria-label={testi.chiudiIndice}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <line x1="5" y1="5" x2="19" y2="19" />
                            <line x1="19" y1="5" x2="5" y2="19" />
                        </svg>
                    </button>
                </div>
                <nav className="indice-lista">
                    {struttura.map((c, i) => {
                        const attivo = pagina >= c.inizio && pagina < c.inizio + c.sezioni.length;
                        return (
                            <div
                                key={c.titolo}
                                className={attivo ? "capitolo attivo" : "capitolo"}
                                style={{ animationDelay: `${i * 45}ms` }}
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
