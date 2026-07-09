/* ============================================================
   ROMA 2026 — pantallas
   ============================================================ */

/* ---------- Inicio (con buscador y filtros) ---------- */

const HOME_FILTERS = [
  { id: "todos", label: "Todos" },
  { id: "no-visitados", label: "No visitados" },
  { id: "visitados", label: "Visitados" },
  { id: "favoritos", label: "Favoritos" },
];

function HomeScreen({ visitedMap, favMap, onOpenDay, onOpenPlace }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("todos");
  const exploring = query.trim() !== "" || filter !== "todos";

  const results = useMemo(() => {
    if (!exploring) return [];
    const q = query.trim().toLowerCase();
    return realPlaces().filter((p) => {
      if (filter === "visitados" && !visitedMap[p.id]) return false;
      if (filter === "no-visitados" && visitedMap[p.id]) return false;
      if (filter === "favoritos" && !favMap[p.id]) return false;
      if (!q) return true;
      const hay = (p.nombre + " " + p.tipo + " " + p.tour + " " + (p.resumenCorto || "")).toLowerCase();
      return hay.includes(q);
    });
  }, [exploring, query, filter, visitedMap, favMap]);

  const grouped = useMemo(() => {
    const byDay = new Map();
    for (const p of results) {
      if (!byDay.has(p.dia)) byDay.set(p.dia, []);
      byDay.get(p.dia).push(p);
    }
    return [...byDay.entries()].sort((a, b) => a[0] - b[0]);
  }, [results]);

  return html`<div class="screen">
    <header style=${{ paddingTop: "14px" }}>
      <h1 class="hero-title">Roma 2026</h1>
      <p class="hero-sub">Guía histórica personal</p>
      <div class="hero-rule"></div>
    </header>

    <${ProgressWidget} visitedMap=${visitedMap} />

    <div style=${{ marginTop: "18px" }}>
      <${SearchBar} value=${query} onChange=${setQuery} />
      <div class="chips">
        ${HOME_FILTERS.map((f) => html`<button key=${f.id}
          class=${"chip" + (filter === f.id ? " active" : "")}
          onClick=${() => setFilter(f.id)}>${f.label}</button>`)}
      </div>
    </div>

    ${!exploring && html`<div>
      <div class="section-label">Itinerario</div>
      ${window.ROMA_DATA.map((day) => html`<${DayCard} key=${day.day} day=${day}
        visitedMap=${visitedMap} onOpen=${() => onOpenDay(day.day)} />`)}
    </div>`}

    ${exploring && grouped.length === 0 && html`<div class="empty-note">No hay puntos que coincidan con la búsqueda o el filtro.</div>`}

    ${exploring && grouped.map(([dayNum, list]) => {
      const day = findDay(dayNum);
      return html`<div key=${dayNum}>
        <div class="section-label" style=${{ marginTop: "18px" }}>${day.title} · ${day.date} — ${day.subtitle}</div>
        <div class="tour-card">
          ${list.map((p, i) => html`<${PlaceRow} key=${p.id} place=${p} index=${i + 1}
            visitedMap=${visitedMap} favMap=${favMap} onOpen=${onOpenPlace} />`)}
        </div>
      </div>`;
    })}
  </div>`;
}

function dayPlaces(day) {
  const out = [];
  for (const tour of day.tours) {
    out.push(...tour.places);
    for (const mt of tour.minitours || []) out.push(...mt.places);
  }
  return out;
}

function DayCard({ day, visitedMap, onOpen }) {
  const places = dayPlaces(day).filter((p) => !p.pendiente);
  const done = places.filter((p) => visitedMap[p.id]).length;
  const tourNames = day.tours.map((t) => t.nombre).join(" · ");
  return html`<button class="day-card" onClick=${onOpen}>
    <div class="day-num">${day.title} — ${day.date}</div>
    <div class="day-title">${day.subtitle}</div>
    <div class="day-tours">${tourNames}</div>
    <div class="day-meta">
      <span>${places.length} punto${places.length === 1 ? "" : "s"} de interés</span>
      ${done > 0 && html`<span class="done">✓ ${done} visitado${done === 1 ? "" : "s"}</span>`}
    </div>
  </button>`;
}

/* ---------- Detalle de día ---------- */

function DayDetail({ dayNum, visitedMap, favMap, onBack, onOpenPlace }) {
  const day = findDay(dayNum);
  if (!day) return html`<div class="screen"><div class="empty-note">Día no encontrado.</div></div>`;
  return html`<div class="screen">
    <${TopBar} onBack=${onBack}>
      <div class="screen-title">${day.subtitle}</div>
      <div class="screen-sub">${day.title} · ${day.date}</div>
    <//>
    ${day.tours.map((tour) => html`<${TourCard} key=${tour.id} tour=${tour}
      visitedMap=${visitedMap} favMap=${favMap} onOpen=${onOpenPlace} />`)}
  </div>`;
}

/* ---------- Detalle de punto de interés ---------- */

function PlaceDetail({ placeId, visitedMap, favMap, onBack, toggleVisited, toggleFav, showToast }) {
  const place = findPlace(placeId);
  const [activePara, setActivePara] = useState(-1);
  if (!place) return html`<div class="screen"><div class="empty-note">Punto no encontrado.</div></div>`;

  const visited = !!visitedMap[place.id];
  const fav = !!favMap[place.id];
  const text = narrativeText(place);
  const minutes = estimateMinutes(text);

  const copyPlain = async () => {
    const ok = await copyToClipboard(text);
    showToast(ok ? "Texto copiado" : "No se pudo copiar");
  };

  return html`<div class="screen">
    <${TopBar} onBack=${onBack}>
      <div class="screen-sub" style=${{ marginTop: 0 }}>${place.tour}${place.minitour ? " · " + place.minitour : ""} · Día ${place.dia}</div>
    <//>

    <span class="detail-type">${place.tipo}</span>
    <h1 class="detail-title">${place.nombre}</h1>
    ${place.resumenCorto && html`<p class="detail-summary">${place.resumenCorto}</p>`}

    <div class="action-row">
      <button class=${"action-btn" + (visited ? " on-visited" : "")} onClick=${() => toggleVisited(place.id)}>
        <${Icon} name="check" size=${20} />
        ${visited ? "Visitado" : "Marcar visitado"}
      </button>
      <button class=${"action-btn" + (fav ? " on-fav" : "")} onClick=${() => toggleFav(place.id)}>
        <${Icon} name="star" size=${20} filled=${fav} />
        ${fav ? "Favorito" : "Favorito"}
      </button>
      ${text && html`<button class="action-btn" onClick=${copyPlain}>
        <${Icon} name="copy" size=${20} />
        Copiar texto
      </button>`}
    </div>

    ${place.datoClave && html`<div class="info-card key" style=${{ marginTop: "14px" }}>
      <h3><${Icon} name="info" size=${15} /> Dato clave</h3>
      <p>${place.datoClave}</p>
    </div>`}

    ${place.queMirar && html`<div class="info-card look">
      <h3><${Icon} name="search" size=${15} /> Qué mirar aquí</h3>
      <p>${place.queMirar}</p>
    </div>`}

    ${place.mitoOLeyenda && html`<div class="info-card myth">
      <h3><${Icon} name="star" size=${15} /> Mito, leyenda o debate</h3>
      <p>${place.mitoOLeyenda}</p>
    </div>`}

    ${text && html`<${AudioPlayer}
      key=${place.id}
      place=${place}
      minutes=${minutes}
      onActivePara=${setActivePara}
      showToast=${showToast} />`}

    ${text && html`<article class="narrative">
      <div class="narrative-head">
        <h3>La historia</h3>
        <span class="narrative-meta">~${minutes} min de lectura</span>
      </div>
      ${place.textoNarrativo.map((p, i) => html`<p key=${i} class=${i === activePara ? "active-para" : ""}>${p}</p>`)}
    </article>`}

    <button class="btn block" style=${{ margin: "16px 0 8px" }} onClick=${onBack}>
      <${Icon} name="back" size=${17} /> Volver al tour
    </button>
  </div>`;
}

/* ---------- Audioguía ---------- */

function formatTime(s) {
  if (!isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  const ss = Math.floor(s % 60);
  return m + ":" + (ss < 10 ? "0" : "") + ss;
}

/* Reproductor principal: usa el MP3 pregrabado (voz neuronal) si existe;
   si no puede cargarse, cae al sintetizador del dispositivo (TtsPlayer). */
function AudioPlayer({ place, minutes, onActivePara, showToast }) {
  const [mode, setMode] = useState("checking"); // checking | mp3 | tts
  const [playing, setPlaying] = useState(false);
  const [dur, setDur] = useState(0);
  const [cur, setCur] = useState(0);
  const [rate, setRate] = useState(() => lsGet("velocidad", 1));
  const audioRef = useRef(null);

  const paragraphs = place.textoNarrativo;
  const charTotals = useMemo(() => {
    const arr = []; let acc = 0;
    for (const p of paragraphs) { acc += p.length; arr.push(acc); }
    return arr;
  }, [paragraphs]);

  useEffect(() => {
    if (typeof Audio === "undefined") { setMode("tts"); return; }
    const a = new Audio();
    audioRef.current = a;
    a.preload = "metadata";
    a.onloadedmetadata = () => { setMode("mp3"); setDur(a.duration || 0); };
    a.onerror = () => setMode("tts");
    a.ontimeupdate = () => setCur(a.currentTime);
    a.onplay = () => setPlaying(true);
    a.onpause = () => setPlaying(false);
    a.onended = () => { setPlaying(false); setCur(0); onActivePara(-1); };
    a.src = AUDIO_BASE + encodeURIComponent(place.id) + ".mp3";
    return () => { a.pause(); a.onerror = null; a.removeAttribute("src"); try { a.load(); } catch (e) {} audioRef.current = null; };
  }, [place.id]);

  /* Párrafo activo estimado por proporción del texto (para el resaltado) */
  useEffect(() => {
    if (mode !== "mp3") return;
    if (!dur || cur <= 0.3) { onActivePara(-1); return; }
    const total = charTotals[charTotals.length - 1];
    const pos = (cur / dur) * total;
    let idx = charTotals.findIndex((t) => pos < t);
    if (idx === -1) idx = paragraphs.length - 1;
    onActivePara(idx);
  }, [cur, dur, mode]);

  if (mode === "tts") {
    return html`<${TtsPlayer} place=${place} minutes=${minutes}
      onActivePara=${onActivePara} showToast=${showToast} />`;
  }

  const a = () => audioRef.current;
  const toggle = () => {
    const el = a(); if (!el) return;
    if (el.paused) { el.playbackRate = rate; el.play().catch(() => setMode("tts")); }
    else el.pause();
  };
  const skip = (d) => {
    const el = a(); if (!el || !dur) return;
    el.currentTime = Math.min(dur - 0.2, Math.max(0, el.currentTime + d));
  };
  const seek = (v) => {
    const el = a(); if (!el || !dur) return;
    el.currentTime = v;
    setCur(v);
  };
  const changeRate = (r) => {
    setRate(r); lsSet("velocidad", r);
    const el = a(); if (el) el.playbackRate = r;
  };
  const copyAudio = async () => {
    const ok = await copyToClipboard(place.nombre + ".\n\n" + narrativeText(place));
    showToast(ok ? "Texto copiado" : "No se pudo copiar");
  };

  return html`<div class="audio-card">
    <div class="row">
      <div class="audio-icon"><${Icon} name="headphones" size=${22} /></div>
      <div style=${{ flex: 1, minWidth: 0 }}>
        <h3>Audioguía</h3>
        <div class="hint">
          ${mode === "checking" ? "Cargando narración..." : "Narración con voz natural · " + formatTime(dur)}
        </div>
      </div>
    </div>

    <div class="player-controls">
      <button class="player-btn" aria-label="Retroceder 10 segundos" disabled=${mode !== "mp3"} onClick=${() => skip(-10)}>
        <${Icon} name="prev" size=${20} filled />
        <span class="cap">10 s</span>
      </button>
      <button class="player-btn big" aria-label=${playing ? "Pausa" : "Reproducir"} disabled=${mode !== "mp3"} onClick=${toggle}>
        <${Icon} name=${playing ? "pause" : "play"} size=${28} filled=${!playing} />
      </button>
      <button class="player-btn" aria-label="Avanzar 10 segundos" disabled=${mode !== "mp3"} onClick=${() => skip(10)}>
        <${Icon} name="next" size=${20} filled />
        <span class="cap">10 s</span>
      </button>
    </div>

    <input class="player-range" type="range" min="0" max=${dur || 0} step="0.1" value=${cur}
      disabled=${mode !== "mp3"}
      onInput=${(e) => seek(parseFloat(e.target.value))} aria-label="Posición" />
    <div class="player-times">
      <span>${formatTime(cur)}</span>
      <span>${formatTime(dur)}</span>
    </div>

    <div class="player-opts">
      <select value=${String(rate)} onChange=${(e) => changeRate(parseFloat(e.target.value))} aria-label="Velocidad">
        <option value="0.85">Lenta</option>
        <option value="1">Normal</option>
        <option value="1.15">Rápida</option>
        <option value="1.3">Muy rápida</option>
      </select>
      <button class="btn small" onClick=${copyAudio}><${Icon} name="copy" size=${14} /> Copiar</button>
    </div>
    <div class="hint" style=${{ marginTop: "8px", fontSize: "11.5px", color: "var(--ink-faint)" }}>
      El párrafo en curso se resalta en el texto de abajo.
    </div>
  </div>`;
}

/* Plan B: síntesis de voz del dispositivo (sin MP3 disponible) */
function TtsPlayer({ place, minutes, onActivePara, showToast }) {
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;
  const paragraphs = place.textoNarrativo;

  const [status, setStatus] = useState("idle"); // idle | playing | paused
  const [para, setPara] = useState(0);
  const [voices, setVoices] = useState([]);
  const [voiceURI, setVoiceURI] = useState(() => lsGet("voz", ""));
  const [rate, setRate] = useState(() => lsGet("velocidad", 1));
  const posRef = useRef({ p: 0, c: 0 });
  const runIdRef = useRef(0);
  const utterRef = useRef(null); // evita que Chrome recolecte la locución activa

  /* Frases cortas: evita el corte de Chrome con locuciones largas */
  const chunks = useMemo(() => paragraphs.map(splitSentences), [paragraphs]);

  useEffect(() => {
    if (!supported) return;
    const load = () => {
      const vs = window.speechSynthesis.getVoices()
        .filter((v) => v.lang && v.lang.toLowerCase().indexOf("es") === 0);
      vs.sort((a, b) => {
        const aES = /es[-_]ES/i.test(a.lang) ? 0 : 1;
        const bES = /es[-_]ES/i.test(b.lang) ? 0 : 1;
        return aES - bES;
      });
      setVoices(vs);
    };
    load();
    window.speechSynthesis.onvoiceschanged = load;
    return () => { window.speechSynthesis.onvoiceschanged = null; };
  }, [supported]);

  /* Silencio al salir de la pantalla */
  useEffect(() => () => {
    if (supported) { runIdRef.current += 1; window.speechSynthesis.cancel(); }
  }, [supported]);

  const pickVoice = (list) => {
    if (!list.length) return null;
    if (voiceURI) {
      const v = list.find((v) => v.voiceURI === voiceURI);
      if (v) return v;
    }
    return list.find((v) => /es[-_]ES/i.test(v.lang)) || list[0];
  };

  const speakFrom = (p0, c0) => {
    const runId = ++runIdRef.current;
    window.speechSynthesis.cancel();
    setStatus("playing");
    const step = (p, c) => {
      if (runId !== runIdRef.current) return;
      if (p >= chunks.length) {
        setStatus("idle"); setPara(0);
        posRef.current = { p: 0, c: 0 };
        onActivePara(-1);
        return;
      }
      if (c === 0) { setPara(p); onActivePara(p); }
      posRef.current = { p, c };
      const u = new SpeechSynthesisUtterance(chunks[p][c]);
      const v = pickVoice(window.speechSynthesis.getVoices()
        .filter((vv) => vv.lang && vv.lang.toLowerCase().indexOf("es") === 0));
      if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = "es-ES"; }
      u.rate = rate;
      const advance = () => {
        if (runId !== runIdRef.current) return;
        if (c + 1 < chunks[p].length) step(p, c + 1);
        else step(p + 1, 0);
      };
      u.onend = advance;
      u.onerror = (e) => {
        /* "interrupted"/"canceled" llegan al pausar o saltar: no avanzar */
        if (e && (e.error === "interrupted" || e.error === "canceled")) return;
        advance();
      };
      utterRef.current = u;
      window.speechSynthesis.speak(u);
    };
    step(p0, c0);
  };

  const togglePlay = () => {
    if (!supported) return;
    if (status === "playing") {
      runIdRef.current += 1;
      window.speechSynthesis.cancel();
      setStatus("paused");
    } else {
      speakFrom(posRef.current.p, posRef.current.c);
    }
  };

  const skip = (d) => {
    if (!supported) return;
    const np = Math.min(chunks.length - 1, Math.max(0, posRef.current.p + d));
    posRef.current = { p: np, c: 0 };
    setPara(np);
    onActivePara(np);
    if (status === "playing") speakFrom(np, 0);
  };

  const changeVoice = (uri) => {
    setVoiceURI(uri);
    lsSet("voz", uri);
    if (status === "playing") { runIdRef.current += 1; window.speechSynthesis.cancel(); setStatus("paused"); }
  };
  const changeRate = (r) => {
    setRate(r);
    lsSet("velocidad", r);
    if (status === "playing") { runIdRef.current += 1; window.speechSynthesis.cancel(); setStatus("paused"); }
  };

  const copyAudio = async () => {
    const ok = await copyToClipboard(place.nombre + ".\n\n" + narrativeText(place));
    showToast(ok ? "Texto copiado" : "No se pudo copiar");
  };

  return html`<div class="audio-card">
    <div class="row">
      <div class="audio-icon"><${Icon} name="headphones" size=${22} /></div>
      <div style=${{ flex: 1, minWidth: 0 }}>
        <h3>Audioguía</h3>
        <div class="hint">
          ${status === "idle" ? "Duración estimada: " + minutes + " min" : "Párrafo " + (para + 1) + " de " + paragraphs.length + (status === "paused" ? " · en pausa" : "")}
        </div>
      </div>
    </div>

    ${supported ? html`<div>
      <div class="player-controls">
        <button class="player-btn" aria-label="Párrafo anterior" onClick=${() => skip(-1)}>
          <${Icon} name="prev" size=${22} filled />
        </button>
        <button class="player-btn big" aria-label=${status === "playing" ? "Pausa" : "Reproducir"} onClick=${togglePlay}>
          <${Icon} name=${status === "playing" ? "pause" : "play"} size=${28} filled=${status !== "playing"} />
        </button>
        <button class="player-btn" aria-label="Párrafo siguiente" onClick=${() => skip(1)}>
          <${Icon} name="next" size=${22} filled />
        </button>
      </div>

      <div class="player-progress">
        ${paragraphs.map((_, i) => html`<span key=${i}
          class=${"seg" + (i < para ? " done" : "") + (i === para && status !== "idle" ? " now" : "")}></span>`)}
      </div>

      <div class="player-opts">
        ${voices.length > 1 && html`<select value=${voiceURI || (pickVoice(voices) ? pickVoice(voices).voiceURI : "")}
          onChange=${(e) => changeVoice(e.target.value)} aria-label="Voz">
          ${voices.map((v) => html`<option key=${v.voiceURI} value=${v.voiceURI}>${v.name}</option>`)}
        </select>`}
        <select value=${String(rate)} onChange=${(e) => changeRate(parseFloat(e.target.value))} aria-label="Velocidad">
          <option value="0.85">Lenta</option>
          <option value="1">Normal</option>
          <option value="1.15">Rápida</option>
        </select>
        <button class="btn small" onClick=${copyAudio}><${Icon} name="copy" size=${14} /> Copiar</button>
      </div>
      <div class="hint" style=${{ marginTop: "8px", fontSize: "11.5px", color: "var(--ink-faint)" }}>
        Narración con la voz en castellano de tu dispositivo, sin conexión. El texto del párrafo en curso se resalta abajo.
      </div>
    </div>` : html`<div>
      <p class="hint" style=${{ margin: "10px 0", fontSize: "13px", color: "var(--ink-soft)" }}>
        Este navegador no dispone de síntesis de voz. Copia el texto y pégalo en tu app de texto a voz favorita.
      </p>
      <button class="btn primary block" onClick=${copyAudio}><${Icon} name="copy" size=${17} /> Copiar para audio</button>
    </div>`}
  </div>`;
}

/* ---------- Mapa ---------- */

function MapScreen() {
  return html`<div class="screen">
    <h1 class="screen-title">Mapa</h1>
    <p class="screen-sub">Todas las paradas del viaje en Google My Maps.</p>

    <a class="btn gold block" style=${{ marginTop: "16px" }} href=${MY_MAPS_VIEW_URL} target="_blank" rel="noopener">
      <${Icon} name="external" size=${18} /> Abrir My Maps de Roma
    </a>

    <div class="map-frame">
      <iframe src=${MY_MAPS_EMBED_URL} title="Mapa del viaje a Roma" loading="lazy" allowfullscreen></iframe>
    </div>
    <p class="map-note">
      Si el mapa integrado no carga (algunos navegadores o entornos bloquean el iframe),
      usa el botón «Abrir My Maps de Roma»: abre el mapa completo en Google Maps,
      donde puedes activar tu ubicación.
    </p>
  </div>`;
}

/* ---------- Documentos ---------- */

const DOC_CATEGORIES = ["Entradas", "Reservas", "Transporte", "Museos", "Tours", "Otros"];

function DocumentsScreen({ showToast }) {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUpload, setShowUpload] = useState(false);
  const [viewer, setViewer] = useState(null); // { title, url }
  const viewerUrlRef = useRef(null);

  const refresh = useCallback(async () => {
    try {
      setDocs(await dbListPdfs());
    } catch (e) {
      showToast("No se pudo acceder al almacenamiento local");
    }
    setLoading(false);
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  useEffect(() => () => {
    if (viewerUrlRef.current) URL.revokeObjectURL(viewerUrlRef.current);
  }, []);

  const openDoc = async (id) => {
    const doc = await dbGetPdf(id);
    if (!doc) return;
    if (viewerUrlRef.current) URL.revokeObjectURL(viewerUrlRef.current);
    const url = URL.createObjectURL(doc.blob);
    viewerUrlRef.current = url;
    setViewer({ title: doc.title, url });
  };

  const downloadDoc = async (id) => {
    const doc = await dbGetPdf(id);
    if (!doc) return;
    const url = URL.createObjectURL(doc.blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = doc.fileName || (doc.title + ".pdf");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  const deleteDoc = async (id, title) => {
    if (!window.confirm("¿Eliminar «" + title + "»? Esta acción no se puede deshacer.")) return;
    await dbDeletePdf(id);
    showToast("Documento eliminado");
    refresh();
  };

  return html`<div class="screen">
    <h1 class="screen-title">Documentos</h1>
    <p class="screen-sub">Entradas, reservas y PDFs del viaje, guardados en este dispositivo.</p>

    ${!showUpload && html`<button class="btn primary block" style=${{ marginTop: "16px" }} onClick=${() => setShowUpload(true)}>
      <${Icon} name="upload" size=${18} /> Subir PDF
    </button>`}

    ${showUpload && html`<${PdfUploader}
      onDone=${() => { setShowUpload(false); refresh(); }}
      onCancel=${() => setShowUpload(false)}
      showToast=${showToast} />`}

    <div style=${{ marginTop: "18px" }}>
      ${loading && html`<div class="empty-note">Cargando documentos...</div>`}
      ${!loading && docs.length === 0 && html`<div class="empty-note">
        Todavía no hay documentos.<br />Sube aquí tus entradas del Coliseo, Vaticano o Galería Borghese para tenerlas siempre a mano.
      </div>`}
      ${docs.map((d) => html`<div key=${d.id} class="doc-card">
        <div class="doc-icon"><${Icon} name="doc" size=${22} /></div>
        <div class="doc-main">
          <div class="doc-title">${d.title}</div>
          <div class="doc-meta">
            ${d.category && html`<span class="doc-cat">${d.category}</span>`}
            ${formatDate(d.date)} · ${formatBytes(d.size)}
          </div>
        </div>
        <div class="doc-actions">
          <button class="icon-btn" aria-label="Abrir" onClick=${() => openDoc(d.id)}><${Icon} name="open" size=${17} /></button>
          <button class="icon-btn" aria-label="Descargar" onClick=${() => downloadDoc(d.id)}><${Icon} name="download" size=${17} /></button>
          <button class="icon-btn danger" aria-label="Eliminar" onClick=${() => deleteDoc(d.id, d.title)}><${Icon} name="trash" size=${17} /></button>
        </div>
      </div>`)}
    </div>

    <div class="storage-warning">
      <span style=${{ flex: "none", marginTop: "1px" }}><${Icon} name="info" size=${16} /></span>
      <span>Los documentos se guardan solo en este dispositivo/navegador (IndexedDB).
      Si borras los datos del navegador, pueden perderse. Guarda copia de las entradas importantes en otro sitio.</span>
    </div>

    ${viewer && html`<div class="pdf-viewer">
      <div class="bar">
        <button class="icon-btn" aria-label="Cerrar" onClick=${() => setViewer(null)}><${Icon} name="x" size=${17} /></button>
        <span class="name">${viewer.title}</span>
      </div>
      <iframe src=${viewer.url} title=${viewer.title}></iframe>
    </div>`}
  </div>`;
}

function PdfUploader({ onDone, onCancel, showToast }) {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Entradas");
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);

  const pick = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    if (f.type !== "application/pdf" && !f.name.toLowerCase().endsWith(".pdf")) {
      showToast("Solo se admiten archivos PDF");
      return;
    }
    setFile(f);
    if (!title) setTitle(f.name.replace(/\.pdf$/i, ""));
  };

  const save = async () => {
    if (!file) { showToast("Elige primero un archivo PDF"); return; }
    setBusy(true);
    try {
      await dbAddPdf({
        id: "pdf-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
        title: title.trim() || file.name,
        category,
        fileName: file.name,
        size: file.size,
        date: Date.now(),
        blob: file,
      });
      showToast("Documento guardado");
      onDone();
    } catch (e) {
      showToast("Error al guardar: " + (e && e.message ? e.message : "almacenamiento no disponible"));
      setBusy(false);
    }
  };

  return html`<div class="upload-panel" style=${{ marginTop: "16px" }}>
    <input ref=${inputRef} type="file" accept="application/pdf,.pdf" style=${{ display: "none" }} onChange=${pick} />
    <button class="btn block" style=${{ marginTop: 0 }} onClick=${() => inputRef.current && inputRef.current.click()}>
      <${Icon} name="upload" size=${17} />
      ${file ? file.name : "Elegir archivo PDF"}
    </button>

    <label class="fld">Título del documento</label>
    <input type="text" value=${title} placeholder="Ej.: Entradas Coliseo 14 de julio"
      onInput=${(e) => setTitle(e.target.value)} />

    <label class="fld">Categoría</label>
    <select value=${category} onChange=${(e) => setCategory(e.target.value)}>
      ${DOC_CATEGORIES.map((c) => html`<option key=${c} value=${c}>${c}</option>`)}
    </select>

    <div style=${{ display: "flex", gap: "10px", marginTop: "14px" }}>
      <button class="btn primary" style=${{ flex: 1 }} disabled=${busy} onClick=${save}>
        ${busy ? "Guardando..." : "Guardar"}
      </button>
      <button class="btn" style=${{ flex: 1 }} onClick=${onCancel}>Cancelar</button>
    </div>
  </div>`;
}

/* ---------- Ajustes ---------- */

function SettingsScreen({ settings, setSettings, visitedMap, setVisitedMap, favMap, setFavMap, showToast }) {
  const resetVisited = () => {
    if (!window.confirm("¿Desmarcar todos los puntos visitados?")) return;
    setVisitedMap({});
    showToast("Visitados reiniciados");
  };
  const resetFavs = () => {
    if (!window.confirm("¿Borrar todos los favoritos?")) return;
    setFavMap({});
    showToast("Favoritos borrados");
  };

  const visitedCount = Object.values(visitedMap).filter(Boolean).length;
  const favCount = Object.values(favMap).filter(Boolean).length;

  return html`<div class="screen">
    <h1 class="screen-title" style=${{ marginBottom: "16px" }}>Ajustes</h1>

    <div class="setting-row">
      <div>
        <div class="lbl">Modo oscuro</div>
        <div class="sub">Mejor para callejear de noche</div>
      </div>
      <button class=${"toggle" + (settings.dark ? " on" : "")}
        aria-label="Cambiar modo oscuro"
        onClick=${() => setSettings((s) => ({ ...s, dark: !s.dark }))}></button>
    </div>

    <div class="setting-row">
      <div>
        <div class="lbl">Reiniciar visitados</div>
        <div class="sub">${visitedCount} punto${visitedCount === 1 ? "" : "s"} marcado${visitedCount === 1 ? "" : "s"}</div>
      </div>
      <button class="btn small danger" onClick=${resetVisited}>Reiniciar</button>
    </div>

    <div class="setting-row">
      <div>
        <div class="lbl">Borrar favoritos</div>
        <div class="sub">${favCount} favorito${favCount === 1 ? "" : "s"}</div>
      </div>
      <button class="btn small danger" onClick=${resetFavs}>Borrar</button>
    </div>

    <div class="section-label">Acerca de</div>
    <div class="info-card">
      <p>
        <strong>Roma 2026 — Guía histórica personal.</strong><br />
        Los textos combinan hechos confirmados, hipótesis arqueológicas y tradiciones,
        siempre señalando cuál es cuál. Las leyendas se cuentan como leyendas.
      </p>
      <p style=${{ marginTop: "8px" }}>
        Visitados, favoritos y ajustes se guardan en localStorage; los PDF, en IndexedDB.
        Todo vive solo en este dispositivo/navegador.
      </p>
    </div>
  </div>`;
}
