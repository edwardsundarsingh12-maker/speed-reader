# Speed Reader — Marketing Website

A static, production-ready marketing site for the **Speed Reader** Android app.
Dark theme · violet (`#7C5CFF`) + radium green (`#4ADE80`). No build step.

## Pages
| File | Purpose |
|------|---------|
| `index.html` | Home — hero, features, workflow, benefits, screenshots, FAQ, download |
| `whats-new.html` | Changelog / release notes (with search) |
| `privacy.html` | Privacy Policy (on-device data, Gutendex passages) |
| `terms.html` | Terms of Service |
| `styles.css` | Shared design system (CSS custom properties at `:root`) |
| `app.js` | Shared interactions (nav, scroll reveal, carousel, changelog search) |
| `assets/` | App icon, 8 screenshots, feature graphic, Google Play badge |

## Preview locally
From this folder:
```bash
python -m http.server 8080
```
Then open <http://localhost:8080>.

## Before going live — replace these
1. **Google Play URL** — currently the placeholder
   `https://play.google.com/store/apps/details?id=com.speedreader.trainer`.
   Search & replace it across all 4 HTML files once you have the live listing.
2. **Screenshots / icon** — already your real assets in `assets/`. Swap any you update.
3. **Changelog** — edit `whats-new.html`; copy a `<article class="release">` block to add a version.
4. **Contact email** — set to `edwardsundarsingh12@gmail.com` throughout.
5. **Legal dates** — "Last updated" is `20 June 2026` on privacy/terms.

## Theming
All colors, radii and spacing are CSS variables in `:root` (top of `styles.css`).
Change `--violet` / `--green` to retheme the whole site.

## Accessibility & performance
- Semantic HTML, alt text on every image, visible focus styles, `prefers-reduced-motion` respected.
- Below-the-fold images use `loading="lazy"`. Fully static — drop on any host.

## Deploy to GitHub Pages
1. Push this folder to a GitHub repo (e.g. as the repo root, or `/docs`).
2. Repo **Settings → Pages → Source**: deploy from branch `main`, folder `/ (root)` or `/docs`.
3. Site goes live at `https://<user>.github.io/<repo>/`.

(If served from a project subpath and links break, keep all links relative — they already are.)
