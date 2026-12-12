import React, { useEffect, useState } from "react";

function temaIniziale() {
    if (typeof document === "undefined") return "light";
    const t = document.documentElement.dataset.theme;
    if (t === "light" || t === "dark") return t;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
    return "light";
}

export default function Header({ query, setQuery, apriIndice, soloPreferiti, togglePreferiti, numeroPreferiti }) {
    const [tema, setTema] = useState(temaIniziale);

    useEffect(() => {
        document.documentElement.dataset.theme = tema;
        try {
            localStorage.setItem("formularium-tema", tema);
        } catch {
            /* localStorage non disponibile */
        }
    }, [tema]);

    return (
        <header>
            <div className="header-sinistra">
                <button className="menu" onClick={apriIndice} aria-label="Apri indice">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <line x1="3" y1="12" x2="21" y2="12" />
                        <line x1="3" y1="18" x2="21" y2="18" />
                    </svg>
                </button>
                <strong>Formularium</strong>
            </div>
            <label className="ricerca">
                <svg className="icona-ricerca" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <line x1="16.5" y1="16.5" x2="21" y2="21" />
                </svg>
                <input
                    type="search"
                    aria-label="Cerca un argomento"
                    placeholder="Cerca un argomento o una formula"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </label>
            <div className="header-destra">
                <button
                    type="button"
                    className={soloPreferiti ? "strumento attivo" : "strumento"}
                    onClick={togglePreferiti}
                    aria-pressed={soloPreferiti}
                    aria-label="Mostra i preferiti"
                    title="Preferiti"
                >
                    <span aria-hidden="true">★</span>
                    {numeroPreferiti > 0 && <span className="conteggio">{numeroPreferiti}</span>}
                </button>
                <button
                    type="button"
                    className="strumento"
                    onClick={() => setTema((t) => (t === "dark" ? "light" : "dark"))}
                    aria-label={tema === "dark" ? "Passa al tema chiaro" : "Passa al tema scuro"}
                    title={tema === "dark" ? "Tema chiaro" : "Tema scuro"}
                >
                    <span aria-hidden="true">{tema === "dark" ? "☀" : "☾"}</span>
                </button>
            </div>
        </header>
    );
}
