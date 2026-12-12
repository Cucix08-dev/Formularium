import React from "react";
import Formule from "./Formule.jsx";

export default function Capitolo({ sezioni, capitolo, numero, query, preferiti, togglePreferito, testi }) {
    return sezioni.map((s) => (
        <section
            key={capitolo + "/" + s.titolo}
            id={("sez-" + capitolo + "-" + s.titolo).replace(/[^a-zA-Z0-9]+/g, "-")}
        >
            <h2>
                {s.titolo} {numero ? <small>{testi.capitoloBreve(numero)}</small> : null}
            </h2>
            <Formule
                formule={s.formule}
                capitolo={capitolo}
                sezione={s.titolo}
                query={query}
                preferiti={preferiti}
                togglePreferito={togglePreferito}
                testi={testi}
            />
        </section>
    ));
}
