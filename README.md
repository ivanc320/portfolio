# Portfolio · Ivan Corbacho Fuerte

Personal portfolio: career, personal projects (Matrícula Cero, Letras del Carnaval), skills, teaching and education.
Live at <https://ivanc320.github.io/portfolio/>.

## Stack

Plain HTML, CSS and JavaScript: no framework, no build step, no backend. English and Spanish with a small
translation system (`i18n.js`), light and dark themes, responsive down to 320 px, and a strict
Content-Security-Policy (set with a `<meta>` tag, because GitHub Pages can't send headers).

## Files

| File | What it does |
|---|---|
| `index.html` | All sections. English text lives here (good for search engines). |
| `i18n.js` | Spanish texts and the language switch. English is read from the page at start-up. |
| `main.js` | Theme toggle, typed text, mobile menu, active nav link. |
| `theme-init.js` | Applies the saved/system theme before the page paints. |
| `style.css` | Design tokens (light/dark) and layout. |
| `assets/` | Avatar, favicon, CV, project screenshots, Open Graph image. |
| `design/og-image.html` | Source for `assets/og-image.png` (open at 1200×630 and screenshot). |

## Run locally

```shell
python3 -m http.server 8765
```

Then open <http://localhost:8765>.

## Deploy

Push to `main` and enable GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).

## To do

- Replace `assets/avatar.svg` in the hero with a real photo.
- Add cookie-free analytics (Cloudflare Web Analytics or GoatCounter): add the snippet and allow its host in the CSP `<meta>` tag.
