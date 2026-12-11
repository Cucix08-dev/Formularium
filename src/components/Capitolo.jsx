import React from "react";
import Formule from "./Formule.jsx";

export default function Capitolo({ sezioni, numero }) {
    return sezioni.map((s) => (
        <section key={s.titolo} id={s.titolo}>
            <h2>{s.titolo} <small>cap. {numero}</small></h2>
            <Formule formule={s.formule} />
        </section>
    ));
}
