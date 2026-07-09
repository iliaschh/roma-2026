# ============================================================
# ROMA 2026 — empaquetador
# Genera:
#   dist/RomaGuia.html  -> app completa en UN solo archivo
#                          (React incluido, funciona offline)
#   dist/artifact.html  -> fragmento para publicar como Artifact
# Uso:  powershell -ExecutionPolicy Bypass -File build.ps1
# ============================================================

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$enc = New-Object System.Text.UTF8Encoding($false)

function Read-Text($rel) {
  [System.IO.File]::ReadAllText((Join-Path $root $rel), [System.Text.Encoding]::UTF8)
}
# Evita que un "</script>" dentro del JS rompa el HTML inline
function Escape-Js($s) { $s -replace '</script', '<\/script' }

$css = Read-Text "src/styles.css"

$jsFiles = @(
  "vendor/react.min.js",
  "vendor/react-dom.min.js",
  "vendor/htm.min.js",
  "src/lib.js",
  "src/data/day1.js",
  "src/data/day2.js",
  "src/data/day3.js",
  "src/data/day4.js",
  "src/data/day5.js",
  "src/components.js",
  "src/screens.js",
  "src/app.js"
)

$scripts = ($jsFiles | ForEach-Object {
  "<script>" + [Environment]::NewLine + (Escape-Js (Read-Text $_)) + [Environment]::NewLine + "</script>"
}) -join [Environment]::NewLine

$nl = [Environment]::NewLine

$core = '<style>' + $nl + $css + $nl + '</style>' + $nl +
        '<div id="root"></div>' + $nl + $scripts

New-Item -ItemType Directory -Force (Join-Path $root "dist") | Out-Null

# --- 1) HTML completo autocontenido ---
$standalone = '<!DOCTYPE html>' + $nl +
  '<html lang="es">' + $nl +
  '<head>' + $nl +
  '<meta charset="UTF-8" />' + $nl +
  '<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />' + $nl +
  '<meta name="theme-color" content="#a34c27" />' + $nl +
  '<title>Roma 2026 — Guía histórica personal</title>' + $nl +
  '</head>' + $nl + '<body>' + $nl + $core + $nl + '</body>' + $nl + '</html>'

[System.IO.File]::WriteAllText((Join-Path $root "dist/RomaGuia.html"), $standalone, $enc)

# --- 2) Fragmento para Claude Artifacts (sin doctype/html/head/body) ---
$fragment = '<title>Roma 2026 — Guía histórica personal</title>' + $nl + $core
[System.IO.File]::WriteAllText((Join-Path $root "dist/artifact.html"), $fragment, $enc)

Get-ChildItem (Join-Path $root "dist") | Select-Object Name, Length
Write-Host "Build OK"
