# Koibagar Orazbay — personal résumé website

A static résumé and portfolio website in three languages (Kazakh, Russian, English), made for the
Software Engineering course at KBTU. No backend and no database; it runs on InfinityFree.

## Structure

```text
site/
├── index.html        Home
├── about.html        About me / résumé
├── projects.html     Projects
├── contact.html      Contact form (mailto) and GitHub link
├── 404.html          Custom "Not found" page
├── .htaccess         HTTP → HTTPS redirect, 404 page, security headers
├── css/style.css     Dark theme with green accents, responsive 360–1920 px
├── js/i18n.js        KAZ / RUS / ENG switch, texts from lang/*.json, choice saved in localStorage
├── js/form.js        Form validation and mailto
├── lang/kk.json      Kazakh texts
├── lang/ru.json      Russian texts
├── lang/en.json      English texts
└── img/*.svg         SVG illustrations and icons
```

## Run locally

The translation files are loaded with `fetch`, which does not work from `file://`. Start a small
local server from this folder:

```bash
cd site
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to InfinityFree

1. Open the control panel → **Online File Manager** → folder `htdocs`.
2. Upload everything inside `site/` (including the hidden `.htaccess`) into `htdocs`.
3. Open `https://<your-subdomain>` and check the three languages and the 404 page.

## Add or change a text

1. Add `data-i18n="some.key"` to the element in the HTML (keep the English text inside it as the
   fallback).
2. Add `"some.key"` with its text to **all three** files in `lang/`.

## Before publishing

- Replace `CONTACT_EMAIL` in `js/form.js` with the separate e-mail for this site.
- Replace the `[to be added]` placeholders with real information, or remove them.
- Check the Kazakh texts listed in `_review_needed` in `lang/kk.json`.
