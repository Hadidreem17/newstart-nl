# CLAUDE.md – NewStart NL

NewStart NL is a bilingual (English and Dutch) website for newcomers
to the Netherlands. It is a HackYourFuture student project.

## Stack

- HTML5 and CSS3 only.
- No build step, no package manager, no dependencies.

## Project structure

- `index.html` – language choice page (start page)
- `en/` – English pages: `index.html`, `living.html`, `resources.html`
- `nl/` – Dutch pages with the SAME file names as `en/`
- `css/style.css` – the one shared stylesheet for all pages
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
2. **Use external CSS.** All styles go in `css/style.css`, linked with
   `<link rel="stylesheet">`. No `<style>` blocks and no `style="..."`
   attributes in HTML. Use the color variables in `:root`, not new hex codes.

## Do not

- **Do not use JavaScript or frameworks.** No `<script>` tags, no React,
  Vue, Bootstrap, Tailwind or other libraries. Solve everything with HTML and CSS.

## Also keep in mind

- When you change an English page, change the Dutch page too (and the other way around).
- Keep text color contrast at WCAG AA level or higher.
