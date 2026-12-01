# SIS #05 — Report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus Room Availability: a one-page app that says whether a fictional campus room is free for a requested time, with reasons and an optional explanation |
| Language and stack | TypeScript 5, React 18, Vite 5, Tailwind CSS 3; tests with Vitest 2; ESLint 9 |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus: my own app from the course (generated in Bolt.new, then changed by me in Weeks 10–11), copied from `week-11/app` as it is now. Nothing from the Week 10/11 worksheets is reused in this report. |
| Baseline commit — the project brought in unchanged (§3 of the README) | `b072291` (`sis-05: baseline project, unchanged`) |
| Assistant (tool) | Claude (claude.ai, desktop app linked to my Mac) |
| Exact model (with its version, or `not displayed`) | Claude Opus 5.5 (`claude-opus-5-5`) |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | My computer (MacBook): a Linux shell opened by the Claude desktop app on my Mac, Node v22.23.5, npm 10.9.9 |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/index.html` loads `project/src/main.tsx`, which renders `App` from `project/src/App.tsx` |
| Modules | `src/App.tsx` (425 lines): the whole page — form state, the check handler, the explain handler, results and sidebar; `src/booking.ts`: the booking rule — `availabilityReason` (reason code), `canBook` (decision), `getBookingReasons` (texts, via a separate `getUnavailabilityReasons`); `src/explain.ts`: the explanation feature — input/output validation, mock and failing adapters, timeout and fallback; `src/lib/availability.ts`: `timeToMinutes`, `minutesToTime`, `formatDuration`; `src/lib/types.ts`: `Room`, `Booking`, `CheckResult`; `src/lib/sampleData.ts`: 5 fictional rooms, 5 fictional bookings |
| Dependencies (and where they are declared) | `project/package.json`: runtime `react`, `react-dom`, `lucide-react`; dev `vite`, `vitest`, `typescript`, `eslint` + plugins, `tailwindcss`, `postcss`, `autoprefixer` (caret ranges); exact versions locked in `project/package-lock.json` |
| Tests | `src/booking.test.ts` (21 tests, the booking rule), `src/explain.test.ts` (14 tests, the explanation feature); run by Vitest. No test for `App.tsx` or `src/lib/availability.ts` |
| Build / run scripts | `package.json` scripts: `dev` (vite), `build` (vite build), `lint` (eslint .), `test` (vitest run), `typecheck` (tsc --noEmit -p tsconfig.app.json), `preview`. No CI configuration (no `.github/`) |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `npm ci` | build | yes | pass | installs from the lockfile; prints "24 vulnerabilities" summary |
| `npm test` | test | yes | pass | 2 files, 35 tests passed (`evidence/baseline_npm_test.txt`) |
| `npm run lint` | lint | yes | pass | no output, exit 0 (`evidence/baseline_npm_run_lint.txt`) |
| `npm run typecheck` | type | yes | pass | no output, exit 0 (`evidence/baseline_npm_run_typecheck.txt`) |
| `npm run build` | build | yes | pass | 1572 modules, 162 kB JS; warning "caniuse-lite is outdated" (`evidence/baseline_npm_run_build.txt`) |
| `npm audit` | build | yes | fail | 24 vulnerabilities (2 low, 7 moderate, 13 high, 2 critical), exit 1; `npm audit --omit=dev`: 0 vulnerabilities (`evidence/baseline_npm_audit*.txt`) |
| `npm run dev` | run | yes | not run | interactive server, no browser in the shell I used; the build above shows the app compiles |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
$ npm test

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v2.1.9 .../project

 ✓ src/booking.test.ts (21 tests) 3ms
 ✓ src/explain.test.ts (14 tests) 57ms

 Test Files  2 passed (2)
      Tests  35 passed (35)
   Start at  12:31:13
   Duration  223ms (transform 54ms, setup 0ms, collect 71ms, tests 59ms, environment 0ms, prepare 108ms)

exit=0
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | The booking rules are implemented twice: texts in `getUnavailabilityReasons`, the code in `availabilityReason` | `project/src/booking.ts` 17–61 and 79–107; `App.tsx` 80–82 takes the decision from one and the reasons from the other | fact |
| 2 | After a change to only one of the two copies, the decision and its explanation can disagree | follows from row 1; no disagreeing input found today | assumption |
| 3 | The UI handlers in `App.tsx` (`handleCheck`, `handleExplain`, `handleReset`) have no automated tests | `ls project/src` shows only `booking.test.ts` and `explain.test.ts`; `vite.config.ts` has no `test` block; no DOM test library in `package.json` | fact |
| 4 | A regression in those handlers may go unnoticed by the existing test suite | follows from row 3; not demonstrated | assumption |
| 5 | The saved audit reports vulnerabilities in dev dependencies | `evidence/baseline_npm_audit.txt`: 24 (2 critical); `evidence/baseline_npm_audit_--omit=dev.txt`: 0 for runtime | fact |
| 6 | If their exploitation conditions are met, they could affect the developer machine or CI | follows from row 5; exploitation not tested | assumption |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | A request that is not a valid future interval is unavailable: start ≥ end, outside 00:00–24:00, non-finite, or starting at or before the current time | `npm test`: `booking.test.ts` T02–T05, X1 and the non-finite test |
| AC2 | The maximum length is 120 minutes: exactly 120 is available, 121 is not | `npm test`: `booking.test.ts` T06, T07 |
| AC3 | A blocked room and a real overlap make a request unavailable; intervals that only touch an existing booking stay available | `npm test`: `booking.test.ts` T01, T08–T14, BUG-A |
| AC4 | A check never changes the booking data, and the explanation never changes the decision (`isAvailable`, `reasonCode`) | `npm test`: the AC5 and BUG-B tests in `booking.test.ts`; `explain.test.ts` |
| AC5 | The project stays green: tests, lint, type check and production build all succeed | `npm test && npm run lint && npm run typecheck && npm run build`, every exit code 0 |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Improved: the baseline file had no architecture, setup, conventions, lint/typecheck commands, destructive-command or dependency rules, and it allowed "Edit any file" and "Add packages when a task needs them" (baseline `project/AGENTS.md` lines 30–33) |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it: Claude in the chat does not load project files by itself; it read `project/AGENTS.md` with `cat` in the shell at my request before the review and the mitigations |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` (lines 7–13) |
| Architecture | `## Architecture` (table of files and responsibilities, lines 15–31) |
| Setup | `## Setup` (Node version, `npm ci`, `npm run dev`) |
| Safe commands | `## Safe commands` (table: `npm ci`, `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run dev`, `npm audit`, read-only git) |
| Coding conventions | `## Coding conventions` |
| Test expectations | `## Test expectations` (test, lint, typecheck, build must pass; no invented results) |
| Forbidden actions | `## Forbidden actions` (secrets, production deploys, destructive commands, unreviewed dependency changes, plus no merge to `main`) |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->
Duplicated conditionals in `project/src/booking.ts`: the same booking rules (finite times, 00:00–24:00, start before end,
start after now, at most 120 minutes, blocked room, overlap) are written twice — once in `getUnavailabilityReasons`
(lines 17–61, the reason texts) and once in `availabilityReason` (lines 79–107, the reason code that `canBook` uses).
To change one rule, for example the 120-minute limit, a developer must edit both places in the same way; if only one is
edited, the page can show a decision and reasons that contradict each other. No disagreement exists today.

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->
Strategy: each booking rule (or the whole booking policy) as an interchangeable object behind one interface, with a
runner that applies them. This would remove the duplication, but the project has exactly one booking policy and nothing
chooses between policies at run time, so the interface, the rule objects and the runner would be extra structure
without a second implementation to justify them.

### 4.3 My decision, before and after

**Decision:** not warranted

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->
Strategy is not warranted: there is one booking policy, so interchangeable strategies would only add structure. The
problem is better solved by a small extraction of one shared rule-evaluation function that produces both the code of the
first reason and the full list of reason texts, keeping the current priorities. That extraction is not a pattern; I do it
as the mitigation of R1 (§8.1), not in this step, so this commit changes no code.

```text
Before (and at this decision):           After R1 (§8.1), for comparison:
booking.ts                               booking.ts
  getUnavailabilityReasons()  rules #1     getBookingFindings()  the only rule list -> [{code, message}]
  availabilityReason()        rules #2     availabilityReason()  = first finding's code, or 'available'
  canBook()      -> availabilityReason     canBook()             -> availabilityReason
  getBookingReasons() -> rules #1          getBookingReasons()   = findings' messages
```

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
$ npm test && npm run lint && npm run typecheck && npm run build

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v2.1.9 .../project

 ✓ src/booking.test.ts (21 tests) 2ms
 ✓ src/explain.test.ts (14 tests) 55ms

 Test Files  2 passed (2)
      Tests  35 passed (35)
   Start at  11:02:21
   Duration  199ms (transform 48ms, setup 0ms, collect 66ms, tests 58ms, environment 0ms, prepare 84ms)


> vite-react-typescript-starter@0.0.0 lint
> eslint .


> vite-react-typescript-starter@0.0.0 typecheck
> tsc --noEmit -p tsconfig.app.json


> vite-react-typescript-starter@0.0.0 build
> vite build

vite v5.4.8 building for production...
transforming...
Browserslist: caniuse-lite is outdated. Please run:
  npx update-browserslist-db@latest
  Why you should do it regularly: https://github.com/browserslist/update-db#readme
✓ 1572 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.71 kB │ gzip:  0.39 kB
dist/assets/index-M0WXTVkJ.css   14.21 kB │ gzip:  3.41 kB
dist/assets/index-cXFD_6On.js   162.45 kB │ gzip: 51.70 kB
✓ built in 693ms
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->
The prompt forbade any change, and the assistant was limited to read-only commands (`cat`, `grep`, `ls`) on
`sis-05/project/` and the logs in `sis-05/evidence/`; it ran no tests, installs or builds for the review. It
recorded `git status` before and after: both empty, HEAD `71a7bc5` unchanged. It was given the whole
`project/` folder (including the improved `AGENTS.md`) and the baseline logs. Claude Opus 5.5, 2026-12-01.

What you sent, exactly:

```text
Проведи ревью рисков проекта `sis-05/project`. Работай только в режиме чтения: ничего не изменяй и не исправляй.
Найди потенциальные проблемы по категориям correctness, maintainability, security, dependency и agent operations. Для каждой находки укажи файл и номера строк, объясни проблему, возможные последствия и способ проверки. Отделяй подтверждённые факты от предположений.
Не выдумывай результаты тестов и команд. Если используешь существующие результаты из `evidence/`, укажи источник. Не считай количество уязвимостей само по себе доказательством риска для runtime — учитывай, где используются зависимости.
Пока не присваивай находкам статусы confirmed / plausible / unsupported, оценки L×I и не выбирай топ-2: это я сделаю после проверки.
```

The answer, pasted unedited:

```text
READ-ONLY RISK REVIEW — sis-05/project (Claude Opus 5.5, 2026-12-01)

Scope and method: I only read files (cat, grep, ls) and existing logs in sis-05/evidence/.
I ran no tests, builds or installs for this review. git status before and after: clean,
HEAD 71a7bc5. "Fact" = I saw it in the file/log; "Assumption" = my inference, not yet shown.

── CORRECTNESS ─────────────────────────────────────────────────────────────

C1. Two independent copies of the booking rules can drift apart
  Where: src/booking.ts 17–61 (getUnavailabilityReasons, texts) and 79–107
         (availabilityReason, code); canBook 110–112 uses only the second.
  Fact: every rule (finite, 0–1440, start<end, start>now, ≤120, blocked, overlap) is
        written twice with different structure. App.tsx 80–82 shows the decision from
        canBook but the reasons from getBookingReasons.
  Assumption: I found no input today where they disagree, but a future edit to one copy
        (e.g. the 120-minute limit) would show "Unavailable" with an empty or wrong reason
        list, or the opposite.
  How to check: a test that, over a grid of start/end/now/blocked/bookings, asserts
        canBook(x) === (getBookingReasons(x).length === 0). Only 2 tests touch
        getBookingReasons today (booking.test.ts 139–148).

C2. "Explain availability" is offered for a result that has no reason code
  Where: src/App.tsx 64–69 (invalid HH:MM → result without reasonCode), 305 (explain box
         shown for any result), 96–103 (reasonCode: undefined passed on),
         src/explain.ts 114–116 (rejects an unknown code).
  Fact (from reading): if a time field is cleared, the page shows "Unavailable — Please
        enter valid times" and still offers Explain; clicking it can only produce
        "Could not explain this request: The reason code is not one of the six known codes."
  Assumption: not reproduced in a browser; an empty <input type="time"> gives "".
  Consequence: confusing UI message; the invalid-format path has no reason code at all,
        although REASON_CODES contains 'invalid_time'.
  How to check: open the app, clear Start time, Check, Explain. Or move the handleCheck
        logic into a pure function and unit-test it with start = "".

C3. Changing an input does not invalidate an in-flight explanation (possible stale state)
  Where: src/App.tsx 158–161, 184–187, 206–209, 222–225 (onChange: result=null but
         explainRequestId is not incremented, explanation not cleared).
  Assumption: likely NOT user-visible, because the explanation box is gated on
        `submitted && result` (305) and the next Check increments the id (85) and clears
        the explanation (86). Please verify before treating it as a risk.
  How to check: read 85–89 and 305 together, or a component test with a slow adapter.

C4. Render-time mutation of a memoized array
  Where: src/App.tsx 396–397 `roomBookings.sort(...)` inside JSX; roomBookings is a
         useMemo value (54–57).
  Fact: Array.prototype.sort mutates in place. Assumption: the array is a filter() copy,
        so sampleBookings is not changed and AC "no change to booking data" still holds;
        the effect is only that the order passed to the checker changes after render.
  How to check: test or read; low impact.

── MAINTAINABILITY ─────────────────────────────────────────────────────────

M1. App.tsx mixes UI and business logic and has no tests
  Where: src/App.tsx (425 lines): input parsing and decision assembly 59–89, stale-request
         guard 92–117, rendering 119–422.
  Fact: no App test file in src/; vite.config.ts has no `test` block; package.json has no
        DOM test library (no @testing-library, jsdom, happy-dom). The V1 stale-request guard
        (46–47, 106) is therefore untested.
  Consequence: regressions in handleCheck/handleExplain pass `npm test` unnoticed.

M2. Existing test names reuse the IDs this SIS will use for new risks
  Where: src/booking.test.ts 126 ("R1 AC1 …") and 139 ("R2 AC1 …") — from earlier weeks.
  Fact: new tests must start with the new risk IDs (README §11). Two different "R1"s in one
        file will confuse a reader or grader. How to check: grep "test('R" src/.

M3. Two different time-format validators
  Where: src/lib/availability.ts 2 and 7 (accepts 00:00–24:00 via its own logic) vs
         src/explain.ts 74 (TIME_PATTERN).
  Assumption: they agree today for HH:MM; a change in one is not reflected in the other.

── SECURITY ────────────────────────────────────────────────────────────────

S1. Development server exposed by a vulnerable esbuild (dev only)
  Where: package-lock.json (esbuild ≤0.24.2 via vite 5.4.x); evidence/baseline_npm_audit.txt
         lists GHSA-67mh-4wv8-2f99 "any website can send requests to the development server
         and read the response".
  Fact: listed by npm audit. Assumption: affects only `npm run dev` on the developer's
        machine, not the built site (evidence/baseline_npm_audit_--omit=dev.txt: 0 vulns).

S2. No obvious code-level injection surface today
  Fact: grep found no dangerouslySetInnerHTML, innerHTML, eval or fetch in src/; React
        escapes text; no secrets matched (grep for key/token/password, only AGENTS.md rules).
  Assumption: src/explain.ts 64–70 (SYSTEM_INSTRUCTION) and roomLabel would become a
        prompt-injection surface only if a real model adapter is added; roomLabel comes from
        sampleData.ts, not from the user, today.

── DEPENDENCY ──────────────────────────────────────────────────────────────

D1. Known vulnerabilities in dev dependencies, including test tooling
  Source: evidence/baseline_npm_audit.txt — 24 (2 low, 7 moderate, 13 high, 2 critical);
        critical: tinypool (via vitest 2.1.9), "fix" requires vitest@5 (breaking).
        evidence/baseline_npm_audit_--omit=dev.txt — 0 for runtime deps.
  Fact: the shipped bundle (react, react-dom, lucide-react) has no reported vulnerability.
  Assumption: real exposure is the developer/CI machine running tests and the dev server,
        not end users. The count alone is not the risk.
  How to check: npm ls tinypool esbuild; npm audit --omit=dev.

D2. Fixing D1 is itself risky
  Fact: audit suggests `npm audit fix --force` → vitest 5 (major). Assumption: may break
        the vitest 2 API or config. Any dependency change needs review (AGENTS.md).

D3. Outdated browser data
  Fact: evidence/baseline_npm_run_build.txt: "caniuse-lite is outdated". Low impact.

── AGENT OPERATIONS ────────────────────────────────────────────────────────

A1. A second instruction file that pulls the other way
  Where: .bolt/prompt 1 ("…fully featured and worthy for production"), 3 (packages may be
        installed "unless absolutely necessary").
  Fact: AGENTS.md forbids unreviewed dependency changes and production deploys.
  Assumption: Bolt reads .bolt/prompt automatically and may not read AGENTS.md, so an
        agent in Bolt could add packages or aim for deployment.

A2. The review gate exists only as text
  Fact: AGENTS.md "Forbidden actions" says do not merge / do not commit to main, but there
        is no CI (.github/ absent) and nothing in the repo enforces review.
  Assumption: branch protection on GitHub is unknown — check the repo settings.

A3. README gives an agent or a stranger nothing to run
  Fact: project/README.md is 3 lines (title and an "Open in Bolt" link); no install, run
        or test command. Setup lives only in AGENTS.md.

Not checked by me: the app in a browser, mobile layout, GitHub branch protection, any test
re-run (none was run for this review).
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | C1: booking rules duplicated in two functions | maintainability | opened `src/booking.ts` 17–61 and 79–107 | confirmed | the rules are written twice; I found no input where the results disagree today |
| 2 | C2: Explain offered for a result without a reason code | correctness | read `src/App.tsx` 64–69, 96–103, 305 and `src/explain.ts` 108–116 | confirmed | the invalid-time branch builds a result with no `reasonCode` and Explain stays available. Correction to the review: with an empty time the validator first fails on the time format (line 108), so the user sees the format error, not the unknown-reason-code error |
| 3 | C3: input change does not invalidate an in-flight explanation | correctness | read `src/App.tsx` 85–89, 158–161, 305 | unsupported | as a visible defect: a change of input resets `result`, which hides the explanation box; the next Check increments the request id and clears the explanation |
| 4 | M1: no automated tests for the `App.tsx` handlers | maintainability | listed `src/`, read `vite.config.ts` and `package.json` | confirmed | the only tests are `booking.test.ts` and `explain.test.ts`; nothing tests `handleCheck`, `handleExplain`, `handleReset` |
| 5 | D1: vulnerabilities in dev dependencies | dependency | read `evidence/baseline_npm_audit.txt` and `evidence/baseline_npm_audit_--omit=dev.txt` | confirmed | the saved baseline audit reports 24 vulnerabilities, the `--omit=dev` audit 0; exploitation was not tested |
| 6 | A1: `.bolt/prompt` pulls against `AGENTS.md` | agent operations | read `.bolt/prompt` lines 1 and 3 | plausible | its instructions differ from the limits in `AGENTS.md`, but that Bolt reads it automatically and that an agent would break the limits is not shown |
| 7 | A3: README gives no commands | agent operations | read `project/README.md` | confirmed | it has a title and an "Open in Bolt" link, no install, run or check commands |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | maintainability | Rules duplicated in two functions → only one copy is changed → the decision and its explanation contradict each other | `project/src/booking.ts` 17–61, 79–107 | finding 1 (§5.2): the duplication, opened in the file | confirmed | 2 | 2 | 4 | Extract one rule-evaluation function that gives both the code and the texts | me | A test that requires code and texts from one source fails first, then passes; all old tests still pass |
| R2 | correctness | Explain is offered for invalid input → the request is rejected by the input validator → an extra, confusing error | `project/src/App.tsx` 64–69, 305; `project/src/explain.ts` 108–116 | finding 2 (§5.2), confirmed by reading the code | confirmed | 3 | 1 | 3 | Give the invalid-format result the `invalid_time` code, or hide Explain for it | me | Unit test on the check logic with an empty time; manual check in `npm run dev` |
| R3 | correctness | No tests for the App handlers → a state-handling bug passes the checks → the page behaves wrongly | `missing: component tests for project/src/App.tsx handlers` | finding 4 (§5.2): coverage gap | confirmed | 2 | 2 | 4 | Add a DOM test setup (reviewed dependency) or move handler logic into tested pure functions | me | New tests fail when a handler is broken on purpose |
| R4 | dependency | Vulnerable dev dependencies → exploitation under suitable conditions → damage to the developer or CI environment | `project/package-lock.json` (vitest 2.1.9 → tinypool 1.1.1; vite 5.4.8 → esbuild 0.21.5) | finding 5 (§5.2): `evidence/baseline_npm_audit.txt` 24 vulnerabilities, 2 critical; runtime 0 | confirmed | 2 | 3 | 6 | Propose a dependency update as a separate diff for review first | me | `npm audit` before/after; all checks still pass |
| R5 | agent operations | README without commands → a developer or agent guesses the order of steps → install and check errors | `project/README.md` | finding 7 (§5.2) | confirmed | 2 | 1 | 2 | Add setup and check commands to the README | me | Follow the README alone in a clean copy |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

Scores are for the version before the fixes.

1. **R4** — score 6, the highest in the register: the saved baseline audit (`evidence/baseline_npm_audit.txt`) reports 24 dev-dependency vulnerabilities, 2 of them critical, while runtime has 0, so the impact is on the developer/CI environment (I = 3) and exploitation needs suitable conditions (L = 2). A dependency update must first be proposed as a separate diff for review.
2. **R1** — score 4. R1 and R3 have the same score; I choose R1 because the duplication is local (one file) and directly affects the consistency between the decision and its explanations.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `npm test` (Vitest) runs 35 tests in 2 files with one command: `evidence/baseline_npm_test.txt` |
| 1b | Lint or type check | yes | `npm run lint` (ESLint 9, `eslint.config.js`) and `npm run typecheck` (`tsc --noEmit`), both exit 0: `evidence/baseline_npm_run_lint.txt`, `evidence/baseline_npm_run_typecheck.txt` |
| 1c | Build or run from a clean copy | yes | `npm ci` then `npm run build` in a fresh copy of `project/` with no `node_modules`: built 1572 modules, exit 0: `evidence/baseline_npm_run_build.txt` |
| 1d | Pinned dependencies | yes | `project/package-lock.json` (lockfileVersion 3) pins every version; `npm ci` installs exactly those |
| 2a | README accurate | no | `project/README.md` is 3 lines: a title and an "Open in Bolt" link; it has no command to check |
| 2b | Reproducible setup | no | the README alone gives no install, run or test step; setup is only in `AGENTS.md` |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md`: `## Safe commands` (8 commands, all in `package.json`) and `## Forbidden actions` (the four actions) |
| 3a | CI | no | no `.github/workflows/` or any other CI configuration in the repository |
| 3b | Logging an agent can read | no | no logging in `src/`; failures only appear as UI text (`App.tsx` 64–69, 342–344) and the fallback reason in `explain.ts` 247–254; nothing an agent can read from a run except test output |
| 3c | Security safeguards | no | input validation exists (`explain.ts` 89–131, `lib/availability.ts` 1–9), but no secret scanning and no dependency audit in any workflow; `npm audit` reports 24 dev vulnerabilities: `evidence/baseline_npm_audit.txt` |
| 3d | Review gate before merge | yes | `project/AGENTS.md` `## Forbidden actions`: "Do not merge, and do not commit to `main` … a human reviews and approves every merge" (text only; no branch protection verified) |

### 7.2 The level and the missing evidence

**Level:** 1

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
- Level 1 Baseline: 4 of 4 rows `yes` (100% ≥ 80%) → reached.
- Level 2 Documented: 1 of 3 `yes` (33% < 80%) → not reached, so Level 3 (1 of 4 `yes`) cannot count either.
- Missing for Level 2: **2a** — `project/README.md` needs install, run, test, lint and build commands that work as written; **2b** — a stranger must be able to set up from the README alone (Node version, `npm ci`, `npm run dev`).
- Missing after that for Level 3: **3a** a CI workflow running `npm ci`, test, lint, typecheck, build on every push; **3b** readable error/log output (e.g. a logged fallback reason); **3c** secret scanning and `npm audit` in CI; **3d** branch protection on `main` requiring an approving review, not only a sentence in `AGENTS.md`.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
