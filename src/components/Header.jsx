import React, { useEffect, useRef, useState } from "react";
import { LINGUE } from "../i18n/index.js";

function temaIniziale() {
    if (typeof document === "undefined") return "light";
    const tema = document.documentElement.dataset.theme;
    if (tema === "light" || tema === "dark") return tema;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function Header({ query, setQuery, apriIndice, soloPreferiti, togglePreferiti, numeroPreferiti, testi, lingua, setLingua, apriPdf }) {
    const [tema, setTema] = useState(temaIniziale);
    const [strumentiAperti, setStrumentiAperti] = useState(false);
    const [lingueAperte, setLingueAperte] = useState(false);
    const [simbolo, setSimbolo] = useState(0);
    const strumentiRef = useRef(null);
    const linguaRef = useRef(null);
    const bottoneLingua = useRef(null);

    useEffect(() => {
        document.documentElement.dataset.theme = tema;
        try { localStorage.setItem("formularium-tema", tema); } catch { /* localStorage non disponibile */ }
    }, [tema]);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
        const timer = window.setInterval(() => setSimbolo((corrente) => 1 - corrente), 2400);
        return () => window.clearInterval(timer);
    }, []);

    useEffect(() => {
        if (!strumentiAperti) return undefined;
        const fuori = (e) => { if (!strumentiRef.current?.contains(e.target)) setStrumentiAperti(false); };
        document.addEventListener("pointerdown", fuori);
        return () => document.removeEventListener("pointerdown", fuori);
    }, [strumentiAperti]);

    const corrente = LINGUE.find((l) => l.codice === lingua) ?? LINGUE[0];
    const scegliLingua = (codice) => { setLingua(codice); setLingueAperte(false); bottoneLingua.current?.focus(); };

    return (
        <header>
            <div className="header-sinistra">
                <button className="menu" onClick={apriIndice} aria-label={testi.apriIndice}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
                </button>
                <strong className="marchio">
                    <span key={simbolo} className="marchio-simbolo" aria-hidden="true">{simbolo === 0 ? "∑" : "∫"}</span>
                    Formularium
                </strong>
            </div>
            <label className="ricerca">
                <svg className="icona-ricerca" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><line x1="16.5" y1="16.5" x2="21" y2="21" /></svg>
                <input type="search" aria-label={testi.ricercaLabel} placeholder={testi.ricercaPlaceholder} value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
            <div className="header-destra">
                <div className="strumenti-wrap" ref={strumentiRef}>
                    <button type="button" className="strumento bottone-strumenti" onClick={() => setStrumentiAperti((v) => !v)} aria-expanded={strumentiAperti} aria-label={testi.strumenti} title={testi.strumenti}>
                        <span aria-hidden="true">☰</span><span className="strumenti-etichetta">{testi.strumenti}</span>
                    </button>
                    {strumentiAperti && <div className="pannello-strumenti">
                        <button type="button" className={soloPreferiti ? "strumento attivo" : "strumento"} onClick={togglePreferiti} aria-pressed={soloPreferiti}>
                            <span aria-hidden="true">★</span> {testi.preferitiTitolo} {numeroPreferiti > 0 && <span className="conteggio">{numeroPreferiti}</span>}
                        </button>
                        <div className="selettore-lingua-wrap" ref={linguaRef}>
                            <button ref={bottoneLingua} type="button" className="selettore-lingua" onClick={() => setLingueAperte((v) => !v)} aria-haspopup="listbox" aria-expanded={lingueAperte} aria-label={testi.lingua}>
                                <span>{testi.lingua}: {corrente.nome}</span><span className="freccia" aria-hidden="true" />
                            </button>
                            {lingueAperte && <ul className="menu-lingue" role="listbox" aria-label={testi.lingua}>
                                {LINGUE.map((l) => <li key={l.codice} role="option" aria-selected={l.codice === lingua} tabIndex={0} className={l.codice === lingua ? "lingua attiva" : "lingua"} onClick={() => scegliLingua(l.codice)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") scegliLingua(l.codice); }}>
                                    <span className="lingua-nome">{l.nome}</span><span className="lingua-breve">{l.breve}</span>{l.codice === lingua && <span className="segno" aria-hidden="true">✓</span>}
                                </li>)}
                            </ul>}
                        </div>
                        <button type="button" className="strumento" onClick={() => setTema((t) => t === "dark" ? "light" : "dark")} aria-label={tema === "dark" ? testi.temaChiaro : testi.temaScuro}>
                            <span aria-hidden="true">{tema === "dark" ? "☀" : "☾"}</span> {tema === "dark" ? testi.temaChiaroTitolo : testi.temaScuroTitolo}
                        </button>
                        <button type="button" className="strumento esporta-pdf" onClick={() => { setStrumentiAperti(false); apriPdf(); }}>
                            <span aria-hidden="true">⇩</span> {testi.scaricaPdf}
                        </button>
                    </div>}
                </div>
            </div>
        </header>
    );
}
