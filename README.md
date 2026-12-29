# Abin Subu portfolio

A static portfolio site in plain HTML, CSS and JavaScript. There is no build step: open `index.html` in a browser.

- `index.html`: all the content
- `css/style.css`: styles, in px, with the colours listed at the top
- `js/main.js`: header and menu, tech stack buttons, copy email button and scroll animations
- Bootstrap (layout) and GSAP (animation) load from a CDN, so the page needs an internet connection
- `images/`: portrait and favicon
- `images/work/`: project screenshots, one full-length page each for laptop (1280 px wide) and phone (440 px wide)
- `images/work/laptop-frame.webp`, `images/work/phone-frame.webp`: the devices around them, with see-through screens
- `images/work/*-wide.webp`, `images/work/*-detail.webp`: close-ups for the case studies

## Publish with GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository, open Settings, then Pages.
3. Under "Build and deployment", choose "Deploy from a branch", then `main` and `/ (root)`.
