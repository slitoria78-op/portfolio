# Visual upgrade - what changed (source of truth: Website Visual Upgrade Guidelines)
Files modified: main.js, style.css, index.html (+ pages/illus/*.webp added earlier). Backups of each pass: main.bak*.js, style.bak*.css, index.bak*.html (bak4 = state before this upgrade).
Revert any pass by restoring the matching backup, or delete the labelled block:
- Lighting (key/fill/rim/hemisphere): block after `const sun` in main.js
- Contact shadows + AO halos: `buildContact`
- Materials (wood, rocks, hills, key gloss): traverse block in `init`, `KEY_ROUGH`
- Idle screen content: `drawIdle`
- Key labels / tooltips / keyboard access: `buildKeyNav`, `updateKeyNav`, `#tip`, `#keynav`
- Sky accents + clouds: `buildSky`, `buildPlane`, `updateSky`
- Responsive: `homeLean`, accents hidden below 900px / non-wide aspect
- Fallback when WebGL fails: inline `__fallback` script in index.html
