import React, { useState, useEffect, useRef } from "react";
import Header from "./components/Header.jsx";
import Indice from "./components/Indice.jsx";
import Capitolo from "./components/Capitolo.jsx";
import Formule from "./components/Formule.jsx";
import base from "./data/base.json";
import algebra from "./data/algebra.json";
import geometria from "./data/geometria.json";
import trigonometria from "./data/trigonometria.json";
import analisi from "./data/analisi.json";

const libro = [...base, ...algebra, ...geometria, ...trigonometria, ...analisi];
const pulisci = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const pagine = [];
const struttura = libro.map((c) => {
    const inizio = pagine.length;
    const sezioni = c.sezioni.map((s) => {
        const pagina = pagine.length;
        pagine.push({ capitolo: c.titolo, titolo: s.titolo, formule: s.formule });
        return { titolo: s.titolo, pagina };
    });
    return { titolo: c.titolo, inizio, sezioni };
});

const ridotto = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const DURATA_USCITA = ridotto ? 0 : 340;
const DURATA_ENTRATA = ridotto ? 0 : 400;

export default function App() {
    const [pagina, setPagina] = useState(0);
    const [vista, setVista] = useState(0);
    const [fase, setFase] = useState("fermo");
    const [direzione, setDirezione] = useState(1);
    const [query, setQuery] = useState("");
    const [aperto, setAperto] = useState(false);
    const [chiusura, setChiusura] = useState(false);
    const [carica, setCarica] = useState(!ridotto);
    const paginaRef = useRef(null);
    const chiusuraRef = useRef(null);

    useEffect(() => {
        if (!carica) return;
        const t = setTimeout(() => setCarica(false), 1700);
        return () => clearTimeout(t);
    }, [carica]);

    useEffect(() => {
        if (fase === "uscita") return;
        if (paginaRef.current) paginaRef.current.scrollTo(0, 0);
        window.scrollTo(0, 0);
    }, [vista, fase]);

    useEffect(() => {
        if (fase === "uscita") {
            const t = setTimeout(() => {
                setVista(pagina);
                setFase("entrata");
            }, DURATA_USCITA);
            return () => clearTimeout(t);
        }
        if (fase === "entrata") {
            const t = setTimeout(() => setFase("fermo"), DURATA_ENTRATA);
            return () => clearTimeout(t);
        }
    }, [fase, pagina]);

    useEffect(() => () => clearTimeout(chiusuraRef.current), []);

    const chiudiIndice = () => {
        setAperto(false);
        setChiusura(true);
        clearTimeout(chiusuraRef.current);
        chiusuraRef.current = setTimeout(() => setChiusura(false), 600);
    };

    const toggleIndice = () => {
        if (aperto) {
            chiudiIndice();
        } else {
            clearTimeout(chiusuraRef.current);
            setChiusura(false);
            setAperto(true);
        }
    };

    const vai = (i) => {
        setQuery("");
        setCarica(false);
        setAperto(false);
        if (i === pagina) return;
        setDirezione(i > pagina ? 1 : -1);
        setPagina(i);
        setFase("uscita");
    };

    const q = pulisci(query.trim());
    const risultati = libro.flatMap((c, i) =>
        c.sezioni.map((s) => {
            const tutta = pulisci(c.titolo + " " + s.titolo).includes(q);
            const formule = tutta ? s.formule : s.formule.filter((f) => pulisci(f.join(" ")).includes(q));
            return { ...s, formule, capitolo: i };
        }).filter((s) => s.formule.length)
    );

    const corrente = pagine[vista];

    return (
        <>
            <Header query={query} setQuery={setQuery} apriIndice={toggleIndice} />
            <div className={carica ? "libro carica" : "libro"}>
                <Indice struttura={struttura} pagina={pagina} totale={pagine.length} vai={vai} aperto={aperto} chiusura={chiusura} />
                <main className={q ? "foglio" : "foglio sfogliabile"}>
                    {q ? (
                        <>
                            <h1>Risultati per “{query}”</h1>
                            {!risultati.length && <p>Nessuna formula trovata. Prova con “derivata” o “triangolo”.</p>}
                            {risultati.map((s) => (
                                <Capitolo key={s.capitolo + s.titolo} sezioni={[s]} numero={s.capitolo + 1} />
                            ))}
                        </>
                    ) : (
                        <>
                            <div ref={paginaRef} className={`pagina ${fase}`} data-dir={direzione > 0 ? "avanti" : "indietro"}>
                                <p className="occhiello">{corrente.capitolo}</p>
                                <h1>{vista + 1}. {corrente.titolo}</h1>
                                <Formule formule={corrente.formule} />
                            </div>
                            <nav className="sfoglia">
                                <button disabled={pagina === 0} onClick={() => vai(pagina - 1)}>Precedente</button>
                                <span>{pagina + 1} / {pagine.length}</span>
                                <button disabled={pagina === pagine.length - 1} onClick={() => vai(pagina + 1)}>Successivo</button>
                            </nav>
                        </>
                    )}
                </main>
            </div>
        </>
    );
}
