# Shreyash Litoria — Interactive 3D Portfolio

Three.js scene + console that opens Figma-designed portfolio pages (UX, illustration, 3D, music, about).

## Develop
    npm install
    python3 -m http.server 8124      # dev build (importmap, uses main.js directly)

## Production build
    npm run build                    # -> dist/ (bundled, minified, hashed assets)
    npm run serve

## Deploy (Vercel)
`vercel.json` sets `npm install` → `python3 build.py` → output `dist/`. Cache headers are defined there.
