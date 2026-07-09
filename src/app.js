/* ============================================================
   ROMA 2026 — componente raíz y navegación
   ============================================================ */

function App() {
  /* Pestaña activa de la barra inferior */
  const [tab, setTab] = useState("inicio");
  /* Pila de navegación dentro de Inicio/Rutas: día abierto y punto abierto */
  const [openDay, setOpenDay] = useState(null);
  const [openPlace, setOpenPlace] = useState(null);
  /* De dónde se abrió el punto (para volver bien): "day" o "rutas" */
  const [placeOrigin, setPlaceOrigin] = useState("day");

  const [visitedMap, setVisitedMap] = useStoredState("visitados", {});
  const [favMap, setFavMap] = useStoredState("favoritos", {});
  const [settings, setSettings] = useStoredState("ajustes", {
    dark: window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches,
  });

  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);
  const showToast = useCallback((msg) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2200);
  }, []);

  /* Modo oscuro: clase en <html> */
  useEffect(() => {
    document.documentElement.classList.toggle("dark", !!settings.dark);
  }, [settings.dark]);

  /* Al cambiar de pantalla, subir arriba */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tab, openDay, openPlace]);

  const toggleVisited = useCallback((id) => {
    setVisitedMap((m) => ({ ...m, [id]: !m[id] }));
  }, [setVisitedMap]);

  const toggleFav = useCallback((id) => {
    setFavMap((m) => ({ ...m, [id]: !m[id] }));
  }, [setFavMap]);

  const goTab = (t) => {
    setTab(t);
    setOpenDay(null);
    setOpenPlace(null);
  };

  const openPlaceFrom = (origin) => (id) => {
    setPlaceOrigin(origin);
    setOpenPlace(id);
  };

  let content;
  if (openPlace) {
    content = html`<${PlaceDetail}
      placeId=${openPlace}
      visitedMap=${visitedMap} favMap=${favMap}
      toggleVisited=${toggleVisited} toggleFav=${toggleFav}
      showToast=${showToast}
      onBack=${() => setOpenPlace(null)} />`;
  } else if (tab === "inicio" && openDay) {
    content = html`<${DayDetail}
      dayNum=${openDay}
      visitedMap=${visitedMap} favMap=${favMap}
      onBack=${() => setOpenDay(null)}
      onOpenPlace=${openPlaceFrom("day")} />`;
  } else if (tab === "inicio") {
    content = html`<${HomeScreen}
      visitedMap=${visitedMap} favMap=${favMap}
      onOpenDay=${setOpenDay}
      onOpenPlace=${openPlaceFrom("inicio")} />`;
  } else if (tab === "mapa") {
    content = html`<${MapScreen} />`;
  } else if (tab === "docs") {
    content = html`<${DocumentsScreen} showToast=${showToast} />`;
  } else {
    content = html`<${SettingsScreen}
      settings=${settings} setSettings=${setSettings}
      visitedMap=${visitedMap} setVisitedMap=${setVisitedMap}
      favMap=${favMap} setFavMap=${setFavMap}
      showToast=${showToast} />`;
  }

  return html`<div class="app">
    ${content}
    <${Toast} message=${toast} />
    <${BottomNav} tab=${tab} onTab=${goTab} />
  </div>`;
}

ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
