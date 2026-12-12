import React from "react";

function normalizza(testo) {
    let out = "";
    const mappa = [];
    for (let i = 0; i < testo.length; i++) {
        const n = testo[i].normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        for (let k = 0; k < n.length; k++) {
            out += n[k];
            mappa.push(i);
        }
    }
    return { out, mappa };
}

export function evidenzia(testo, q) {
    if (!q || typeof testo !== "string") return testo;
    const { out, mappa } = normalizza(testo);
    if (!out.includes(q)) return testo;

    const parti = [];
    let outPos = 0;
    let origPos = 0;
    let chiave = 0;

    while (outPos < out.length) {
        const trovato = out.indexOf(q, outPos);
        if (trovato === -1) break;
        const startOrig = mappa[trovato];
        const endOrig = mappa[trovato + q.length - 1] + 1;
        if (startOrig < origPos) {
            outPos = trovato + q.length;
            continue;
        }
        if (startOrig > origPos) parti.push(testo.slice(origPos, startOrig));
        parti.push(<mark key={chiave++}>{testo.slice(startOrig, endOrig)}</mark>);
        origPos = endOrig;
        outPos = trovato + q.length;
    }

    if (!parti.length) return testo;
    if (origPos < testo.length) parti.push(testo.slice(origPos));
    return parti;
}
