import React from "react";
import Formula from "./Formula.jsx";

export default function Stampa({ libro }) {
    return (
        <div className="stampa" aria-hidden="true">
            <h1>Formularium</h1>
            {libro.map((c, ci) => (
                <section key={c.titolo}>
                    <h2>
                        {ci + 1}. {c.titolo}
                    </h2>
                    {c.sezioni.map((s) => (
                        <div key={s.titolo} className="stampa-sezione">
                            <h3>{s.titolo}</h3>
                            <dl>
                                {s.formule.map(([nome, formula]) => (
                                    <div key={nome}>
                                        <dt>{nome}</dt>
                                        <dd>
                                            {Array.isArray(formula) ? (
                                                <ol className="passi">
                                                    {formula.map((passo, i) => (
                                                        <li key={i}>
                                                            <Formula testo={passo} />
                                                        </li>
                                                    ))}
                                                </ol>
                                            ) : (
                                                <Formula testo={formula} />
                                            )}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    ))}
                </section>
            ))}
        </div>
    );
}
