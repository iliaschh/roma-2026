# Roma 2026 — Guía histórica personal

**App en vivo:** https://iliaschh.github.io/roma-2026/

Web app mobile-first para organizar el viaje a Roma: rutas por días, tours,
minitours, puntos de interés con textos narrativos de audioguía, mapa,
documentos PDF, favoritos, visitados y progreso.

Es una app **React sin build**: usa React 18 + [htm](https://github.com/developit/htm)
(sintaxis tipo JSX sin compilador), así que no necesita Node ni npm.
Todo el estilo es CSS propio (paleta piedra/terracota/crema/dorado) con modo oscuro.

## Cómo usarla

- **En el móvil (recomendado):** abre el Artifact publicado desde claude.ai
  (o comparte `dist/RomaGuia.html` contigo mismo y ábrelo en el navegador del móvil:
  es un único archivo autocontenido que funciona offline).
- **En el PC:** abre `index.html` directamente en el navegador.

Los datos del usuario viven solo en el dispositivo:
visitados/favoritos/ajustes en `localStorage`, los PDF en `IndexedDB`.

## Estructura

```
index.html          Shell para uso local (carga vendor + src)
build.ps1           Empaqueta todo en dist/ (un solo HTML)
vendor/             React, ReactDOM y htm (descargados, sin CDN)
src/
  styles.css        Sistema de diseño completo (claro + oscuro)
  lib.js            Hooks, localStorage, IndexedDB, utilidades
  data/day1..5.js   DATOS DEL VIAJE — el archivo que editarás
  components.js     Iconos, BottomNav, TourCard, PlaceRow, Progreso, Buscador
  screens.js        Inicio (con buscador/filtros), Día, Punto, Audioguía,
                    Mapa, Documentos, Ajustes
  app.js            Raíz, navegación y estado global
dist/
  RomaGuia.html     App completa en un archivo (offline)
  artifact.html     Fragmento para publicar como Claude Artifact
```

## Editar rutas y puntos

Cada día es un archivo en `src/data/`. Un punto de interés tiene esta forma:

```js
{
  id: "mi-punto",              // único en toda la app
  nombre: "Nombre del lugar",
  tipo: "Iglesia",             // monumento, plaza, museo...
  dia: 2,
  tour: "Trastevere",
  resumenCorto: "...",
  datoClave: "...",
  queMirar: "...",
  mitoOLeyenda: "...",         // "" si no aplica
  textoNarrativo: ["párrafo 1", "párrafo 2"],  // array de párrafos
  pendiente: false             // true = placeholder (no cuenta en progreso)
}
```

- **Añadir un minitour:** dentro de un tour, añade al array `minitours`
  un objeto `{ id, nombre, descripcion, pendiente, places: [...] }`.
- **Añadir un día:** copia un archivo `dayN.js`, cambia `day`, `title`, `date`,
  y añade el `<script>` correspondiente en `index.html` y en la lista de
  `build.ps1`.
- En los textos usa comillas «así» o 'así' (no `"` sin escapar) dentro de
  los strings.

## Reconstruir y republicar

Tras editar datos o código:

```powershell
powershell -ExecutionPolicy Bypass -File build.ps1
```

y pide en Claude Code que republique `dist/artifact.html` (mantiene la misma URL).

## Audioguía

Cada punto tiene un reproductor con audio **pregrabado con voz neuronal**
(es-ES «Álvaro» de Microsoft Edge TTS): play/pausa, ±10 s, barra de
progreso, velocidad, y resaltado aproximado del párrafo en curso.
Los MP3 viven en `audio/<id>.mp3` (~48 kbps mono, generados con el script
`gen-audio.js` guardado en el scratchpad de Claude Code; es reanudable y
se salta los ya generados).

Si un MP3 no existe o no puede cargarse (por ejemplo, dentro del Artifact
de claude.ai, que bloquea peticiones externas), el reproductor cae
automáticamente a la síntesis de voz del dispositivo (Web Speech API),
y si tampoco hay, ofrece copiar el texto para ElevenLabs/Wondercraft.

Tras añadir o editar un texto narrativo, regenera su audio borrando el
MP3 correspondiente y ejecutando el generador de nuevo.

## Notas

- **Mapa:** la sección Mapa intenta incrustar el Google My Maps del viaje con
  iframe; algunos entornos (incluido el visor de Artifacts) bloquean iframes
  externos, por eso hay siempre un botón «Abrir My Maps de Roma» que abre el
  mapa nativo de Google, mejor opción caminando.
- **PDFs:** se guardan en IndexedDB (los archivos grandes no caben en
  localStorage). Si el navegador borra sus datos, se pierden: mantén copia de
  las entradas importantes.
- **Honestidad histórica:** los textos distinguen hechos, hipótesis
  arqueológicas, tradiciones y leyendas; las leyendas se cuentan como leyendas.
