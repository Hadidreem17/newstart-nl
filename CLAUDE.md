# CLAUDE.md – NewStart NL

NewStart NL is a bilingual (English and Dutch) website for newcomers
to the Netherlands. It is a HackYourFuture student project.

## Stack

- HTML5 and CSS3, plus small plain (vanilla) JavaScript files in `js/`.
- No build step, no package manager, no dependencies.

## Project structure

- `index.html` – language choice page (start page)
- `en/` – English pages: `index.html`, `living.html`, `resources.html`
- `nl/` – Dutch pages with the SAME file names as `en/`
- `css/style.css` – the main stylesheet for all pages
- `css/dark-mode.css` – dark mode styles only
- `js/theme.js` – dark mode toggle (plain JavaScript)
- `images/` – logo and illustrations (SVG)

## Preview the website

Start a local web server from the project root:

    python -m http.server 5500

Then open http://localhost:5500 in the browser.
Alternative: in VS Code, right-click `index.html` → "Open with Live Server".

## Coding conventions

1. **Use semantic HTML.** Use tags that describe their meaning:
   `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<h1>`–`<h3>`,
   `<ul>`/`<li>` for lists. Use `<div>` only for layout without meaning.
   Every image needs an `alt` text (empty `alt=""` only for decoration).
2. **Use external CSS.** General styles go in `css/style.css`; dark mode
   styles go in `css/dark-mode.css`. Link them with `<link rel="stylesheet">`.
   No `<style>` blocks and no `style="..."` attributes in HTML. Use color
   variables, not loose hex codes.

## Do not

- **Do not use frameworks or libraries.** No React, Vue, Bootstrap,
  Tailwind, jQuery or other libraries. Use plain JavaScript only, in
  separate files in `js/`. No inline `<script>` code and no `onclick`
  attributes in HTML. Prefer HTML and CSS when they can do the job.

## Also keep in mind

- When you change an English page, change the Dutch page too (and the other way around).
- Keep text color contrast at WCAG AA level or higher.
