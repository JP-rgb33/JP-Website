# Portfolio Logos — Starter Site

A minimal, responsive website to showcase the logos of your venture investments.

## Quick start
1. **Download** the ZIP or clone this folder.
2. Open `index.html` in a browser — it works off disk thanks to the **inline JSON**.
3. Replace the placeholder companies in the inline JSON (inside `index.html`) *or* edit `data/companies.json`.
4. Drop your logos into `assets/logos/` and update the file paths in the JSON.

> Tip: If you use the external `data/companies.json`, serve the site with a static server (e.g., `python3 -m http.server`) or deploy to GitHub Pages/Netlify/Vercel so the browser can fetch the JSON file.

## JSON format
Each company entry supports:
```json
{
  "name": "Acme Robotics",
  "url": "https://acme.com",
  "logo": "assets/logos/acme.svg",
  "invertForDark": true,
  "alt": "Acme Robotics logomark"
}
```

- **name**: Company name (shown in caption if enabled).
- **url**: Click-through link to the company site.
- **logo**: Path to a PNG/SVG/WebP logo (transparent background recommended).
- **invertForDark** *(optional)*: Adds a filter so dark-mode users can see dark logos.
- **alt** *(optional)*: Accessible description for screen readers.

## Logo recommendations
- Use **SVG** when possible (crisp on all screens). Otherwise PNG at ~**800–1200px wide**.
- Keep logos on a **transparent** background.
- Aim for a **wide** aspect ratio (e.g., 3:1, 2:1). The card area uses `aspect-ratio: 3/2` and scales the logo with `object-fit: contain`.
- If a logo is dark, set `"invertForDark": true` to improve contrast in dark mode.

## Customizing the page
- Update the `<title>`, `<h1>`, and tagline in `index.html`.
- Toggle **Show names** in the header or set a default by changing the `localStorage('showNames')` value.
- Adjust the grid size in `styles.css` (`minmax(160px, 1fr)`).
- Colors are CSS variables with automatic **dark-mode** via `prefers-color-scheme`.

## Deploy
- **GitHub Pages**: Push this folder to a repo → Settings → Pages → Serve from `/` (or `/docs`).
- **Netlify/Vercel**: Drag-and-drop the folder; no build step needed.
- **Any static host** works — it's plain HTML/CSS/JS.

© 2025 Your Name
