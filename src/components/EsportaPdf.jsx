import React from "react";

export default function EsportaPdf({ pagine, selezionate, impostaSelezionate, soloPreferiti, impostaSoloPreferiti, preferitiDisponibili, titoloPdf, impostaTitoloPdf, chiudi, stampa, testi }) {
    const tutte = selezionate.size === pagine.length;
    const toggle = (id) => impostaSelezionate((correnti) => {
        const nuovo = new Set(correnti);
        nuovo.has(id) ? nuovo.delete(id) : nuovo.add(id);
        return nuovo;
    });
    return (
        <div className="pdf-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) chiudi(); }}>
            <section className="pdf-dialog" role="dialog" aria-modal="true" aria-labelledby="pdf-titolo">
                <h2 id="pdf-titolo">{testi.scaricaPdf}</h2>
                <p>{testi.pdfDescrizione}</p>
                <label className="pdf-solo-preferiti">
                    <input type="checkbox" checked={soloPreferiti} disabled={!preferitiDisponibili} onChange={(e) => impostaSoloPreferiti(e.target.checked)} />
                    <span>{testi.pdfSoloPreferiti}</span>
                </label>
                {soloPreferiti && <label className="pdf-titolo-label">
                    {testi.pdfTitolo}
                    <input type="text" value={titoloPdf} onChange={(e) => impostaTitoloPdf(e.target.value)} maxLength={100} />
                </label>}
                {!soloPreferiti && <div className="pdf-selezione">
                    <button type="button" className="pdf-seleziona-tutte" onClick={() => impostaSelezionate(tutte ? new Set() : new Set(pagine.map((p) => p.numero - 1)))}>
                        {tutte ? testi.pdfDeseleziona : testi.pdfSelezionaTutte}
                    </button>
                    <span>{testi.pdfSelezionate(selezionate.size, pagine.length)}</span>
                </div>}
                {!soloPreferiti && <ul className="pdf-pagine">
                    {pagine.map((pagina) => <li key={pagina.numero}>
                        <label><input type="checkbox" checked={selezionate.has(pagina.numero - 1)} onChange={() => toggle(pagina.numero - 1)} />
                            <span><small>{pagina.capitolo}</small><strong>{pagina.numero}. {pagina.titolo}</strong></span>
                        </label>
                    </li>)}
                </ul>}
                <footer className="pdf-azioni">
                    <button type="button" onClick={chiudi}>{testi.annulla}</button>
                    <button type="button" className="pdf-conferma" disabled={soloPreferiti ? (!preferitiDisponibili || !titoloPdf.trim()) : !selezionate.size} onClick={stampa}>{testi.pdfContinua}</button>
                </footer>
            </section>
        </div>
    );
}
