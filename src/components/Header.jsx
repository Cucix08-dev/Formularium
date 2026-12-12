import React from "react";

export default function Header({ query, setQuery, apriIndice }) {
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
        </header>
    );
}
