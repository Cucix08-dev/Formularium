import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Header from "./components/Header.jsx";
import Indice from "./components/Indice.jsx";
import Capitolo from "./components/Capitolo.jsx";
import Formule from "./components/Formule.jsx";
import Stampa from "./components/Stampa.jsx";
import EsportaPdf from "./components/EsportaPdf.jsx";
import base from "./data/base.json";
import algebra from "./data/algebra.json";
import geometria from "./data/geometria.json";
import trigonometria from "./data/trigonometria.json";
import analisi from "./data/analisi.json";
import complementi from "./data/complementi.json";
import { pulisci } from "./lib/dati.js";
import { CHIAVE_LINGUA, TESTI, linguaIniziale, localizza } from "./i18n/index.js";

const capitoliBase = [...base, ...algebra, ...geometria, ...trigonometria, ...analisi, ...complementi];
const NUMERO_PAGINE = capitoliBase.reduce((n, c) => n + c.sezioni.length, 0);

function costruisciModello(lingua) {
    const libro = localizza(capitoliBase, lingua);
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
    const mappaFormule = new Map();
    libro.forEach((c) =>
        c.sezioni.forEach((s) =>
            s.formule.forEach(([nome, formula, id]) => {
                mappaFormule.set(id, { id, capitolo: c.titolo, sezione: s.titolo, nome, formula });
            }),
        ),
    );
    return { libro, pagine, struttura, mappaFormule };
}

const CHIAVE_PREFERITI = "formularium-preferiti";

function caricaPreferiti() {
    try {
        const raw = localStorage.getItem(CHIAVE_PREFERITI);
        const arr = raw ? JSON.parse(raw) : [];
        if (Array.isArray(arr)) return new Set(arr.filter((x) => typeof x === "string"));
    } catch {
        /* localStorage non disponibile o corrotto */
    }
    return new Set();
}

function paginaDaHash() {
    if (typeof window === "undefined") return null;
    const m = window.location.hash.match(/^#p(\d+)(?:-.+)?$/);
    if (!m) return null;
    const i = parseInt(m[1], 10) - 1;
    if (i < 0 || i >= NUMERO_PAGINE) return null;
    return i;
}

function hashPagina(indice, pagine) {
    const capitolo = pagine[indice]?.capitolo ?? "capitolo";
    const slug = capitolo
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .toLowerCase()
        .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
        .replace(/^-|-$/g, "");
    return `#p${indice + 1}-${slug || "capitolo"}`;
}

const ridotto = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const DURATA_USCITA = ridotto ? 0 : 340;
const DURATA_ENTRATA = ridotto ? 0 : 400;

export default function App() {
    const iniziale = paginaDaHash() ?? 0;
    const [pagina, setPagina] = useState(iniziale);
    const [vista, setVista] = useState(iniziale);
    const [fase, setFase] = useState("fermo");
    const [direzione, setDirezione] = useState(1);
    const [query, setQuery] = useState("");
    const [aperto, setAperto] = useState(false);
    const [carica, setCarica] = useState(!ridotto);
    const [preferiti, setPreferiti] = useState(caricaPreferiti);
    const [soloPreferiti, setSoloPreferiti] = useState(false);
    const [lingua, setLingua] = useState(linguaIniziale);
    const [pdfAperto, setPdfAperto] = useState(false);
    const [pagineSelezionate, setPagineSelezionate] = useState(() => new Set(Array.from({ length: NUMERO_PAGINE }, (_, i) => i)));
    const [pdfSoloPreferiti, setPdfSoloPreferiti] = useState(false);
    const [titoloPdf, setTitoloPdf] = useState(null);

    const { libro, pagine, struttura, mappaFormule } = useMemo(() => costruisciModello(lingua), [lingua]);
    const testi = TESTI[lingua];

    const paginaRef = useRef(iniziale);
    const faseRef = useRef("fermo");
    const apertoRef = useRef(false);
    const paginaEl = useRef(null);

    useEffect(() => {
        paginaRef.current = pagina;
    }, [pagina]);
    useEffect(() => {
        faseRef.current = fase;
    }, [fase]);
    useEffect(() => {
        apertoRef.current = aperto;
    }, [aperto]);

    useEffect(() => {
        if (!carica) return;
        const t = setTimeout(() => setCarica(false), 1900);
        return () => clearTimeout(t);
    }, [carica]);

    useEffect(() => {
        document.documentElement.lang = testi.htmlLang;
        try {
            localStorage.setItem(CHIAVE_LINGUA, lingua);
        } catch {
            /* localStorage non disponibile */
        }
    }, [lingua, testi.htmlLang]);

    useEffect(() => {
        if (fase === "uscita") return;
        if (paginaEl.current) paginaEl.current.scrollTo(0, 0);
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

    useEffect(() => {
        if (!window.location.hash || /^#p\d+$/.test(window.location.hash)) {
            window.history.replaceState(null, "", hashPagina(iniziale, pagine));
        }
        const onHash = () => {
            if (faseRef.current === "uscita") return;
            const i = paginaDaHash();
            if (i === null || i === paginaRef.current) return;
            setDirezione(i > paginaRef.current ? 1 : -1);
            setPagina(i);
            setFase("uscita");
            setQuery("");
            setSoloPreferiti(false);
            setAperto(false);
        };
        window.addEventListener("hashchange", onHash);
        return () => window.removeEventListener("hashchange", onHash);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pagine]);

    useEffect(() => {
        if (!aperto) return;
        const mq = window.matchMedia("(max-width: 760px)");
        const applica = () => {
            document.body.style.overflow = mq.matches ? "hidden" : "";
        };
        applica();
        mq.addEventListener("change", applica);
        return () => {
            mq.removeEventListener("change", applica);
            document.body.style.overflow = "";
        };
    }, [aperto]);

    const chiudiIndice = useCallback(() => setAperto(false), []);
    const toggleIndice = useCallback(() => setAperto((v) => !v), []);

    const togglePreferito = useCallback((id) => {
        setPreferiti((prev) => {
            const nuovo = new Set(prev);
            if (nuovo.has(id)) nuovo.delete(id);
            else nuovo.add(id);
            try {
                localStorage.setItem(CHIAVE_PREFERITI, JSON.stringify([...nuovo]));
            } catch {
                /* ignora */
            }
            return nuovo;
        });
    }, []);

    const vai = useCallback((i) => {
        setQuery("");
        setSoloPreferiti(false);
        setCarica(false);
        setAperto(false);
        if (faseRef.current === "uscita") return;
        const target = Math.max(0, Math.min(NUMERO_PAGINE - 1, i));
        if (target === paginaRef.current) return;
        window.location.hash = hashPagina(target, pagine);
    }, [pagine]);

    const mostraPreferiti = useCallback(() => {
        setQuery("");
        setAperto(false);
        setCarica(false);
        setSoloPreferiti((v) => !v);
    }, []);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape") {
                if (apertoRef.current) {
                    chiudiIndice();
                    return;
                }
                if (query) {
                    setQuery("");
                    return;
                }
                if (soloPreferiti) {
                    setSoloPreferiti(false);
                    return;
                }
            }
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                const t = e.target;
                const tag = t && t.tagName;
                if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable)) return;
                if (query || soloPreferiti) return;
                if (e.key === "ArrowLeft" && paginaRef.current > 0) {
                    e.preventDefault();
                    vai(paginaRef.current - 1);
                } else if (e.key === "ArrowRight" && paginaRef.current < NUMERO_PAGINE - 1) {
                    e.preventDefault();
                    vai(paginaRef.current + 1);
                }
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [query, soloPreferiti, chiudiIndice, vai]);

    const q = pulisci(query.trim());
    const inRicerca = q.length > 0;

    const risultati = useMemo(() => {
        if (!q) return [];
        return libro.flatMap((c, i) =>
            c.sezioni
                .map((s) => {
                    const tutta = pulisci(c.titolo + " " + s.titolo).includes(q);
                    const formule = tutta
                        ? s.formule
                        : s.formule.filter((f) => pulisci(f.slice(0, 2).join(" ")).includes(q));
                    return { ...s, formule, capitoloTitolo: c.titolo, numeroCapitolo: i + 1 };
                })
                .filter((s) => s.formule.length),
        );
    }, [q, libro]);

    const gruppiPreferiti = useMemo(() => {
        const gruppi = new Map();
        for (const f of mappaFormule.values()) {
            if (!preferiti.has(f.id)) continue;
            const chiave = f.capitolo + "::" + f.sezione;
            if (!gruppi.has(chiave)) gruppi.set(chiave, { titolo: f.sezione, capitolo: f.capitolo, formule: [] });
            gruppi.get(chiave).formule.push([f.nome, f.formula, f.id]);
        }
        return [...gruppi.values()];
    }, [preferiti, mappaFormule]);

    const corrente = pagine[vista];
    const classeFoglio = inRicerca || soloPreferiti ? "foglio" : "foglio sfogliabile";

    return (
        <>
            <a className="salta" href="#contenuto">
                {testi.ui.salta}
            </a>
            <Header
                query={query}
                setQuery={setQuery}
                apriIndice={toggleIndice}
                soloPreferiti={soloPreferiti}
                togglePreferiti={mostraPreferiti}
                numeroPreferiti={preferiti.size}
                testi={testi.ui}
                lingua={lingua}
                setLingua={setLingua}
                apriPdf={() => setPdfAperto(true)}
            />
            <div className={carica ? "libro carica" : "libro"}>
                <Indice
                    struttura={struttura}
                    pagina={pagina}
                    totale={pagine.length}
                    vai={vai}
                    aperto={aperto}
                    chiudi={chiudiIndice}
                    testi={testi.ui}
                />
                <main id="contenuto" className={classeFoglio}>
                    {inRicerca ? (
                        <div className="pagina fermo">
                            <h1>{testi.ui.risultatiPer(query)}</h1>
                            <p className="conteggio-risultati" role="status">
                                {testi.ui.risultato(risultati.length)}
                            </p>
                            {!risultati.length && (
                                <div className="vuoto">
                                    <p>{testi.ui.nessuna(query)}</p>
                                    <p>{testi.ui.suggerimenti}</p>
                                </div>
                            )}
                            {risultati.map((s) => (
                                <Capitolo
                                    key={s.capitoloTitolo + "/" + s.titolo}
                                    sezioni={[s]}
                                    capitolo={s.capitoloTitolo}
                                    numero={s.numeroCapitolo}
                                    query={q}
                                    preferiti={preferiti}
                                    togglePreferito={togglePreferito}
                                    testi={testi.ui}
                                />
                            ))}
                        </div>
                    ) : soloPreferiti ? (
                        <div className="pagina fermo">
                            <p className="occhiello">{testi.ui.raccolta}</p>
                            <h1>{testi.ui.preferiti}</h1>
                            {gruppiPreferiti.length ? (
                                gruppiPreferiti.map((g) => (
                                    <Capitolo
                                        key={g.capitolo + "/" + g.titolo}
                                        sezioni={[g]}
                                        capitolo={g.capitolo}
                                        query=""
                                        preferiti={preferiti}
                                        togglePreferito={togglePreferito}
                                        testi={testi.ui}
                                    />
                                ))
                            ) : (
                                <div className="vuoto">
                                    <p>{testi.ui.nessunPreferito}</p>
                                    <p>{testi.ui.suggerimentoPreferiti}</p>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <div
                                ref={paginaEl}
                                className={`pagina ${fase}`}
                                data-dir={direzione > 0 ? "avanti" : "indietro"}
                            >
                                <p className="occhiello">{corrente.capitolo}</p>
                                <h1>
                                    {vista + 1}. {corrente.titolo}
                                </h1>
                                <Formule
                                    formule={corrente.formule}
                                    capitolo={corrente.capitolo}
                                    sezione={corrente.titolo}
                                    query=""
                                    preferiti={preferiti}
                                    togglePreferito={togglePreferito}
                                    testi={testi.ui}
                                />
                            </div>
                            <nav className="sfoglia" aria-label={testi.ui.navPagine}>
                                <button disabled={pagina === 0} onClick={() => vai(pagina - 1)}>
                                    {testi.ui.precedente}
                                </button>
                                <span>
                                    {pagina + 1} / {pagine.length}
                                </span>
                                <button disabled={pagina === pagine.length - 1} onClick={() => vai(pagina + 1)}>
                                    {testi.ui.successivo}
                                </button>
                            </nav>
                        </>
                    )}
                </main>
            </div>
            {aperto && <div className="indice-overlay" onClick={chiudiIndice} aria-hidden="true" />}
            <footer className="piede">
                <span>Formularium · MIT</span>
                <a href={testi.statico}>{testi.ui.versioneTestuale}</a>
            </footer>
            <Stampa
                pagine={pagine.map((p, i) => ({ ...p, numero: i + 1 })).filter((_, i) => pagineSelezionate.has(i))}
                soloPreferiti={pdfSoloPreferiti}
                gruppiPreferiti={gruppiPreferiti}
                titoloPdf={titoloPdf ?? testi.ui.pdfTitoloPredefinito}
            />
            {pdfAperto && <EsportaPdf
                pagine={pagine.map((p, i) => ({ ...p, numero: i + 1 }))}
                selezionate={pagineSelezionate}
                impostaSelezionate={setPagineSelezionate}
                soloPreferiti={pdfSoloPreferiti}
                impostaSoloPreferiti={setPdfSoloPreferiti}
                preferitiDisponibili={preferiti.size > 0}
                titoloPdf={titoloPdf ?? testi.ui.pdfTitoloPredefinito}
                impostaTitoloPdf={setTitoloPdf}
                chiudi={() => setPdfAperto(false)}
                stampa={() => {
                    const titoloOriginale = document.title;
                    document.title = pdfSoloPreferiti ? (titoloPdf ?? testi.ui.pdfTitoloPredefinito).trim() : "Formularium";
                    setPdfAperto(false);
                    window.requestAnimationFrame(() => {
                        window.print();
                        document.title = titoloOriginale;
                    });
                }}
                testi={testi.ui}
            />}
        </>
    );
}
