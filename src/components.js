/* ============================================================
   ROMA 2026 — componentes compartidos
   ============================================================ */

/* ---------- Iconos SVG inline ---------- */

const ICON_PATHS = {
  home: "M3 10.5 12 3l9 7.5M5 9.5V21h5v-6h4v6h5V9.5",
  route: "M6 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm12-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM8.5 16.5H15a3.5 3.5 0 0 0 0-7h-4.5",
  map: "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Zm0 0v14m6-12v14",
  doc: "M7 3h7l5 5v13H7V3Zm7 0v5h5M10 13h6m-6 4h6",
  gear: "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm7.4-2.1.9-1.4-1.6-2.8-1.7.3a6 6 0 0 0-1.2-.7L15.4 4h-3.2l-.4 1.8a6 6 0 0 0-1.2.7l-1.7-.3-1.6 2.8.9 1.4a6.5 6.5 0 0 0 0 1.4l-.9 1.4 1.6 2.8 1.7-.3c.4.3.8.5 1.2.7l.4 1.8h3.2l.4-1.8c.4-.2.8-.4 1.2-.7l1.7.3 1.6-2.8-.9-1.4c.06-.5.06-.9 0-1.4Z",
  back: "M15 5l-7 7 7 7",
  chevron: "M9 5l7 7-7 7",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm10 3-5-5",
  check: "M4 12.5 9.5 18 20 6.5",
  star: "m12 3 2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2 6.4 20.3l1.2-6.3L3 9.6l6.3-.8L12 3Z",
  copy: "M8 8h11v13H8V8Zm0 0V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v3",
  headphones: "M4 14v-2a8 8 0 1 1 16 0v2M4 14h3v6H4v-6Zm13 0h3v6h-3v-6Z",
  upload: "M12 16V4m0 0L7 9m5-5 5 5M4 20h16",
  trash: "M4 7h16M9 7V4h6v3m-8.5 0 1 13h9l1-13",
  open: "M14 4h6v6m0-6L10 14M9 5H5v14h14v-4",
  download: "M12 4v12m0 0 5-5m-5 5-5-5M4 20h16",
  x: "M5 5l14 14M19 5 5 19",
  play: "M8 5.5v13l10.5-6.5L8 5.5Z",
  pause: "M8 5v14m8-14v14",
  prev: "M7 5v14m11-14-9 7 9 7V5Z",
  next: "M17 5v14M6 5l9 7-9 7V5Z",
  info: "M12 8h.01M12 11v6m0 4a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
  external: "M14 4h6v6m0-6L10 14M9 5H5v14h14v-4"
};

function Icon({ name, size = 22, filled = false }) {
  return html`<svg
    width=${size} height=${size} viewBox="0 0 24 24"
    fill=${filled ? "currentColor" : "none"}
    stroke="currentColor" stroke-width=${filled ? "1" : "1.9"}
    stroke-linecap="round" stroke-linejoin="round"
    aria-hidden="true"
  ><path d=${ICON_PATHS[name] || ""} /></svg>`;
}

/* ---------- Navegación inferior ---------- */

const NAV_ITEMS = [
  { id: "inicio", label: "Inicio", icon: "home" },
  { id: "mapa", label: "Mapa", icon: "map" },
  { id: "docs", label: "Documentos", icon: "doc" },
  { id: "ajustes", label: "Ajustes", icon: "gear" },
];

function BottomNav({ tab, onTab }) {
  return html`<nav class="bottomnav">
    <div class="inner">
      ${NAV_ITEMS.map((it) => html`
        <button key=${it.id}
          class=${"nav-item" + (tab === it.id ? " active" : "")}
          onClick=${() => onTab(it.id)}>
          <${Icon} name=${it.icon} size=${23} />
          <span>${it.label}</span>
        </button>`)}
    </div>
  </nav>`;
}

/* ---------- Progreso del viaje ---------- */

function ProgressWidget({ visitedMap }) {
  const places = realPlaces();
  const total = places.length;
  const done = places.filter((p) => visitedMap[p.id]).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  return html`<div class="progress-card">
    <div class="progress-top">
      <span class="progress-title">Progreso del viaje</span>
      <span class="progress-pct">${pct}%</span>
    </div>
    <div class="progress-bar"><div class="progress-fill" style=${{ width: pct + "%" }}></div></div>
    <div class="progress-note">${done} de ${total} puntos visitados</div>
  </div>`;
}

/* ---------- Fila de punto de interés ---------- */

function PlaceRow({ place, index, visitedMap, favMap, onOpen }) {
  const visited = !!visitedMap[place.id];
  const fav = !!favMap[place.id];
  const cls = "place-row" + (visited ? " visited" : "") + (place.pendiente ? " pending" : "");
  return html`<button class=${cls} onClick=${() => !place.pendiente && onOpen(place.id)}>
    <span class="place-dot">${visited ? html`<${Icon} name="check" size=${16} />` : index}</span>
    <span class="place-main">
      <span class="place-name">${place.nombre}${place.opcional ? " · opcional" : ""}</span>
      <span class="place-type" style=${{ display: "block" }}>${place.tipo}</span>
    </span>
    <span class="place-flags">
      ${fav && html`<span class="fav"><${Icon} name="star" size=${16} filled /></span>`}
      ${place.pendiente
        ? html`<span class="pending-tag">Pendiente</span>`
        : html`<${Icon} name="chevron" size=${16} />`}
    </span>
  </button>`;
}

/* ---------- Tarjeta de tour (con minitours) ---------- */

function TourCard({ tour, visitedMap, favMap, onOpen }) {
  let counter = 0;
  return html`<div class="tour-card">
    <div class="tour-head">
      <div class="tour-kicker">${tour.kicker}</div>
      <div class="tour-name">${tour.nombre}</div>
      ${tour.descripcion && html`<div class="tour-desc">${tour.descripcion}</div>`}
    </div>
    ${tour.places.map((p) => {
      counter += 1;
      return html`<${PlaceRow} key=${p.id} place=${p} index=${counter}
        visitedMap=${visitedMap} favMap=${favMap} onOpen=${onOpen} />`;
    })}
    ${(tour.minitours || []).map((mt) => html`
      <div key=${mt.id}>
        <div class="minitour-label">
          ${mt.nombre}
          ${mt.pendiente && html`<span class="pending-tag">Pendiente</span>`}
        </div>
        ${mt.descripcion && html`<div style=${{ padding: "2px 16px 10px", fontSize: "13px", color: "var(--ink-faint)", lineHeight: 1.45 }}>${mt.descripcion}</div>`}
        ${mt.places.map((p) => {
          counter += 1;
          return html`<${PlaceRow} key=${p.id} place=${p} index=${counter}
            visitedMap=${visitedMap} favMap=${favMap} onOpen=${onOpen} />`;
        })}
      </div>`)}
  </div>`;
}

/* ---------- Buscador ---------- */

function SearchBar({ value, onChange, placeholder }) {
  return html`<div class="searchbar">
    <${Icon} name="search" size=${19} />
    <input
      type="search"
      value=${value}
      placeholder=${placeholder || "Buscar lugares, tours, tipos..."}
      onInput=${(e) => onChange(e.target.value)}
    />
    ${value && html`<button onClick=${() => onChange("")} aria-label="Borrar búsqueda" style=${{ color: "var(--ink-faint)", display: "flex" }}>
      <${Icon} name="x" size=${16} />
    </button>`}
  </div>`;
}

/* ---------- Toast ---------- */

function Toast({ message }) {
  if (!message) return null;
  return html`<div class="toast">${message}</div>`;
}

/* ---------- Cabecera con botón atrás ---------- */

function TopBar({ onBack, children }) {
  return html`<div class="topbar">
    <button class="back-btn" onClick=${onBack} aria-label="Volver">
      <${Icon} name="back" size=${20} />
    </button>
    <div style=${{ minWidth: 0, flex: 1 }}>${children}</div>
  </div>`;
}
