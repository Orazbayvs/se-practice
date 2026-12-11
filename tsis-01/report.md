# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Claude (claude.ai), Pro plan (paid; the teacher allowed it on 2026-12-07, see §2.5) |
| Assistant (tool) | Claude |
| Exact model (with its version, or `not displayed`) | Claude Opus 5.5 (`claude-opus-5-5`) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Static HTML, CSS and JavaScript; no CSS framework; translations in JSON files |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | InfinityFree, orazbay.page.gd |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | My course teacher and potential employers |
| User goals | Evaluate my work, understand who I am, look through my projects and contact me |
| Scope | Four pages: Home, About me, Projects and Contact; every page is available in three languages (Kazakh, Russian, English) |
| Constraints | The site runs on free InfinityFree hosting, without a database; only truthful content; no paid services; deadline 11 December 2026 |
| Risks | Publishing too much about myself (my student ID or similar); a wrong translation of the site; the contact form not delivering the message to my e-mail; the new subdomain may take up to 72 hours to become reachable (DNS) |
| Exclusions | No account creation and no login: visitors can only view the site; no payments, because nothing is sold; no private personal data about me or about other people |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | Every page has a navigation menu with links to all four pages: Home, About me, Projects and Contact. |
| FR-02 | The Home page shows a short introduction: who I am and that this is my résumé website, made for the Software Engineering course. |
| FR-03 | The About me page shows my university (KBTU), my skills and my interests. |
| FR-04 | The Projects page shows the BIS Online Shop project: a short description, the technologies it uses and a link to its GitHub repository. |
| FR-05 | The Contact page has a form with three fields: name, e-mail and message. |
| FR-06 | If a form field is empty or the e-mail address is not valid, the form shows an error message next to that field in the current language and is not sent. |
| FR-07 | When all fields are valid and the visitor presses Send, the site opens the visitor's e-mail program with a message to my site e-mail address. |
| FR-08 | The Contact page shows a link to my GitHub profile. |
| FR-09 | Every page has a language switch for Kazakh, Russian and English; switching keeps the visitor on the same page, and the chosen language is remembered on the next visit. |
| FR-10 | Opening a page that does not exist shows a 404 "Not found" page with a link back to the Home page. |
| FR-11 | Every page has a footer with a link to my GitHub profile and the current year. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | responsiveness | Every page is readable without horizontal scrolling at screen widths from 360 px to 1920 px. |
| NFR-02 | performance | Lighthouse Performance score on mobile is 80 or higher, and the Home page loads in under 3 seconds. |
| NFR-03 | accessibility | Lighthouse Accessibility score is 90 or higher; every image has an alt text; the menu, the language switch and the form work with the keyboard only. |
| NFR-04 | usability | From any page, every other page can be reached in 2 clicks or fewer. |
| NFR-05 | privacy | No page and no source file contains my student ID, phone number, home address, grades or documents. |
| NFR-06 | security | The site is served over HTTPS and http:// redirects to https://; no passwords or keys are in the code; text typed into the form is never executed as HTML. |
| NFR-07 | maintainability | The texts of the three languages are kept in separate translation files, not in three copies of every page; the repository has a README with instructions. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As the course teacher, I want to understand on the Home page who I am, so that I can check whether the site meets the assignment. |
| US-02 | As a potential employer, I want to look at my project, so that I can understand my level. |
| US-03 | As a visitor, I want to read the site in my own language, so that I understand its content. |
| US-04 | As a visitor, I want to contact the author through a form, so that I can ask a question. |
| US-05 | As a visitor on a phone, I want to use the site on a small screen, so that I can view it wherever it is convenient. |
| US-06 | As a visitor who followed a wrong link, I want to see a clear error page, so that I can get back to the site. |
| US-07 | As a visitor without a mouse, I want to move through the site with the keyboard, so that I can use it without a mouse. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | the Home page is open | I look at the first screen | I see the author's name, who he is and that this is a résumé site for the Software Engineering course |
| AC-02 | US-02 | the Projects page is open | I click the GitHub link of BIS Online Shop | the project's GitHub repository opens |
| AC-03 | US-03 | the About me page is open in Russian | I choose KAZ in the language switch | the About me page is shown in Kazakh, including the menu |
| AC-04 | US-04 | the Contact page is open | I leave the e-mail field empty and press Send | an error is shown next to the field in the current language and nothing is sent |
| AC-05 | US-05 | the screen is 360 px wide | I open any page | there is no horizontal scroll and the menu is reachable |
| AC-06 | US-06 | the site is online | I open an address that does not exist | a 404 "Not found" page with a link to Home is shown |
| AC-07 | US-07 | the Home page is open | I press Tab repeatedly | the menu links, the language switch and the other links are focused one after another |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Page skeleton: four pages, menu, footer | FR-01, FR-11, US-01 | must | 1 | done |
| Page texts for Home, About me and Projects | FR-02, FR-03, FR-04, US-01, US-02 | must | 1 | done |
| Contact form with field validation | FR-05, FR-06, FR-07, US-04 | should | 2 | todo |
| KAZ / RUS / ENG language switch and translations | FR-09, NFR-07, US-03 | must | 2 | todo |
| Responsive layout 360–1920 px | NFR-01, US-05 | should | 1 | done |
| 404 page | FR-10, US-06 | must | 1 | done |
| Keyboard access, alt text, Lighthouse | NFR-02, NFR-03, US-07 | should | 2 | todo |
| HTTPS redirect and privacy check | NFR-05, NFR-06 | must | 1 | done |
| GitHub link on the Contact page | FR-08 | should | 1 | done |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-07 | 999887a | — | Baseline, 11 FR, 7 NFR, 7 user stories with Given / When / Then criteria, backlog in two iterations, content inventory, personal details, five risks and the contact method |
| CP2 Design | 2026-12-07 | ce11da8 | Asked the teacher whether I may use a paid Claude plan for vibe-coding; answer: allowed, the important part is to record the exact prompts | Setup (§1), sitemap, desktop and mobile wireframes, sequence and component diagrams, architecture, two design decisions, reused components; system fonts chosen |
| CP3 Prototype | 2026-12-07 | 27a4fb6 | — | First AI output committed unchanged (`6425232`); clean-up (`265fd2f`): real facts instead of placeholders, the name in three languages, the site e-mail; first deploy to InfinityFree, HTTPS, the http→https redirect and the 404 page checked in a browser; iteration 1 done |
| CP4 Quality | 2026-12-11 | 378a6b6 | — | Translations reviewed in all three languages, 17 executed tests (T-11 FAIL from the browser cache, retest T-17 PASS), traceability for AC-01..AC-07, security and dependability, the agentic review with 3 accepted / 1 corrected / 1 rejected and the fixes in `site/`, six AI exchanges with my evaluations |
| CP5 Launch | 2026-12-11 | fa222ff | — | Final upload of the review fixes to InfinityFree and checks in a private window, Lighthouse 100 on mobile and desktop, W3C without errors, the user test, screenshots in `evidence/`, the launch record (§9), the known FAIL L1 (§9.3), the reflection and `submission.yml`; tag `tsis-01-release` |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Page texts (Home, About me, Projects, Contact) | yes | yes | yes | Written by me, corrected by AI, final check by me; owner: me | My own text |
| BIS Online Shop project description | yes | yes | yes | My own project; owner: me | My own work |
| Illustrations (SVG) | n/a | n/a | n/a | Generated by Claude (AI) at my request | No third-party rights; disclosed as AI-generated |
| GitHub icon | n/a | n/a | n/a | GitHub logo, owner: GitHub | Used only as a link to my profile, as GitHub's logo guidelines allow |
| Fonts | n/a | n/a | n/a | System fonts of the visitor's device (for example San Francisco on Mac, Segoe UI on Windows) | Come with the visitor's operating system; no font files are shipped with the site |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| First and last name | public | The teacher must be able to confirm that the site is mine, and employers need to know my name |
| University (KBTU) | public | An employer can see where I study, and the teacher can confirm that the project is mine |
| GitHub profile | public | So that anyone interested can study my project in more detail |
| Separate e-mail for the site | public | I do not want to clutter my main inbox, and a separate address keeps all mail about this site in one place |
| Photo of myself | omitted | I do not wish to publish my own photo |
| Student ID, phone number, home address, grades | omitted | The assignment forbids publishing them |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Publishing too much about myself, such as my student ID, phone number, home address or grades, which someone could misuse | I classified every personal detail in 3.2 and omitted the student ID, phone number, home address, grades and my photo; only my name, university, GitHub and a separate site e-mail are public |
| Copyright | Using someone else's picture, text or font without the right to do so | The illustrations are SVGs generated by AI (Claude) for my site, so no other person's permission is needed, and they are disclosed as AI-generated; I use only basic common fonts (system fonts or freely licensed fonts) |
| False claims | The site could say something untrue or exaggerated about me, for example skills or experience I do not have | I write all the information about myself, the AI only corrects it, and I check everything again so that it matches the truth |
| Bias in generated text | The AI could write template-like or inaccurate text, or translate a page incorrectly, especially into Kazakh | I check the Kazakh version myself, because Kazakh is my first language; I also check the Russian and English versions |
| Account security | Someone could get into my hosting account and replace or delete the site | The hosting password is known only to me and is never stored in the repository or on the site |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

The Contact page has a form with name, e-mail and message fields. After validation, Send opens the visitor's own e-mail program (a `mailto:` link) addressed to a separate e-mail created only for this site; the page also links to my GitHub profile. This is safe because neither my main e-mail nor my phone number is published, and the site has no database or server code, so no messages or visitor data are stored on the site.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Home (index.html)
├── About me (about.html)
├── Projects (projects.html)
│   └── BIS Online Shop → GitHub repository (external)
├── Contact (contact.html)
│   └── form → visitor's e-mail program (mailto), GitHub link
└── 404 Not found (404.html, any wrong address) → link to Home

Every page: the same menu, the KAZ / RUS / ENG switch and the footer (GitHub, year).
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `design/wireframe-desktop.puml` (PlantUML salt) |
| Mobile | `design/wireframe-mobile.puml` (PlantUML salt) |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence: switching the language | `design/sequence-language-switch.mmd` (Mermaid) |
| Structure | component: pages, scripts, translations, hosting | `design/component-structure.mmd` (Mermaid) |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Five static HTML pages (index, about, projects, contact, 404) sharing one `style.css`; `i18n.js` on every page; `form.js` only on Contact; images as SVG in `img/` |
| Navigation | The same menu on every page (Home, About me, Projects, Contact), so every page is one click away; wrong addresses go to `404.html` through `.htaccess` |
| Language switching | A KAZ / RUS / ENG drop-down on every page; `i18n.js` loads `lang/kk.json`, `lang/ru.json` or `lang/en.json`, puts the texts into the page with `textContent`, sets `<html lang>` and stays on the same page |
| Storage | No database and no server code; only the chosen language is saved in the visitor's browser (`localStorage`); form messages are not stored, they go through the visitor's own e-mail program |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | A KAZ / RUS / ENG drop-down with text labels for the language switch | Country flags | A flag does not always mean that language, so it can raise questions and touch on sensitive issues: in Kazakhstan the first language is Kazakh, but about half of the people speak Russian and some hardly know Kazakh; what I give up: a flag is seen at once, while a text label has to be read |
| 2 | SVG illustrations generated by AI instead of photos | Real photos | AI-generated images carry no third-party copyright, so I can use them in my work without copyright problems, and they are disclosed as AI-generated; what I give up: the AI may not be able to draw exactly what I need in detail |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| GitHub logo (icon) | Footer and the Contact page, as the link to my GitHub profile | GitHub trademark; used only to link to my profile, as GitHub's logo guidelines allow |
| System fonts (system-ui font stack) | All pages | Come with the visitor's operating system; no font files are shipped |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `6425232` (`tsis-01: first AI output, unchanged`)

The exact initial prompt:

```text
Сделай статический сайт-визитку и портфолио студента направления Information Systems (бакалавриат, КБТУ), без бэкенда и базы данных, готовый для хостинга на InfinityFree.

Страницы и структура:
1. Главная страница — краткое представление, ключевые навыки и ссылки на разделы.
2. О себе / резюме — образование, учебные и командные проекты и технические навыки.
3. Проекты — карточки учебных проектов с описанием задач и стека.
4. Контакты — форма обратной связи с проверкой полей и отправкой через mailto.
5. Страница 404 — понятное сообщение о несуществующей странице и ссылка на главную.

Оформление и функциональность:
- Одинаковое меню навигации на каждой странице и футер со ссылкой на GitHub и текущим годом.
- Тёмная тема с зелёными акцентами.
- Переключение трёх языков (KAZ / RUS / ENG) через выпадающий список, хранение переводов в JSON-файлах и сохранение выбранного языка между перезагрузками. Сообщения об ошибках формы тоже должны выводиться на выбранном языке.
- Только SVG-иллюстрации/иконки и системные шрифты (без тяжёлых внешних шрифтов и растровой графики там, где уместен SVG).
- Адаптивная вёрстка под ширину экранов от 360 px до 1920 px и полная доступность с клавиатуры (фокус, навигация Tab/Enter, корректные семантические теги и подписи).
- Безопасный вывод пользовательского ввода: текст из формы никогда не вставляется как HTML.
- Конфиг `.htaccess` для InfinityFree: редирект с HTTP на HTTPS и кастомная страница 404.

Ограничения по данным:
- Нигде на сайте не указывать личный ID, номер телефона и точный адрес проживания.

Факты обо мне (не придумывай ничего сверх этого):
* Имя: Koibagar Orazbay
* Учёба: Information Systems, КБТУ; сайт-резюме для курса Software Engineering
* Проект: BIS Online Shop — онлайн-магазин (Angular, Django, SQLite → PostgreSQL), ссылка на GitHub: https://github.com/Orazbayvs/BIS_Online_Shop-main-2
* Навыки: C++, Java, OOP, ADS, Networks, English B1
* Интересы: путешествия
* Опыта работы нет — раздел про опыт работы не делай.
* На странице «Контакты» размести ссылку на GitHub.
* Тексты переводов на казахский я проверю сам; отметь места в переводах, где нужна сверка.
Если каких-то данных не хватает — ставь аккуратную заглушку, а не выдумывай.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Searched `style.css` for every class name and checked that each one is used in the HTML; all are used. Found the empty `site/.gitkeep` left from the template and removed it |
| Placeholder text | Searched for `[to be added]`, `example.com`, Lorem ipsum and John Doe. Found four placeholders the AI left on purpose: years of study, my team role, the project tasks and the contact e-mail `your-site-email@example.com` in `form.js`. Replaced them with real facts and with the separate site e-mail |
| Fabricated claims | Compared every text in `lang/*.json` and the HTML with my facts (name, KBTU, BIS Online Shop, skills, interests). none found: the AI made up no work experience, awards or extra projects |
| Exposed secrets | Searched for keys, tokens and passwords (`grep` for api key, password, secret, token) and ran the checker (W2): none found. The hosting password is not in the repository |
| Unnecessary packages | none found: the site has no `package.json`, no npm packages and no external libraries or fonts |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Menu: Home | navigation | Басты бет | Главная | Home |
| Menu: About me | navigation | Мен туралы | Обо мне | About me |
| Menu: Contact | navigation | Байланыс | Контакты | Contact |
| Button: Send (form) | button | Жіберу | Отправить | Send |
| Button: See my projects (Home) | button | Жобаларым | Мои проекты | See my projects |
| Button: back to Home (404) | button | Басты бетке | На главную | Back to Home |
| Error: empty e-mail | validation | Электрондық пошта мекенжайын енгізіңіз. | Введите адрес электронной почты. | Please enter your e-mail. |
| Error: invalid e-mail | validation | Дұрыс мекенжай енгізіңіз, мысалы name@example.com. | Введите корректный адрес, например name@example.com. | Please enter a valid e-mail, for example name@example.com. |
| Error: message too short | validation | Хабарлама жазыңыз (кемінде 10 таңба). | Напишите сообщение (не менее 10 символов). | Please write a message (at least 10 characters). |
| Page title: Home | metadata | Қойбағар Оразбай — Басты бет | Койбагар Оразбай — Главная | Koibagar Orazbay — Home |
| Page title: 404 | metadata | 404 — Бет табылмады | 404 — Страница не найдена | 404 — Page not found |
| Name | content | Қойбағар Оразбай | Койбагар Оразбай | Koibagar Orazbay |
| Home: introduction | content | Бұл — Software Engineering курсы үшін жасалған менің түйіндеме сайтым. | Это мой сайт-резюме, сделанный для курса Software Engineering. | This is my résumé website, made for the Software Engineering course. |
| About me: lead | content | Мен ҚБТУ-да Information Systems мамандығы бойынша оқимын. Бұл бет — менің қысқаша түйіндемем. | Я изучаю Information Systems в КБТУ. Эта страница — моё краткое резюме. | I study Information Systems at KBTU. This page is my short résumé. |
| Projects: BIS Online Shop tasks | content | Авторизация; сатып алушы немесе дүкен ретінде тіркелу; қолдау бөлімі; интерфейстің бірнеше тілі. | Авторизация; регистрация как покупатель или как магазин; раздел поддержки; несколько языков интерфейса. | Sign-in; registration as a buyer or as a shop; a support section; several interface languages. |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | The translations were made by Claude (AI). I checked the Kazakh version myself, because Kazakh is my first language. I also checked the Russian and English versions on all pages |
| How the switch keeps the visitor on the same page | The KAZ / RUS / ENG drop-down does not load another page: `i18n.js` replaces the texts on the current page from `lang/<code>.json`, so the visitor stays where they are; the choice is saved in `localStorage` and applied on every next page |
| `lang` attribute per language | `i18n.js` sets `<html lang="kk">`, `lang="ru"` or `lang="en"` when the language changes; the HTML starts with `lang="en"`, the fallback text |
| UTF-8 and Kazakh letters checked on the deployed site | Every page has `<meta charset="UTF-8">`. On https://orazbay.page.gd in Kazakh the letters ә, ғ, қ, ң, ұ, ү, і (for example «Сәлем», «Қойбағар», «Менің», «Бұл», «үшін», «Негізгі») and the Cyrillic text display correctly; ө and һ do not occur in the site's texts |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-02 | T-01, T-02 | PASS |
| AC-02 | FR-04 | T-07 | PASS |
| AC-03 | FR-09 | T-03, T-04 | PASS |
| AC-04 | FR-05, FR-06 | T-09, T-10 | PASS |
| AC-05 | NFR-01 | T-05 | PASS |
| AC-06 | FR-10 | T-15 | PASS |
| AC-07 | NFR-03 | T-13 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | On every page, click each of the four menu items | The right page opens and the current item is highlighted | As expected on all pages | PASS | Safari, macOS (MacBook), https://orazbay.page.gd |
| T-02 | navigation | Open Home and look at the first screen | Name, “Information Systems student at KBTU” and the Software Engineering course sentence are visible | As expected | PASS | Safari, macOS (MacBook), https://orazbay.page.gd |
| T-03 | language switching | Open About me in RUS, choose KAZ | The page and the menu switch to Kazakh, the address stays the same | As expected | PASS | Safari, macOS (MacBook), https://orazbay.page.gd |
| T-04 | language switching | Choose ENG, go to Projects, reload (Cmd+R) | The site is still in English | As expected | PASS | Safari, macOS (MacBook), https://orazbay.page.gd |
| T-05 | responsive layout | Open every page on a phone | No horizontal scroll; the menu is visible | As expected | PASS | Safari, iPhone, https://orazbay.page.gd |
| T-06 | responsive layout | Open every page in a full-size window on a large screen | Nothing is stretched or broken | As expected | PASS | Safari, macOS (MacBook), https://orazbay.page.gd |
| T-07 | links | Projects → “View the code on GitHub” | The BIS_Online_Shop-main-2 repository opens | As expected | PASS | Safari, macOS (MacBook), https://orazbay.page.gd |
| T-08 | links | Click GitHub in the footer and on Contact | The Orazbayvs GitHub profile opens | As expected | PASS | Safari, macOS (MacBook), https://orazbay.page.gd |
| T-09 | forms | Contact: fill in name and message, leave e-mail empty, press Send | An error next to the e-mail field in the current language; the e-mail program does not open | As expected | PASS | Safari, macOS (MacBook), https://orazbay.page.gd |
| T-10 | forms | Type `abc` in the e-mail field, press Send | The “enter a valid e-mail” error is shown | As expected | PASS | Safari, macOS (MacBook), https://orazbay.page.gd |
| T-11 | forms | Fill in all fields correctly, press Send | The e-mail program opens with a message to orazbaycite@gmail.com | The e-mail program opened, but “To” was `your-site-email@example.com`: the browser still used the old cached `form.js`, although the file on the server already had the new address | FAIL | Safari, macOS (MacBook), https://orazbay.page.gd |
| T-12 | forms | Put `<img src=x onerror=alert(1)>` in the message, fill the rest correctly, press Send | No pop-up; the text goes into the e-mail as plain text | No pop-up; the e-mail body shows the text literally | PASS | Safari, macOS (MacBook), https://orazbay.page.gd |
| T-13 | accessibility | On Home press Option+Tab repeatedly | “Skip to content”, the menu, the language switch and the buttons are focused in order with a visible frame | As expected | PASS | Safari, macOS (MacBook), https://orazbay.page.gd |
| T-14 | browser compatibility | Open the site in a second browser and repeat the main steps | It looks and works the same | As expected | PASS | Chrome, macOS (MacBook), https://orazbay.page.gd |
| T-15 | error handling | Open https://orazbay.page.gd/qwerty | The site's own 404 page with a link to Home | As expected | PASS | Safari, macOS (MacBook), https://orazbay.page.gd |
| T-16 | deployed-site | Type `http://orazbay.page.gd` | The address changes to `https://` | As expected | PASS | Safari, macOS (MacBook), https://orazbay.page.gd |
| T-17 | forms | Retest of T-11 in a private window (no cache) | The e-mail program opens with a message to orazbaycite@gmail.com | “To”: orazbaycite@gmail.com; subject and body in Russian as chosen | PASS | Safari private window, macOS (MacBook), https://orazbay.page.gd |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Lighthouse (PageSpeed Insights), mobile | https://orazbay.page.gd: performance, accessibility, best practices, SEO | 100 / 100 / 100 / 100; FCP 0.9 s, LCP 1.2 s (`evidence/lighthouse-mobile.png`) |
| Lighthouse (PageSpeed Insights), desktop | The same page on desktop | 100 / 100 / 100 / 100; FCP 0.2 s, LCP 0.3 s (`evidence/lighthouse-desktop.png`) |
| W3C Nu Html Checker (vnu 26.12.10), file upload | `site/index.html`: HTML validity | No errors or warnings (`evidence/w3c-index.png`) |

```text
PageSpeed Insights — https://orazbay.page.gd — 2026-12-11
Mobile:  Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100 · Agentic browsing 2/2
         First Contentful Paint 0.9 s · Largest Contentful Paint 1.2 s
Desktop: Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100 · Agentic browsing 2/2
         First Contentful Paint 0.2 s · Largest Contentful Paint 0.3 s

Nu Html Checker — index.html (checked with vnu 26.12.10)
Document checking completed. No errors or warnings to show.
Used the HTML parser. Total execution time 11 milliseconds.
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| A friend, playing the role of the teacher | Opened https://orazbay.page.gd and checked the whole site the way a teacher would: the pages, the menu, the language switch and the contact form | No errors. One observation: when you move to another page with Russian chosen, the page shows English for a split second and then switches to Russian | Nothing: I decided it is not serious, because the text switches almost at once and nothing is lost. I recorded it as a known limitation in §9.1 (the English text in the HTML is shown until the translation file loads) |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | yes | The free InfinityFree SSL certificate; `.htaccess` redirects http to https (T-16 PASS); a Content-Security-Policy header was added after the review |
| Input validation | yes | `js/form.js` checks name (2+ characters), e-mail format and message (10+ characters) and shows errors in the current language (T-09, T-10 PASS); all text is set with `textContent`, never as HTML (T-12 PASS) |
| Secret handling | no secrets | The site has no keys or passwords; the hosting and e-mail passwords are known only to me and are not in the repository; checker W2 found no key-like strings |
| Authentication (`none`, or the threat model) | none | Visitors can only view the site; there are no accounts, no login and nothing private behind a password |
| Graceful failure | yes | A wrong address shows the custom 404 page (T-15 PASS); if a translation file fails to load, the current text stays and the language switch goes back to the current language (checked by blocking `lang/ru.json` in a local test); without JavaScript the English text in the HTML stays; every image has an `alt` text |
| Backup of source files | yes | The source is in GitHub (`Orazbayvs/se-practice`, branch `tsis-01`) and on my MacBook; InfinityFree holds only a copy of `site/` |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | The first prompt (§5.1) listed every page, the three languages, the form rules, the security rules and a facts-only block; the review prompt (§8.2) pointed to FR-01..FR-11, NFR-01..NFR-07 and AC-01..AC-07 in §2.2–2.3; `site/AGENTS.md` repeats the acceptance criteria |
| Repository map | `site/README.md` and `site/AGENTS.md` describe the folder structure (pages, `css/`, `js/`, `lang/`, `img/`, `.htaccess`); the review prompt names the folder `tsis-01/site/` and the file types in it |
| Constraints | InfinityFree free hosting, static files only, no backend, no database, no build step; system fonts and SVG only; never publish a student ID, phone number or home address |
| Relevant files | For the first version: the prompt with my facts; for the clean-up: the files with placeholders (`about.html`, `projects.html`, `js/form.js`, `lang/*.json`); for the review: all files in `site/` and `report.md` §2.2–2.3 |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

Reviewing agent: Claude Opus 5.5 (`claude-opus-5-5`), 2026-12-11.

```text
Review the static website in tsis-01/site/ (HTML, CSS, vanilla JS, lang/*.json, .htaccess) against:
1) my requirements in tsis-01/report.md §2.2–2.3 (FR-01..FR-11, NFR-01..NFR-07, AC-01..AC-07);
2) security (XSS, headers, HTTPS, secrets);
3) accessibility (keyboard, focus, motion, screen readers, WCAG 2.2 AA);
4) maintainability (duplication, caching, failure handling).
Constraints: InfinityFree free hosting, static files only, no backend, no database, no build step.
List concrete findings with the file, the problem and a suggested fix.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | `img/hero.svg`: the cursor blinks forever and ignores “reduce motion” (WCAG 2.2.2); remove the `<animate>` | accepted | An endless animation can distract people who are sensitive to motion, and the cursor adds nothing; removing it is one line | `<animate>` removed from `img/hero.svg`; the picture still shows the cursor |
| 2 | `.htaccess`: no Content-Security-Policy; add one that allows scripts, styles and images only from the site itself | accepted | Another layer against XSS (NFR-06); the site uses only its own files, so nothing breaks | `Header set Content-Security-Policy "default-src 'self'; …"` in `.htaccess` |
| 3 | `js/i18n.js`: if a translation file fails to load, the switch shows the new language while the text stays in the old one; put the switch back | accepted | The switch must never show a language the page is not in; this is the graceful failure in §7.5 | Local test with `lang/ru.json` blocked: the switch went back to KAZ and the page stayed in Kazakh |
| 4 | Browsers keep old JS and CSS (my T-11); add a build step that puts a content hash into every file name | corrected | The cause is right, but my constraints say no build step; I kept the idea and added `?v=2` by hand to the CSS and JS links | `?v=2` on `style.css`, `i18n.js` and `form.js` in all five pages; T-11 / T-17 |
| 5 | `js/form.js`: `mailto` does not work without a mail program; replace it with a PHP script that sends the e-mail from the server | rejected | It goes against my baseline (no server code) and §3.4 (no messages stored on the site); free InfinityFree hosting cannot send mail reliably | Baseline in §2.1, contact method in §3.4 |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://orazbay.page.gd |
| Final commit | `378a6b6` (the last commit that changed `site/`; the release on InfinityFree is built from it) |
| Release tag | `tsis-01-release` |
| Launch date | 2026-12-07 (first deploy); final release 2026-12-11 |
| Hosting limitations | Free InfinityFree hosting: a new subdomain can take up to 72 hours to appear in DNS; a bot-check page blocks automated tools (curl, the checker, validators by URL), so deployed checks were done in a browser; the File Manager sometimes fails an upload with a network error and the file must be uploaded again |
| Known limitations | Browsers can keep old JS / CSS (T-11), now reduced with `?v=2`; the form needs a mail program on the visitor's device and stores no messages; without JavaScript the site shows only English; with Russian or Kazakh chosen, a new page shows English for a split second before the translation loads (found in the user test, §7.4); one project on the Projects page |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | KAZ, RUS and ENG on all five pages, in a private window after the final upload; Kazakh letters display correctly (T-03, T-04) |
| Every navigation path | PASS | All four menu items on every page, the buttons on Home and the link back from 404 (T-01, T-15) |
| Every asset (images, fonts, styles) | PASS | Styles, SVG images and the favicon load; system fonts, no font files (after the final upload with `?v=2`) |
| Every form | PASS | Empty and invalid fields show errors in the current language; a valid form opens the e-mail program to orazbaycite@gmail.com (T-09, T-10, T-12, T-17) |
| Mobile layout | PASS | Safari on iPhone: no horizontal scroll, the menu is visible (T-05) |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L1 | The checker requires a free plan. I used Claude on a paid Pro plan for vibe-coding; I asked the teacher on 2026-12-07 and he allowed it, saying that the important part is to record the exact prompts (§2.5). §1 states the paid plan honestly |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

I started this project thinking AI would generate my portfolio site in one clean pass, so I was surprised when my first prompt almost caused a major problem. Because I asked for work experience and project details without giving real facts, the model was ready to invent my biography, which went straight against my own False claims risk in section 3.3. I had to step back, remove experience sections, add a strict facts-only block, and tell the model to leave placeholders instead of guessing. I also caught a wrong repository link and pointed it to `BIS_Online_Shop-main-2` before committing the first five-page build (`6425232`) with `lang/*.json`, `.htaccess`, and a `mailto:` form. Later, in commits `265fd2f` and `27a4fb6`, I replaced four placeholders with real information: my 2024–2028 study years, my role as a tester and my work on the "Support" section of the shop, and separate localized spellings of my name (`Қойбағар Оразбай`, `Койбагар Оразбай`, `Koibagar Orazbay`). I also chose a dropdown menu with `KAZ/RUS/ENG` instead of country flags because flags do not match languages in Kazakhstan, moved all three languages to must-have status, and created `orazbaycite@gmail.com` instead of using my personal email.

When I tested the site on InfinityFree, I checked Kazakh as a native speaker and read every Russian and English page myself. Out of 17 tests, 16 passed, and the single failure (`T-11`) taught me more than the passing checks. Even after I uploaded the updated files, the contact form kept opening `your-site-email@example.com`. At first I thought my code edit failed, so I did not expect the real cause to be browser caching of the old `form.js` file; when I tested again in a private window (`T-17`), it worked properly. I also ran an XSS check (`T-12`) by submitting `<img src=x onerror=alert(1)>` in the form, and the payload came through as plain text without running a script (`NFR-06`), alongside working HTTPS redirects and custom 404 handling.

Even though the live site works, several practical limitations remain. Returning visitors can still load stale cached JavaScript files like `form.js` (`T-11`) because I have not added version tags yet, which risks showing outdated form behavior. The `mailto:` contact form also depends on the visitor having a mail app configured and does not store messages anywhere. On top of that, translations rely on JavaScript and fall back to English HTML if scripts are off, while InfinityFree adds DNS delay on new subdomains and a bot-check screen that blocks automated tools like `curl` or grading checkers.

If I started over from the beginning, I would write my verified personal facts and privacy rules before writing any generation prompt, and I would plan cache versioning from day one. My next concrete improvement is adding `?v=2` query parameters to `form.js` and other static assets so browsers fetch fresh files right after deployment, followed by replacing `mailto:` with a real form backend and adding more project cards to the academic projects section.
