# Mahesh Prajapat — Portfolio

A production-ready, static portfolio site for a Senior Software Engineer with a refined tech / agentic AI aesthetic.

## Preview locally

```bash
# Python
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy

This is a zero-build static site. It works on Netlify, Vercel, GitHub Pages, Cloudflare Pages, or any static host.

- Netlify / Vercel: connect the repo, no build command, publish directory `.`
- GitHub Pages: enable Pages for the branch, publish from root
- Cloudflare Pages: direct upload or connect the repo, framework preset **None**

## Files

- `index.html` — semantic content and structure
- `styles.css` — design system, layout, responsive styles, animations
- `script.js` — navigation, reveals, counters, typed terminal, hero canvas
- `assets/fonts/` — self-hosted variable fonts (no external font requests)
- `assets/favicon.svg`, `assets/og-preview.svg` — branding / social preview

## Notes

- SEO metadata and Open Graph tags are included.
- Accessible: skip link, keyboard-friendly nav, ARIA labels, reduced-motion support.
- No runtime dependencies or external JS libraries.
- The Email and "Say hello" actions open a prefilled Gmail compose window.
