# NewStart NL

A bilingual (English and Dutch) website for newcomers to the Netherlands.
It gives simple explanations about the first practical steps and links to official organizations.

> This is a student project, made during the HackYourFuture AI-assisted coding course.
> The information is general and can change. Always check it with the official sources.

## Built with

- HTML5 (semantic tags such as `header`, `nav`, `main`, `section`, `footer`)
- CSS3 (CSS variables, Flexbox, Grid, media queries)
- No JavaScript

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
│   └── style.css       One shared stylesheet for all pages
└── images/
    ├── logo.svg        Logo (house with a rising sun)
    └── welcome.svg     Welcome illustration
```

## How to open the website

1. Open the project folder.
2. Double-click `index.html`. It opens in your browser.
3. Or, in VS Code: install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.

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

## What I learned

_Write here what you learned while building this project._

## Ideas for later

- Add more pages, for example about work and housing.
- Add a contact form.
- Add JavaScript, for example to remember the chosen language.
- Publish the site with GitHub Pages.
