import React from "react";
import Formula from "./Formula.jsx";

export default function TabellaFormula({ dati, query = "" }) {
    return (
        <table className="tabella-formula">
            <thead>
                <tr>
                    {dati.intestazioni.map((cella) => (
                        <th key={cella} scope="col"><Formula testo={cella} query={query} /></th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {dati.righe.map((riga, i) => (
                    <tr key={i}>
                        {riga.map((cella, j) => (
                            j === 0
                                ? <th key={j} scope="row"><Formula testo={cella} query={query} /></th>
                                : <td key={j}><Formula testo={cella} query={query} /></td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
