# AGENTS.md — instructions for AI assistants working on this site

## Scope

A static personal résumé website for Koibagar Orazbay (Information Systems, KBTU), made for the
Software Engineering course. Pages: Home, About me, Projects, Contact, 404. Three languages:
Kazakh (`kk`), Russian (`ru`), English (`en`). Hosting: InfinityFree (static files in `htdocs`).

Out of scope: backend, database, login, payments, analytics, external fonts, raster images.

## Commands

```bash
cd site && python3 -m http.server 8000   # run locally at http://localhost:8000
```

There is no build step and no package manager.

## Conventions

- Plain HTML5, CSS and vanilla JavaScript. No frameworks, no npm packages.
- Every page has the same header (menu + language switch) and footer (GitHub + current year).
- All visible text has a `data-i18n` key; the texts live in `lang/kk.json`, `lang/ru.json`,
  `lang/en.json`. A new key must be added to all three files.
- Text is inserted with `textContent` or `setAttribute` only. Never use `innerHTML` with any text.
- Images are SVG; every `<img>` has an `alt` (empty `alt=""` for decorative icons).
- System fonts only (`system-ui` stack). Dark theme with green accent `#3ddc84`.
- Paths are absolute from the site root (`/css/style.css`) so that the 404 page works at any URL.

## Facts — do not invent anything beyond these

- Name: Koibagar Orazbay. Study: Information Systems, KBTU.
- Project: BIS Online Shop (Angular, Django, SQLite → PostgreSQL),
  https://github.com/Orazbayvs/BIS_Online_Shop-main-2
- Skills: C++, Java, OOP, ADS, Networks, English B1. Interests: travelling. No work experience.
- GitHub: https://github.com/Orazbayvs
- Never publish a student ID, phone number, home address, grades or documents.

## Acceptance criteria

- AC-01: Home shows the name, who he is and that this is a résumé site for the Software Engineering course.
- AC-02: on Projects, the GitHub link of BIS Online Shop opens the repository.
- AC-03: on About me in Russian, choosing KAZ shows the page in Kazakh, including the menu.
- AC-04: on Contact, an empty e-mail + Send shows an error in the current language; nothing is sent.
- AC-05: at 360 px wide, no page scrolls sideways and the menu is reachable.
- AC-06: a non-existent address shows the 404 page with a link to Home.
- AC-07: Tab moves through the menu, the language switch and the links in order, with a visible focus.
