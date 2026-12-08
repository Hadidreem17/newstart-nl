# NewStart NL

A bilingual (English and Dutch) website for newcomers to the Netherlands.
It gives simple explanations about the first practical steps and links to official organizations.

> This is a student project, made during the HackYourFuture AI-assisted coding course.
> The information is general and can change. Always check it with the official sources.

## Built with

- HTML5 (semantic tags such as `header`, `nav`, `main`, `section`, `footer`)
- CSS3 (CSS variables, Flexbox, Grid, media queries)
- Plain JavaScript for the dark mode toggle (no frameworks or libraries)

## Project structure

```
my-first-project/
├── index.html          Language choice page (start page)
├── en/                 English pages
│   ├── index.html      Home
│   ├── living.html     Daily life in the Netherlands
│   └── resources.html  Useful official links
├── nl/                 Dutch pages (same file names as en/)
│   ├── index.html
│   ├── living.html
│   └── resources.html
├── css/
│   ├── style.css       Main stylesheet for all pages
│   └── dark-mode.css   Dark mode colors and the toggle button
├── js/
│   └── theme.js        Dark mode toggle (remembers the visitor's choice)
├── images/
│   ├── logo.svg        Logo (house with a rising sun)
│   └── welcome.svg     Welcome illustration
├── CLAUDE.md           Project rules for Claude Code
└── README.md           This file
```

## How to open the website

**Option 1 – Local web server (recommended)**

From the project folder, run:

```
python -m http.server 5500
```

Then open http://localhost:5500 in your browser. Stop the server with `Ctrl + C`.

**Option 2 – VS Code Live Server**

Install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.

**Option 3 – Open the file directly**

Double-click `index.html`. This works for a quick look.

## Color palette

| Name          | Hex       | Used for                         |
|---------------|-----------|----------------------------------|
| Dutch Orange  | `#C45116` | Buttons, accents, links on white |
| Soft Orange   | `#F4A261` | Card borders, decoration         |
| Light Peach   | `#FCE4CF` | Section backgrounds, icons       |
| Warm Cream    | `#FFF8F0` | Page background                  |
| Dark Brown    | `#38271F` | All text, footer background      |
| White         | `#FFFFFF` | Cards, header                    |

## Accessibility

- Text color Dark Brown on Warm Cream has a contrast ratio of about 13.5:1.
- Small orange text is only used on white backgrounds (about 4.6:1).
- Every page has a `lang` attribute, a "skip to content" link and visible focus outlines.
- Decorative icons are hidden from screen readers (`aria-hidden="true"`).
- Layout is mobile-first and works on phones, tablets and desktops.

## Dark mode

Click the 🌙 / ☀️ button in the header to switch between light and dark mode.

- The choice is saved in the browser (`localStorage`), so it stays the same on every page and after a reload.
- With no saved choice, the site follows the device setting (`prefers-color-scheme`).
- Without JavaScript, the button is hidden and the site shows the normal light theme.
- Dark mode uses Soft Orange (`#F4A261`) for links, because Dutch Orange on a dark background does not have enough contrast.

## What I learned

I learned how to use Claude Code.

## Ideas for later

- Add more pages, for example about work and housing.
- Add a contact form.
- Add JavaScript, for example to remember the chosen language.
- Publish the site with GitHub Pages.

## About me as a developer

I am a student at HackYourFuture in the Netherlands, where I am learning
web development and how to work effectively with AI coding agents.

I am currently practising:

- HTML and CSS
- Git and GitHub
- Claude Code (AI-assisted development)

I created NewStart NL to help newcomers to the Netherlands find useful
information and resources.
