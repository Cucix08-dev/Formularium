import React, { useCallback, useEffect, useRef, useState } from "react";
import Formula from "./Formula.jsx";
import { idFormula, testoFormula } from "../lib/dati.js";
import { evidenzia } from "../lib/evidenzia.jsx";
import TabellaFormula from "./TabellaFormula.jsx";

function copiaTesto(testo) {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(testo);
    }
    const area = document.createElement("textarea");
    area.value = testo;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
        document.execCommand("copy");
    } finally {
        document.body.removeChild(area);
    }
    return Promise.resolve();
}

export default function Formule({ formule, capitolo, sezione, query = "", preferiti, togglePreferito, testi }) {
    const [copiato, setCopiato] = useState(null);
    const timer = useRef(null);

    useEffect(() => () => clearTimeout(timer.current), []);

    const copia = useCallback((id, testo) => {
        Promise.resolve(copiaTesto(testo)).then(() => {
            setCopiato(id);
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setCopiato(null), 1500);
        });
    }, []);

    return (
        <dl>
            {formule.map(([nome, formula, idForzato]) => {
                const id = idForzato ?? idFormula(capitolo, sezione, nome);
                const attivo = preferiti ? preferiti.has(id) : false;
                const testo = testoFormula(formula);
                return (
                    <div key={nome} className="formula-riga">
                        <dt>{evidenzia(nome, query)}</dt>
                        <dd>
                            {formula && !Array.isArray(formula) && typeof formula === "object" ? (
                                <TabellaFormula dati={formula} query={query} />
                            ) : Array.isArray(formula) ? (
                                <ol className="passi">
                                    {formula.map((passo, i) => (
                                        <li key={i}>
                                            <Formula testo={passo} query={query} />
                                        </li>
                                    ))}
                                </ol>
                            ) : (
                                <Formula testo={formula} query={query} />
                            )}
                            <span className="azioni">
                                <button
                                    type="button"
                                    className="azione"
                                    onClick={() => copia(id, testo)}
                                    aria-label={testi.copiaAria(nome)}
                                >
                                    {copiato === id ? testi.copiata : testi.copia}
                                </button>
                                {togglePreferito && (
                                    <button
                                        type="button"
                                        className={attivo ? "azione preferito attivo" : "azione preferito"}
                                        onClick={() => togglePreferito(id)}
                                        aria-pressed={attivo}
                                        aria-label={
                                            attivo
                                                ? testi.rimuoviPreferitoAria(nome)
                                                : testi.aggiungiPreferitoAria(nome)
                                        }
                                        title={attivo ? testi.rimuoviPreferito : testi.aggiungiPreferito}
                                    >
                                        {attivo ? "★" : "☆"}
                                    </button>
                                )}
                            </span>
                        </dd>
                    </div>
                );
            })}
        </dl>
    );
}
