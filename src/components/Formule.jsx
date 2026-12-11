import React from "react";

export default function Formule({ formule }) {
    return (
        <dl>
            {formule.map(([nome, formula]) => (
                <div key={nome}><dt>{nome}</dt><dd>{formula}</dd></div>
            ))}
        </dl>
    );
}
