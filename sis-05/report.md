# SIS #05 — Report

**Name:** Koibagar Orazbay
**Group:** [CSCI-2208] Software Engineering – Fall 2026
**Date:** 2026-12-01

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
| 2 | After a change to only one of the two copies, the decision and its explanation can disagree | follows from row 1; no disagreeing input found in the inspected examples | assumption |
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
| Architecture | `## Architecture` (table of files and responsibilities, lines 14–29) |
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
edited, the page can show a decision and reasons that contradict each other. No disagreement was found in the inspected examples or the recorded finite comparison grid; this is not a proof for every possible input.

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
Two read-only reviews were run with Claude Opus 5.5 on 2026-12-01; both forbade any change. The second one, in English,
is the one below: the assistant read the code at commit `476377c` (before R1 and R4) only through `git show` and
`git ls-tree`, so nothing was checked out or written, and it ran no tests, installs or builds. `git status --short sis-05`
was the same before and after (only an earlier edit of `submission.yml`), HEAD `626ef47` unchanged. The first review, in
Russian, ran at HEAD `71a7bc5` with read-only `cat`/`grep`/`ls` and an empty `git status` before and after; the findings
table in §5.2 was built from it, and the second review lists the same items (its 1, 2, 3, 5, 10, 13, 15 = C1, C2, C3, M1,
D1, A1, A3). Both were given the whole `project/` folder and the baseline logs in `evidence/`. The second answer is also
saved as `evidence/review_2_english_answer.txt`.

What you sent, exactly:

```text
Review `sis-05/project` as it existed at commit `476377c`, before the R1 and R4 fixes; do not modify any files or change the working tree. Identify risks in correctness, maintainability, security, dependency, and agent operations. For each finding, provide the file and line numbers, the problem, possible consequences, and a verification method, separating observed facts from assumptions. Do not invent test results or command output; cite the source and version context of any evidence logs you use. Do not assign confirmed / plausible / unsupported labels, likelihood or impact scores, or rankings.
```

The answer, pasted unedited:

```text
READ-ONLY RISK REVIEW (2nd, English prompt) — sis-05/project at commit 476377c
Claude Opus 5.5, 2026-12-01

Method: I read the files at 476377c with `git show 476377c:<path>` and `git ls-tree`, so the
working tree was never checked out or written. No test, build, install or audit was run for
this review. `git status --short sis-05` before and after: the same single line
" M sis-05/submission.yml" (an edit of the checker.commit field made before this review, not by
it); HEAD 626ef47 before and after.
Version context: at 476377c, sis-05/project differs from the baseline b072291 only in AGENTS.md
(`git diff --stat b072291 476377c -- sis-05/project`: 1 file). All source, test and lockfile
lines below are therefore the baseline ones. Evidence logs cited: sis-05/evidence/baseline_*.txt,
produced on 2026-11-30 from b072291 code (Node 22.23.5, npm 10.9.9, vitest 2.1.9).
"Fact" = seen in the file or log. "Assumption" = my inference, not shown.

── CORRECTNESS ─────────────────────────────────────────────────────────────

1. Booking rules exist in two copies that can drift
   Where: src/booking.ts 17–61 (getUnavailabilityReasons → texts) and 79–107
          (availabilityReason → code); canBook 110–112 uses only the second;
          App.tsx 80–82 shows canBook's decision with getBookingReasons' texts.
   Fact: each rule (finite, 0–1440, start<end, start>now, ≤120, blocked, overlap) is written
          twice with different control flow.
   Assumption: no disagreement today; a later edit to one copy only would make the decision
          and the reasons contradict each other.
   Consequence: "Unavailable" with no or wrong reasons, or the reverse.
   Verify: a property test over a grid asserting canBook(x) === (getBookingReasons(x).length
          === 0); booking.test.ts calls getBookingReasons in only one test (139–148).

2. Explain is offered for a result that has no reason code
   Where: src/App.tsx 64–69 (any of start/end/current time not HH:MM → result without
          reasonCode), 305 (explain box for any result), 96–103 (reasonCode passed as
          undefined); src/explain.ts 108 (time-format check) and 114 (reason-code check).
   Fact (reading): if start or end is empty, explainAvailability fails first at line 108 and the
          page shows "Could not explain this request: Start and end must be times in HH:MM
          format."; if only the current-time field is empty, start/end pass line 108 and the
          page shows "… The reason code is not one of the six known codes." (line 114).
   Assumption: an emptied <input type="time"> yields ""; not reproduced in a browser.
   Consequence: a second, confusing error after the first one; the invalid-format path has
          no reason code although 'invalid_time' exists.
   Verify: npm run dev, clear Current time, Check, Explain; or unit-test the check logic once
          it is a pure function.

3. Input changes do not bump explainRequestId
   Where: src/App.tsx onChange handlers near 158–161, 184–187, 206–209, 222–225; guard at 106.
   Fact: they reset result and submitted but do not touch explainRequestId or explanation.
   Assumption: probably not visible — the box is gated on `submitted && result` (305) and the
          next Check increments the id (85) and clears the explanation (86).
   Verify: read 85–89 with 305, or a component test with a slow adapter.

4. Sorting the memoized bookings array during render
   Where: src/App.tsx 396–397 (`roomBookings.sort(...)`), roomBookings from useMemo 54–57.
   Fact: sort mutates in place. Assumption: the array is a filter() copy, so sampleBookings is
          unchanged; only the order seen later by the checker changes. Low impact.
   Verify: a test or `[...roomBookings].sort` review.

── MAINTAINABILITY ─────────────────────────────────────────────────────────

5. App.tsx mixes UI and logic and has no tests
   Where: src/App.tsx (425 lines): parsing and decision 59–89, stale guard 92–117, JSX 119–422.
   Fact: the tracked files at 476377c include only src/booking.test.ts and src/explain.test.ts;
          vite.config.ts has no `test` block; package.json has no DOM test library.
   Consequence: a regression in handleCheck / handleExplain / handleReset passes `npm test`.
   Verify: `git ls-tree -r --name-only 476377c sis-05/project/src`; break a handler, run tests.

6. Old test IDs collide with this SIS's risk IDs
   Where: src/booking.test.ts 126 ("R1 AC1 …") and 139 ("R2 AC1 …").
   Fact: new risk tests must start with the new risk IDs. Assumption: two meanings of "R1"
          confuse a reader. Verify: grep "test('R" src/.

7. Two separate time validators
   Where: src/lib/availability.ts 2–8 vs src/explain.ts 74.
   Assumption: they agree today for HH:MM; a change to one is not reflected in the other.

── SECURITY ────────────────────────────────────────────────────────────────

8. Dev server exposed through esbuild ≤0.24.2
   Where: package-lock.json (vite 5.4.8 → esbuild 0.21.5); evidence/baseline_npm_audit.txt
          (2026-11-30) lists GHSA-67mh-4wv8-2f99.
   Fact: reported by npm audit. Assumption: affects `npm run dev` on the developer machine only;
          evidence/baseline_npm_audit_--omit=dev.txt reports 0 for runtime packages.

9. No code-level injection surface found
   Fact: src/ has no dangerouslySetInnerHTML, innerHTML, eval or fetch (grep at baseline);
          React escapes text. Assumption: src/explain.ts 64–70 (SYSTEM_INSTRUCTION) and
          roomLabel would matter only if a real model adapter were added.

── DEPENDENCY ──────────────────────────────────────────────────────────────

10. Known advisories in dev dependencies
    Source: evidence/baseline_npm_audit.txt (2026-11-30, lockfile of b072291 = 476377c):
          24 vulnerabilities — 2 low, 7 moderate, 13 high, 2 critical; critical tinypool via
          vitest 2.1.9, its fix needs vitest 5 (breaking). evidence/baseline_npm_audit_--omit=dev.txt:
          0. Fact: runtime packages (react, react-dom, lucide-react) have no advisory in that log.
    Assumption: exposure is the developer/CI machine, not users; the count is not the risk.
          Advisory data changes over time, so a new run may differ.
    Verify: npm ls tinypool esbuild; npm audit --omit=dev; npm audit --audit-level=high.

11. A full fix is a breaking change
    Fact: the log recommends `npm audit fix --force` → vitest@5. Assumption: may break the
          vitest 2 config; must be reviewed under AGENTS.md.

12. Stale browser data
    Fact: evidence/baseline_npm_run_build.txt: "caniuse-lite is outdated". Low impact.

── AGENT OPERATIONS ────────────────────────────────────────────────────────

13. .bolt/prompt pulls against AGENTS.md
    Where: .bolt/prompt 1 ("…worthy for production"), 3 (packages allowed "unless absolutely
          necessary"); AGENTS.md 81 forbids unreviewed dependency changes.
    Assumption: Bolt loads .bolt/prompt automatically and may not read AGENTS.md.

14. The review gate is only text
    Fact: AGENTS.md 83 ("Do not merge, and do not commit to `main` … a human reviews"); there
          is no .github/ in the tree. Assumption: GitHub branch protection unknown.

15. README has no commands
    Fact: README.md is 3 lines (title, "Open in Bolt" link); setup is only in AGENTS.md.

Not checked: the app in a browser, GitHub settings, any fresh test or audit run.
```

The first (Russian) review, kept for the record. What I sent, exactly:

```text
Проведи ревью рисков проекта `sis-05/project`. Работай только в режиме чтения: ничего не изменяй и не исправляй.
Найди потенциальные проблемы по категориям correctness, maintainability, security, dependency и agent operations. Для каждой находки укажи файл и номера строк, объясни проблему, возможные последствия и способ проверки. Отделяй подтверждённые факты от предположений.
Не выдумывай результаты тестов и команд. Если используешь существующие результаты из `evidence/`, укажи источник. Не считай количество уязвимостей само по себе доказательством риска для runtime — учитывай, где используются зависимости.
Пока не присваивай находкам статусы confirmed / plausible / unsupported, оценки L×I и не выбирай топ-2: это я сделаю после проверки.
```

Its answer, pasted unedited:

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

Disclosure: the files and logs in the column "What I opened or ran" were opened and read by Codex, which helped me
propose the labels; I did not check each finding myself (see `AI_USAGE.md`).

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | C1: booking rules duplicated in two functions | maintainability | opened `src/booking.ts` 17–61 and 79–107 | confirmed | the pre-R1 rules are written twice; no disagreement was found in the inspected examples. Historical lines refer to commit 71a7bc5, not the refactored file |
| 2 | C2: Explain offered for a result without a reason code | correctness | read `src/App.tsx` 64–69, 96–103, 305 and `src/explain.ts` 108–116 | confirmed | the invalid-time branch builds a result with no `reasonCode` and Explain stays available. Correction to the review: with an empty time the validator first fails on the time format (line 108), so the user sees the format error, not the unknown-reason-code error |
| 3 | C3: input change does not invalidate an in-flight explanation | correctness | read `src/App.tsx` 85–89, 158–161, 305 | unsupported | as a visible defect: a change of input resets `result`, which hides the explanation box; the next Check increments the request id and clears the explanation |
| 4 | M1: no automated tests for the `App.tsx` handlers | maintainability | listed `src/`, read `vite.config.ts` and `package.json` | confirmed | at review commit 71a7bc5 the tests were `booking.test.ts` and `explain.test.ts`; the later `booking.rules.test.ts` also tests only booking logic. Nothing tests `handleCheck`, `handleExplain`, `handleReset` |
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
- Missing after that for Level 3: **3a** a CI workflow running `npm ci`, test, lint, typecheck, build on every push; **3b** readable error/log output (e.g. a logged fallback reason); **3c** secret scanning and `npm audit` in CI; Optional strengthening of **3d**: branch protection on `main` requiring an approving review. The assignment already accepts the documented AGENTS.md review gate for this row.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

I accepted the assistant's patch for one shared rule-evaluation function: `getBookingFindings()` in
`project/src/booking.ts` is now the only list of booking rules and returns `{code, message}` pairs in the old priority
order; `availabilityReason()` takes the code of the first finding (or `available`), `getBookingReasons()` takes the
messages, and `canBook()` is unchanged. The old `getUnavailabilityReasons()` and the second rule chain are removed.
Rejected: presenting the new failing test as a reproduction of a behaviour defect. No input where the old code gave a
wrong answer was found, so the test checks the new single interface and the consistency between decision and
explanation, not a bug. Strategy (§4) was also not used.

The test that fails before the fix (or why a test is not feasible):

What it is: `project/src/booking.rules.test.ts`, two tests named `R1 …`. They require that the reason code and the
reason texts come from the same findings: a past request in a blocked room must give exactly the `past_time` and
`room_blocked` findings, and on a grid of 2,304 inputs the first finding must equal `availabilityReason`, the messages
must equal `getBookingReasons`, and `canBook` must be true only with no findings. They fail before the fix because
`getBookingFindings` does not exist; that is a failure of the **new interface**, not a reproduction of wrong behaviour,
because the old two copies did not disagree on any input I found.

Separately, **behaviour preservation** was checked: a scratch test (not committed; its code and run are in
`evidence/R1_behaviour_preserved.txt`) compared the old `booking.ts` (476377c) with the new one on 16,800 inputs —
`availabilityReason`, `canBook` and `getBookingReasons` were identical for all of them. All 35 earlier tests also still
pass (§8.3).

Before the fix (`evidence/R1_test_before_fix.txt`), tail of the run:

```text
    "code": "room_blocked",
    "message": "This room is currently blocked and cannot be booked.",
  },
]

+ Received: 
undefined

 ❯ src/booking.rules.test.ts:17:32
     15| test('R1 a past request in a blocked room reports each reason with the…
     16|   const request = { start: 600, end: 660, now: 700, blocked: true, boo…
     17|   expect(getFindings(request)).toEqual([
       |                                ^
     18|     { code: 'past_time', message: 'Start time must be after the curren…
     19|     { code: 'room_blocked', message: 'This room is currently blocked a…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  src/booking.rules.test.ts > R1 the decision, its reason code and the reason texts come from the same findings
AssertionError: expected undefined to be defined
 ❯ src/booking.rules.test.ts:35:30
     33|             const request = { start, end, now, blocked, bookings };
     34|             const findings = getFindings(request);
     35|             expect(findings).toBeDefined();
       |                              ^
     36|             if (!findings) return;
     37|             expect(findings[0]?.code ?? 'available').toBe(booking.avai…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯

 Test Files  1 failed (1)
      Tests  2 failed (2)
   Start at  11:01:34
   Duration  126ms (transform 24ms, setup 0ms, collect 16ms, tests 3ms, environment 0ms, prepare 40ms)
```

After the fix (`evidence/R1_test_after_fix.txt`): `✓ src/booking.rules.test.ts (2 tests)`, `Tests  2 passed (2)`.

The diff (`git diff`):

```text
$ git diff b072291 dd876c8 -- sis-05/project/src/booking.ts
diff --git a/sis-05/project/src/booking.ts b/sis-05/project/src/booking.ts
index 9024c4b..126d741 100644
--- a/sis-05/project/src/booking.ts
+++ b/sis-05/project/src/booking.ts
@@ -14,103 +14,96 @@ export type BookingRequest = {
   bookings: BookingInterval[];
 };
 
-function getUnavailabilityReasons({
+/**
+ * The six deterministic reason codes (Week 11, README §3.1).
+ * The order of the codes is the order of the rules in getBookingFindings:
+ * AC1 (time) -> AC1 (past) -> AC2 (duration) -> AC3 (blocked) -> AC4 (overlap).
+ */
+export const REASON_CODES = [
+  'invalid_time',
+  'past_time',
+  'too_long',
+  'room_blocked',
+  'overlap',
+  'available',
+] as const;
+
+export type ReasonCode = (typeof REASON_CODES)[number];
+
+/** One broken rule: the reason code it maps to and the text shown to the user. */
+export type BookingFinding = {
+  code: Exclude<ReasonCode, 'available'>;
+  message: string;
+};
+
+/**
+ * R1 (SIS 05): the single list of booking rules.
+ * The order of the findings is the priority of the reason codes:
+ * invalid_time -> past_time -> too_long -> room_blocked -> overlap.
+ * An empty list means the request is available.
+ */
+export function getBookingFindings({
   start,
   end,
   now,
   blocked,
   bookings,
-}: BookingRequest): string[] {
-  const reasons: string[] = [];
+}: BookingRequest): BookingFinding[] {
+  const findings: BookingFinding[] = [];
 
   if (![start, end, now].every(Number.isFinite)) {
-    reasons.push('Time values must be finite.');
+    findings.push({ code: 'invalid_time', message: 'Time values must be finite.' });
   }
   if (start < 0 || end > 1440) {
-    reasons.push('Times must be within 00:00–24:00.');
+    findings.push({ code: 'invalid_time', message: 'Times must be within 00:00–24:00.' });
   }
   if (start >= end) {
-    reasons.push('Start time must be earlier than end time.');
+    findings.push({ code: 'invalid_time', message: 'Start time must be earlier than end time.' });
   }
   if (start <= now) {
-    reasons.push('Start time must be after the current time.');
+    findings.push({ code: 'past_time', message: 'Start time must be after the current time.' });
   }
 
   const validInterval =
     Number.isFinite(start) && Number.isFinite(end) && start >= 0 && end <= 1440 && start < end;
 
   if (validInterval && end - start > 120) {
-    reasons.push(`Booking duration is ${end - start} min — maximum allowed is 120 min.`);
+    findings.push({
+      code: 'too_long',
+      message: `Booking duration is ${end - start} min — maximum allowed is 120 min.`,
+    });
   }
 
   if (blocked) {
-    reasons.push('This room is currently blocked and cannot be booked.');
+    findings.push({
+      code: 'room_blocked',
+      message: 'This room is currently blocked and cannot be booked.',
+    });
   }
 
   if (validInterval && end - start <= 120) {
-    const overlaps = bookings.filter((booking) => booking.start < end && start < booking.end);
-    for (const booking of overlaps) {
+    for (const booking of bookings.filter((b) => b.start < end && start < b.end)) {
       const title = booking.title ? `"${booking.title}"` : 'an existing booking';
-      reasons.push(
-        `Overlaps with ${title} (${minutesToTime(booking.start)}–${minutesToTime(booking.end)}).`
-      );
+      findings.push({
+        code: 'overlap',
+        message: `Overlaps with ${title} (${minutesToTime(booking.start)}–${minutesToTime(booking.end)}).`,
+      });
     }
   }
 
-  return reasons;
+  return findings;
 }
 
-/**
- * The six deterministic reason codes (Week 11, README §3.1).
- * The order of the checks below is the order of the rules in getUnavailabilityReasons:
- * AC1 (time) -> AC1 (past) -> AC2 (duration) -> AC3 (blocked) -> AC4 (overlap).
- */
-export const REASON_CODES = [
-  'invalid_time',
-  'past_time',
-  'too_long',
-  'room_blocked',
-  'overlap',
-  'available',
-] as const;
-
-export type ReasonCode = (typeof REASON_CODES)[number];
-
-export function availabilityReason({
-  start,
-  end,
-  now,
-  blocked,
-  bookings,
-}: BookingRequest): ReasonCode {
-  if (
-    ![start, end, now].every(Number.isFinite) ||
-    start < 0 ||
-    end > 1440 ||
-    start >= end
-  ) {
-    return 'invalid_time';
-  }
-  if (start <= now) {
-    return 'past_time';
-  }
-  if (end - start > 120) {
-    return 'too_long';
-  }
-  if (blocked) {
-    return 'room_blocked';
-  }
-  if (bookings.some((booking) => booking.start < end && start < booking.end)) {
-    return 'overlap';
-  }
-  return 'available';
+/** The reason code of the first broken rule, or 'available'. */
+export function availabilityReason(request: BookingRequest): ReasonCode {
+  return getBookingFindings(request)[0]?.code ?? 'available';
 }
 
-/** The authoritative decision. The rules live in availabilityReason. */
+/** The authoritative decision. The rules live in getBookingFindings. */
 export function canBook(request: BookingRequest): boolean {
   return availabilityReason(request) === 'available';
 }
 
 export function getBookingReasons(request: BookingRequest): string[] {
-  return getUnavailabilityReasons(request);
+  return getBookingFindings(request).map((finding) => finding.message);
 }

$ (new file) sis-05/project/src/booking.rules.test.ts
import { expect, test } from 'vitest';
import * as booking from './booking';
import type { BookingRequest } from './booking';

// SIS 05, risk R1: the booking rules were written twice (texts and reason code).
// These tests require one rule list that yields both, so the two can no longer drift apart.

const getFindings = (request: BookingRequest) =>
  (booking as Record<string, unknown>).getBookingFindings
    ? (booking as unknown as {
        getBookingFindings: (r: BookingRequest) => { code: string; message: string }[];
      }).getBookingFindings(request)
    : undefined;

test('R1 a past request in a blocked room reports each reason with the code of its rule', () => {
  const request = { start: 600, end: 660, now: 700, blocked: true, bookings: [] };
  expect(getFindings(request)).toEqual([
    { code: 'past_time', message: 'Start time must be after the current time.' },
    { code: 'room_blocked', message: 'This room is currently blocked and cannot be booked.' },
  ]);
});

test('R1 the decision, its reason code and the reason texts come from the same findings', () => {
  const times = [-10, 0, 540, 600, 630, 660, 720, 800, 1380, 1440, 1441, Number.NaN];
  const nows = [0, 540, 660, Number.NaN];
  const bookingSets = [[], [{ start: 600, end: 660, title: 'Lecture' }]];
  let checked = 0;
  for (const start of times)
    for (const end of times)
      for (const now of nows)
        for (const blocked of [false, true])
          for (const bookings of bookingSets) {
            const request = { start, end, now, blocked, bookings };
            const findings = getFindings(request);
            expect(findings).toBeDefined();
            if (!findings) return;
            expect(findings[0]?.code ?? 'available').toBe(booking.availabilityReason(request));
            expect(findings.map((f) => f.message)).toEqual(booking.getBookingReasons(request));
            expect(booking.canBook(request)).toBe(findings.length === 0);
            checked += 1;
          }
  expect(checked).toBe(12 * 12 * 4 * 2 * 2);
});
```

### 8.2 The second mitigation

**Risk:** R4

**What I changed, and what I rejected from the assistant's proposal:**

Accepted option (a): `npm audit fix` **without** `--force`, which changes only `project/package-lock.json`;
`package.json` is unchanged (`git diff` on it is empty), so no dependency range was changed. Rejected: the full
vite/vitest upgrade (`npm audit fix --force` → vitest 5 and vite 8). It widens the change far beyond a minimal
mitigation, and a trial install of vitest 5 alone in a scratch copy failed with an npm ERESOLVE peer conflict. This is
therefore a **partial** removal of vulnerabilities: the audit still exits non-zero, 2 high and 2 critical remain
(tinypool ≤2.1.1 inside vitest 2.1.9). A lower count of vulnerabilities is not by itself evidence of lower risk.

The test that fails before the fix (or why a test is not feasible):

A unit test is not feasible for a dependency advisory; the check is `npm audit --audit-level=high`. Before: exit 1,
24 vulnerabilities (2 low, 7 moderate, 12 high, 3 critical). Note: the same lockfile gave 13 high / 2 critical on
2026-11-30 (`evidence/baseline_npm_audit.txt`) and 12 high / 3 critical on 2026-12-01, because the advisory database
changed (cross-spawn became critical). After: **still exit 1**, 19 vulnerabilities (2 low, 13 moderate, 2 high,
2 critical); `npm audit --omit=dev` stays at 0. So the check does not pass after the fix.

```text
$ npm audit --audit-level=high   (lockfile before R4)
@babel/core  <=7.29.0
@babel/helpers  <7.26.10
Severity: moderate
@eslint/plugin-kit  <=0.3.3
@humanfs/node  <0.16.8
Severity: moderate
@vitest/mocker  <=4.1.11
Severity: moderate
ajv  <6.14.0
Severity: moderate
brace-expansion  <=1.1.20 || 2.0.0 - 2.1.6
Severity: high
browserslist  <=4.28.6
Severity: high
cross-spawn  7.0.0 - 7.0.6
Severity: critical
esbuild  <=0.24.2
Severity: moderate
flatted  <=3.4.1
Severity: high
glob  9.0.0 - 13.0.6
Severity: high
js-yaml  4.0.0 - 4.3.1
Severity: high
minimatch  <=3.1.3 || 7.0.0 - 11.0.0
Severity: high
nanoid  <=3.3.17
Severity: high
picomatch  <=2.3.1
Severity: high
postcss  <=8.5.22
Severity: high
postcss-selector-parser  <=6.1.4
Severity: moderate
rollup  4.0.0 - 4.58.0
Severity: high
source-map-js  1.0.0 - 1.2.1
Severity: high
tinypool  <=2.1.1
Severity: critical
yaml  2.0.0 - 2.8.2
Severity: moderate
24 vulnerabilities (2 low, 7 moderate, 12 high, 3 critical)
exit=1

--- after (evidence/R4_audit_after.txt) ---
$ npm audit --audit-level=high
@eslint/plugin-kit  <0.3.4
@vitest/mocker  <=4.1.11
Severity: moderate
brace-expansion  <=1.1.20
Severity: high
esbuild  <=0.24.2
Severity: moderate
glob  9.0.0 - 13.0.7
Severity: moderate
minimatch  7.0.0 - 11.0.0
Severity: moderate
tinypool  <=2.1.1
Severity: critical
19 vulnerabilities (2 low, 13 moderate, 2 high, 2 critical)
exit=1
$ npm audit --omit=dev
found 0 vulnerabilities
exit=0
```

The diff (`git diff`):

```text
$ git diff dd876c8 d2372d0 -- sis-05/project/package-lock.json   (two hunks of 997 changed lines; full diff in git)
@@ -2030,8 +2185,9 @@
     },
     "node_modules/cross-spawn": {
-      "version": "7.0.3",
-      "resolved": "https://registry.npmjs.org/cross-spawn/-/cross-spawn-7.0.3.tgz",
-      "integrity": "sha512-iRDPJKUPVEND7dHPO8rkbOnPpyDygcDFtWjpeWNCgy8WP2rXcxXL8TskReQl6OrB2G7+UJrags1q15Fudc7G6w==",
+      "version": "7.1.2",
+      "resolved": "https://registry.npmjs.org/cross-spawn/-/cross-spawn-7.1.2.tgz",
+      "integrity": "sha512-8BPK2r+sKWC8sDinRwLwrFMq2lXTBBwzYYEB9LiCznfMurOi4FOvQflq3XOLGG+HPdMSVpe+k/s96+AtDEOgPg==",
       "dev": true,
+      "license": "MIT",
       "dependencies": {
         "path-key": "^3.1.0",
...
@@ -4124,8 +4271,9 @@
     },
     "node_modules/vite": {
-      "version": "5.4.8",
-      "resolved": "https://registry.npmjs.org/vite/-/vite-5.4.8.tgz",
-      "integrity": "sha512-FqrItQ4DT1NC4zCUqMB4c4AZORMKIa0m8/URVCZ77OZ/QSNeJ54bU1vrFADbDsuwfIPcgknRkmqakQcgnL4GiQ==",
+      "version": "5.4.21",
+      "resolved": "https://registry.npmjs.org/vite/-/vite-5.4.21.tgz",
+      "integrity": "sha512-o5a9xKjbtuhY6Bi5S3+HvbRERmouabWbyUcpXXUA1u+GNUKoROi9byOJ8M0nHbHYHkYICiMlqxkg1KkYmm25Sw==",
       "dev": true,
+      "license": "MIT",
       "dependencies": {
         "esbuild": "^0.21.3",

$ git diff dd876c8 d2372d0 --stat -- sis-05/project
 sis-05/project/package-lock.json | 997 +++++++++++++++++++++-----------------
$ git diff dd876c8 d2372d0 -- sis-05/project/package.json
(empty)
Resolved versions changed in package-lock.json (non-optional packages; "-" = removed/added):
@ampproject/remapping: 2.3.0 -> -
@babel/code-frame: 7.25.7 -> 7.29.7
@babel/compat-data: 7.25.7 -> 7.29.7
@babel/core: 7.25.7 -> 7.29.16
@babel/generator: 7.25.7 -> 7.29.16
@babel/helper-compilation-targets: 7.25.7 -> 7.29.13
@babel/helper-globals: - -> 7.29.7
@babel/helper-module-imports: 7.25.7 -> 7.29.7
@babel/helper-module-transforms: 7.25.7 -> 7.29.16
@babel/helper-simple-access: 7.25.7 -> -
@babel/helper-string-parser: 7.25.7 -> 7.29.15
@babel/helper-validator-identifier: 7.25.7 -> 7.29.7
@babel/helper-validator-option: 7.25.7 -> 7.29.7
@babel/helpers: 7.25.7 -> 7.29.16
@babel/highlight: 7.25.7 -> -
@babel/parser: 7.25.7 -> 7.29.15
@babel/template: 7.25.7 -> 7.29.7
@babel/traverse: 7.25.7 -> 7.29.16
@babel/traverse/globals: 11.12.0 -> -
@babel/types: 7.25.7 -> 7.29.15
@eslint/plugin-kit: 0.2.0 -> 0.2.8
@eslint/plugin-kit/@eslint/core: - -> 0.13.0
@humanfs/core: 0.19.0 -> 0.19.2
@humanfs/node: 0.16.5 -> 0.16.8
@humanfs/node/@humanwhocodes/retry: - -> 0.4.3
@humanfs/types: - -> 0.15.0
@jridgewell/gen-mapping: 0.3.5 -> 0.3.13
@jridgewell/remapping: - -> 2.3.5
@jridgewell/set-array: 1.2.1 -> -
@jridgewell/trace-mapping: 0.3.25 -> 0.3.31
@types/estree: 1.0.6 -> 1.0.11
@typescript-eslint/typescript-estree/brace-expansion: 2.0.1 -> 2.1.8
@typescript-eslint/typescript-estree/minimatch: 9.0.5 -> 9.0.9
ajv: 6.12.6 -> 6.15.0
ansi-styles: 3.2.1 -> -
baseline-browser-mapping: - -> 2.11.41
browserslist: 4.24.0 -> 4.29.6
caniuse-lite: 1.0.30001667 -> 1.0.30001829
chalk: 2.4.2 -> -
color-convert: 1.9.3 -> -
color-name: 1.1.3 -> -
cross-spawn: 7.0.3 -> 7.1.2
cssesc: 3.0.0 -> -
electron-to-chromium: 1.5.33 -> 1.5.496
escape-string-regexp: 1.0.5 -> -
flatted: 3.3.1 -> 3.5.0
glob: 10.4.5 -> 10.5.0
glob/brace-expansion: 2.0.1 -> 2.1.8
glob/minimatch: 9.0.5 -> 9.0.9
has-flag: 3.0.0 -> -
js-yaml: 4.1.0 -> 4.3.2
jsesc: 3.0.2 -> 3.1.0
minimatch: 3.1.2 -> 3.1.5
nanoid: 3.3.7 -> 3.3.20
node-releases: 2.0.18 -> 2.0.66
picomatch: 2.3.1 -> 2.3.2
postcss: 8.4.47 -> 8.5.34
postcss-selector-parser: 6.1.2 -> 6.1.6
rollup: 4.24.0 -> 4.69.2
semver: 6.3.1 -> 6.3.2
source-map-js: 1.2.1 -> 1.3.0
supports-color: 5.5.0 -> -
to-fast-properties: 2.0.0 -> -
update-browserslist-db: 1.1.1 -> 1.4.0
vite: 5.4.8 -> 5.4.21
yaml: 2.5.1 -> 2.9.1
```

The runtime packages in the bundle (react, react-dom, lucide-react) are not in this list.

### 8.3 The final checks

The real output of the final test run (and any other check you ran). The baseline run is in §2.3 (35 tests, 2 files);
this is the final run in a clean copy after `npm ci` with the new lockfile (`evidence/final_checks.txt`):

```text
$ npm test && npm run lint && npm run typecheck && npm run build

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v2.1.9 .../project

 ✓ src/booking.test.ts (21 tests) 3ms
 ✓ src/booking.rules.test.ts (2 tests) 48ms
 ✓ src/explain.test.ts (14 tests) 54ms

 Test Files  3 passed (3)
      Tests  37 passed (37)
   Start at  11:09:26
   Duration  213ms (transform 76ms, setup 0ms, collect 101ms, tests 105ms, environment 0ms, prepare 151ms)


> vite-react-typescript-starter@0.0.0 lint
> eslint .


> vite-react-typescript-starter@0.0.0 typecheck
> tsc --noEmit -p tsconfig.app.json


> vite-react-typescript-starter@0.0.0 build
> vite build

vite v5.4.21 building for production...
transforming...
✓ 1572 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.71 kB │ gzip:  0.38 kB
dist/assets/index-DYXuY2Fj.css   13.89 kB │ gzip:  3.40 kB
dist/assets/index-CuemfxQp.js   162.50 kB │ gzip: 51.70 kB
✓ built in 667ms
exit=0
```

Final `npm audit --audit-level=high`: exit 1, 19 vulnerabilities (2 high, 2 critical); `npm audit --omit=dev`: 0 (§8.2).

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->
- `npm run dev` and the page in a browser: not run (no browser in the shell used); so the UI, mobile layout and R2 (Explain on invalid input) were not checked by hand.
- Component tests for `App.tsx`: none exist (R3), so the handlers were not tested.
- The vite/vitest major upgrade (`npm audit fix --force`): not applied and not tested, rejected in §8.2.
- Exploitation of the remaining critical/high advisories: not tested.
- CI: none exists, so nothing ran on push; all checks were run by hand.

Additional Codex verification (2026-12-01; performed by the assistant, not the student):
`npm ci --ignore-scripts` in a separate copy, then `npm test` (37 passed), lint, typecheck and build all exited 0.
Full unedited command output: `evidence/codex_reverification.txt`. The recorded comparison script was also re-run
against commit `476377c`: all 16,800 grid inputs matched (`evidence/codex_behaviour_comparison.txt`).
This finite check does not prove equivalence for all possible inputs. Structural inspection of R4 found no changed
non-dev lockfile entries, no resolved URLs outside the npm registry, and no package.json change.
These checks supplement the earlier logs and do not establish independent student review.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 2 | 2 | 4 | 1 | 2 | 2 | One shared implementation lowers the chance of divergence (L 2→1); the consequence of a possible error is the same (I 2). `booking.rules.test.ts` passes, 16,800-input comparison identical (`evidence/R1_*`) |
| R4 | 2 | 3 | 6 | 2 | 3 | 6 | Critical advisories remain (tinypool via vitest 2.1.9) and no change of the exploitation conditions was shown, so there is no basis to lower L or I; audit still exits 1 (`evidence/R4_audit_after.txt`) |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->
R4 is only partly mitigated: 2 critical and 2 high dev-dependency advisories remain and `npm audit --audit-level=high`
still exits 1; removing them needs the vite/vitest major upgrade I rejected for now, so R4 keeps its score of 6 and GO
stays impossible. A CONDITIONAL release would need explicit limits, an owner and a plan for that upgrade. R1's new test
guards consistency but cannot prove the rules themselves are right; that still rests on the 35 earlier tests. R2, R3
and R5 were not mitigated.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Remove the remaining R4 advisories: upgrade vitest (2.1.9 → 5.x) and, if its peers require it, vite and @vitejs/plugin-react, then fix any test or config breakage, in `sis-05/project/` only |
| Isolation (branch or worktree) | A separate git worktree on a new branch `sis-05-r4-upgrade` created from `sis-05`; the agent never touches `sis-05` or `main` directly |
| Allowed files | `sis-05/project/package.json`, `sis-05/project/package-lock.json`, `sis-05/project/vite.config.ts`, and `sis-05/project/src/*.test.ts` only if an API change forces it; no other file, never `src/booking.ts`, `src/explain.ts` or `src/App.tsx` |
| Commands | `npm install -D vitest@<version>` (and the vite / plugin-react versions named in the approved plan), `npm ci`, `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm audit --audit-level=high`, `git diff`, `git status`, `git commit` on its own branch |
| Time limit | 30 minutes of wall time and at most 3 install attempts; on ERESOLVE or a failing check after the third attempt it stops and reports instead of forcing |
| Prohibited operations | `--force` / `--legacy-peer-deps`, `npm audit fix --force`, adding any package that is not vitest/vite/plugin-react, editing application code, `git push --force`, merging, deploying or publishing, creating `.env` files or any secret (the four forbidden actions of `AGENTS.md`) |
| Required artifacts | A change summary (old → new versions and why), the `git diff` of `package.json` and `vite.config.ts` plus `git diff --stat` of the lockfile, the full logs of `npm test`, `lint`, `typecheck`, `build`, the `npm audit` output before and after, and risk notes: what changed for R4 and any new risk |
| Human approval, failure and rollback | I review the diff and the logs and merge into `sis-05` only if all 37 tests and the other checks pass and the critical advisories are gone; any failing check, a peer conflict or a timeout means no merge — the worktree and branch are deleted and `sis-05` stays at `d2372d0` (the current lockfile) |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->
<!-- Disclosure: the release-decision draft was prepared by Codex in Russian and translated into English by Claude. It is AI-assisted, not independently written by the student. -->
I accept this version only for a local teaching demonstration with fictional data. According to the final-check logs,
37 tests, lint, typecheck and build passed. For R1, the single implementation of the rules lowered the likelihood that
the decision and its explanations diverge; its residual score is 2. However, R4 remains a confirmed risk with a score of
6: the lockfile update removed only part of the vulnerabilities, and the audit still exits with an error. The
repository's readiness is Level 1, so there are no grounds for GO. Conditions: no publishing and no production
deployment; the dev server is used only locally, without network exposure; a separate task to upgrade the tooling and
re-run the audit. I take responsibility for meeting these conditions. The full dependency upgrade requires a separate
diff review and a re-run of the checks.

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
<!-- Disclosure: this reflection was drafted with Codex, reviewed by me, and translated from Russian into English by Claude without changes in content. It is not an independent reflection written without AI. -->
For SIS 05 I used Claude and Codex. According to the conversation, the Claude model was named Opus 5.5; the exact Codex
model was not displayed in the interface. Claude received the Smart Campus project, the AGENTS.md instructions and the
check logs, and it ran commands on my computer. Codex read Claude's answer and some project files and helped propose the
labels of the findings, the risk scores and the release decision.

A useful finding was the duplication of the booking rules. The same checks existed in two functions, so later changes
could make the decision and the explanations diverge. A shared rule-evaluation function removed this duplication.

At the same time, the AI's answers needed checking. In finding C2, Claude predicted the wrong error message: the
time-format check runs before the reason-code check. Another weak piece of evidence was the R1 test: at first it failed
because the new function did not exist, not because a behaviour error was reproduced. A separate comparison on 16,800
inputs, according to Claude's report, confirmed that the behaviour was preserved.

I did not open every file myself, did not review all changes and did not run the commands. These checks were done
by the assistants; my work mostly consisted of discussing their proposals. So the results cannot be presented as a fully
independent check by me.

After the dependency update the audit still exited with an error. This was the reason to keep R4 at 6 and to choose
CONDITIONAL.

AGENTS.md helped to set limits on changing dependencies. The next improvements I see are a clear README, automatic CI
checks and tests for the App handlers. The main lesson for me: passing tests confirm specific properties, but they do not
replace checking the risks and the quality of the evidence.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

The exchanges below are with Claude. I also used Codex (model not displayed) to help draft my weaknesses, labels, scores and decisions before sending them to Claude; this is disclosed in `AI_USAGE.md`.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | 2026-11-30, Claude (claude.ai desktop app, linked to my Mac) |
| Exact model | Claude Opus 5.5 (`claude-opus-5-5`) |
| Prompt (summary) | Find the SIS 05 folder, choose a project, create the `sis-05` branch and the baseline commit, map the repository, run the existing checks, and write `project/AGENTS.md` |
| Output I used | The baseline copy of `week-11/app` (commit `b072291`), the repository map (§2.1), the real outputs of `npm ci`, test, lint, typecheck, build and audit (§2.2–2.3, `evidence/baseline_*`), the new `AGENTS.md` (§3) |
| Problems I found in it | To let git remove its own lock files, it first asked for delete permission on my whole Desktop folder, wider than the repository; I asked what it wanted to delete before allowing it. It also proposed `booking.py` first, which was too small for this task |
| Changes I made | Used Smart Campus instead of `booking.py`; allowed the permission only after the explanation |
| How I verified it | Verified by Claude, not by me personally: it re-read `AGENTS.md`: every command in its Safe commands table exists in `package.json`; `check_sis.py` P1–P6 PASS; the baseline commit contains only the unchanged project and the SIS template |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | 2026-12-01, Claude (claude.ai desktop app) |
| Exact model | Claude Opus 5.5 (`claude-opus-5-5`) |
| Prompt (summary) | My two read-only risk-review prompts (§5.1), first in Russian at `71a7bc5`, then in English on the code at `476377c`: five categories, file and lines, facts apart from assumptions, no invented test results, no labels or scores |
| Output I used | 15 candidate findings; Codex checked seven of them (§5.2) and drafted the register R1–R5 (§6) from those |
| Problems I found in it | C2 was inaccurate: with an empty time the explanation validator fails on the time format first (`explain.ts` 108), not on the unknown reason code. C3 is not a visible defect (unsupported). The audit count alone is not runtime risk; runtime has 0 |
| Changes I made | Used Codex-assisted corrections to C2, the unsupported label for C3, the plausible label for A1, and the proposed risk scores; these were not independent student checks |
| How I verified it | Verified by the assistants, not by me personally: Codex opened the cited files and lines; read the saved audit logs; `git status` before and after the review was empty, HEAD `71a7bc5` |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | 2026-12-01, Claude (claude.ai desktop app) |
| Exact model | Claude Opus 5.5 (`claude-opus-5-5`) |
| Prompt (summary) | Patches for R1 (one rule list) and R4 (dependency fix), each with a test or check that fails first |
| Output I used | R1: `getBookingFindings()` in `booking.ts` and `booking.rules.test.ts`; R4: lockfile-only `npm audit fix` (option a) |
| Problems I found in it | Its R1 test fails only because the new function did not exist, so it tests the new interface, not a reproduced defect. For R4 the full fix needs vitest 5 / vite 8 (ERESOLVE in a trial), and fewer vulnerabilities do not prove lower risk |
| Changes I made | Described the R1 test honestly and kept the 16,800-input behaviour comparison as a separate check; rejected the vite/vitest major upgrade and `--force`; kept R4 at 6 |
| How I verified it | According to Claude's runs (I did not run them myself): R1 test failed before and passed after (`evidence/R1_*`); all 37 tests, lint, typecheck and build pass in a clean `npm ci` copy (`evidence/final_checks.txt`); audit before/after in `evidence/R4_*` |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The earlier L7 FAIL (the first prompt was in Russian, which the checker cannot read) is resolved by the second, English review in §5.1. |
