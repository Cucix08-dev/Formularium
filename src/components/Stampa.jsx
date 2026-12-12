import React from "react";
import Formula from "./Formula.jsx";
import TabellaFormula from "./TabellaFormula.jsx";

function contenutoFormula(formula) {
    if (formula && !Array.isArray(formula) && typeof formula === "object") return <TabellaFormula dati={formula} />;
    if (Array.isArray(formula)) return <ol className="passi">{formula.map((passo, i) => <li key={i}><Formula testo={passo} /></li>)}</ol>;
    return <Formula testo={formula} />;
}

export default function Stampa({ pagine, soloPreferiti = false, gruppiPreferiti = [], titoloPdf = "Formularium" }) {
    return (
        <div className={soloPreferiti ? "stampa stampa-preferiti" : "stampa"} aria-hidden="true">
            <h1>{soloPreferiti ? titoloPdf : "Formularium"}</h1>
            {soloPreferiti && gruppiPreferiti.map((gruppo) => (
                <section key={gruppo.capitolo + "/" + gruppo.titolo} className="stampa-sezione">
                    <p className="stampa-capitolo">{gruppo.capitolo}</p>
                    <h2>{gruppo.titolo}</h2>
                    <dl>{gruppo.formule.map(([nome, formula]) => (
                        <div key={nome}><dt>{nome}</dt><dd>{contenutoFormula(formula)}</dd></div>
                    ))}</dl>
                </section>
            ))}
            {!soloPreferiti && pagine.map((pagina) => (
                <section key={pagina.numero} className="stampa-sezione">
                    <p className="stampa-capitolo">{pagina.capitolo}</p>
                    <h2>{pagina.numero}. {pagina.titolo}</h2>
                    <dl>
                        {pagina.formule.map(([nome, formula]) => (
                            <div key={nome}>
                                <dt>{nome}</dt>
                                <dd>{contenutoFormula(formula)}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            ))}
        </div>
    );
}
