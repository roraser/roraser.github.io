# Roraser — portfolio

Static rebuild of roraser.com in plain HTML, CSS and a little JavaScript. There is no build step and no dependencies.

## Structure

```
index.html            Home (intro + selected works)
about/index.html      About
coachplus/ demotool/ sciur/ oro/ lecker/ voce/   Case studies (each an index.html)
assets/css/style.css  All styles (mobile-first, fluid type/spacing)
assets/js/main.js     Mobile menu (overlay below 600px)
assets/img/           Images (+ "-800" smaller copies used via srcset)
assets/video/         Looping case-study videos
```

All links are relative, so the site works at a domain root or in a GitHub Pages project subfolder.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Adding a project

1. Copy one of the case-study folders (e.g. `lecker/`) and edit its `index.html`.
2. Add a card for it in `index.html` inside `<section class="projects">`.
3. Update the PREV / NEXT links at the bottom of the neighbouring case studies.
