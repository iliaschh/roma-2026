/* ============================================================
   ROMA 2026 — utilidades base
   Se carga antes que los datos y los componentes.
   ============================================================ */

const html = htm.bind(React.createElement);
const { useState, useEffect, useMemo, useRef, useCallback } = React;

window.ROMA_DATA = window.ROMA_DATA || [];

/* ---------- Persistencia en localStorage ---------- */

const LS_PREFIX = "roma2026.";

function lsGet(key, fallback) {
  try {
    const raw = localStorage.getItem(LS_PREFIX + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

function lsSet(key, value) {
  try {
    localStorage.setItem(LS_PREFIX + key, JSON.stringify(value));
  } catch (e) { /* almacenamiento lleno o bloqueado: la app sigue funcionando */ }
}

/* Estado React sincronizado con localStorage */
function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => lsGet(key, fallback));
  const set = useCallback((next) => {
    setValue((prev) => {
      const v = typeof next === "function" ? next(prev) : next;
      lsSet(key, v);
      return v;
    });
  }, [key]);
  return [value, set];
}

/* ---------- Utilidades de texto ---------- */

function narrativeText(place) {
  return (place.textoNarrativo || []).join("\n\n");
}

function countWords(text) {
  return text ? text.trim().split(/\s+/).length : 0;
}

/* Divide un párrafo en frases (para locuciones cortas y estables) */
function splitSentences(text) {
  const m = text.match(/[^.!?…]+[.!?…]+[»”')\s]*|[^.!?…]+$/g);
  if (!m) return [text];
  return m.map((s) => s.trim()).filter((s) => s.length > 0);
}

/* ~150 palabras por minuto de narración en español */
function estimateMinutes(text) {
  const w = countWords(text);
  if (!w) return 0;
  return Math.max(1, Math.round(w / 150));
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    /* Fallback para contextos sin permiso de clipboard */
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e2) {
      return false;
    }
  }
}

function formatBytes(n) {
  if (!n && n !== 0) return "";
  if (n < 1024) return n + " B";
  if (n < 1024 * 1024) return (n / 1024).toFixed(0) + " KB";
  return (n / (1024 * 1024)).toFixed(1) + " MB";
}

function formatDate(ts) {
  try {
    return new Date(ts).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" });
  } catch (e) {
    return "";
  }
}

/* ---------- Acceso a los datos del viaje ---------- */

function allPlaces() {
  const out = [];
  for (const day of window.ROMA_DATA) {
    for (const tour of day.tours) {
      for (const p of tour.places) out.push(p);
      for (const mt of tour.minitours || []) {
        for (const p of mt.places) out.push(p);
      }
    }
  }
  return out;
}

function findPlace(id) {
  return allPlaces().find((p) => p.id === id) || null;
}

function findDay(dayNum) {
  return window.ROMA_DATA.find((d) => d.day === dayNum) || null;
}

/* Puntos reales (con contenido); los placeholders "pendiente" no cuentan para el progreso */
function realPlaces() {
  return allPlaces().filter((p) => !p.pendiente);
}

function pendingItems() {
  const items = [];
  for (const day of window.ROMA_DATA) {
    for (const tour of day.tours) {
      for (const p of tour.places) {
        if (p.pendiente) items.push({ kind: "punto", day, tour, place: p });
      }
      for (const mt of tour.minitours || []) {
        if (mt.pendiente) items.push({ kind: "minitour", day, tour, minitour: mt });
        for (const p of mt.places) {
          if (p.pendiente) items.push({ kind: "punto", day, tour, minitour: mt, place: p });
        }
      }
    }
  }
  return items;
}

/* ---------- IndexedDB para documentos PDF ---------- */

const DB_NAME = "roma2026-docs";
const DB_STORE = "pdfs";

function openDocsDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(DB_STORE)) {
        db.createObjectStore(DB_STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function dbAddPdf(doc) {
  const db = await openDocsDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, "readwrite");
    tx.objectStore(DB_STORE).put(doc);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/* Devuelve solo metadatos (sin blobs) para pintar la lista rápido */
async function dbListPdfs() {
  const db = await openDocsDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, "readonly");
    const req = tx.objectStore(DB_STORE).getAll();
    req.onsuccess = () => {
      const list = (req.result || []).map((d) => ({
        id: d.id, title: d.title, category: d.category,
        fileName: d.fileName, size: d.size, date: d.date,
      }));
      list.sort((a, b) => b.date - a.date);
      resolve(list);
    };
    req.onerror = () => reject(req.error);
  });
}

async function dbGetPdf(id) {
  const db = await openDocsDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, "readonly");
    const req = tx.objectStore(DB_STORE).get(id);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

async function dbDeletePdf(id) {
  const db = await openDocsDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, "readwrite");
    tx.objectStore(DB_STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/* ---------- Audio pregrabado ---------- */

/* Carpeta de MP3 narrados (audio/<id>.mp3). Ruta relativa: funciona en
   GitHub Pages y en local; si el archivo no existe (p. ej. dentro del
   Artifact, que bloquea peticiones), el reproductor cae a la voz del
   dispositivo automáticamente. */
const AUDIO_BASE = "audio/";

/* ---------- Enlaces externos ---------- */

const MY_MAPS_VIEW_URL =
  "https://www.google.com/maps/d/viewer?mid=18_9Ep0RNZ6pFIY8btPEvXC1ncR0RgxU&ll=41.85961643273586%2C12.385610999999995&z=12";
const MY_MAPS_EMBED_URL =
  "https://www.google.com/maps/d/embed?mid=18_9Ep0RNZ6pFIY8btPEvXC1ncR0RgxU&ll=41.85961643273586%2C12.385610999999995&z=12";
