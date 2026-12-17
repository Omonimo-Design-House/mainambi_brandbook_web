# Mainambí® — Brand guidelines

Versión web de la página **01 · Plantilla** (versión 1) de Brandbook — Mainambí, diseñada en Figma por Omónimo Design House.
Publicada en https://omonimo-design-house.github.io/mainambi-brandbook-web/ (GitHub Pages sirve la carpeta `docs/`).

## Actualizar

```bash
npm install
npm run build
git add -A && git commit -m "Actualizar web" && git push
```

- `src/sections/*.jsx`: láminas de texto, una por frame de Figma (salida de get_design_context, compactada con `_shared.jsx`).
- `src/shots/*.webp`: láminas gráficas (logo, isotipo, color, tipografía, fotografía, key visuals) exportadas al 200 % desde Figma.
  Se usan cuando no hay `.jsx` con el mismo nombre. Para rehacer una: clonar el frame en una página temporal, `rescale(2)`, get_screenshot y borrar la página.
- `src/sections.mjs`: orden y alto de las láminas.
- `site.config.mjs`: fuentes, enlaces del índice, menú inferior, efecto glass.
- `src/media/`: wordmark vivo animado (lámina 11e).
- Menú: barra flotante abajo (`src/main.js`, `src/styles.css`). En escritorio muestra todos los capítulos; en celular, anterior / actual / siguiente y una hoja con la lista.
