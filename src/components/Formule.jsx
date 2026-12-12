import React from "react";
import Formula from "./Formula.jsx";

export default function Formule({ formule }) {
    return (
        <dl>
            {formule.map(([nome, formula]) => (
                <div key={nome}><dt>{nome}</dt><dd><Formula testo={formula} /></dd></div>
            ))}
        </dl>
    );
}
