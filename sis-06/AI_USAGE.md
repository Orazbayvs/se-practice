# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Copilot SDK in VS Code | not displayed | code-based implementation (Task 2) and post-review fixes (`1fa9f64`, `a3eaa79`) | `sis-06/code/validation.js`, `sis-06/code/logic.js`, `sis-06/code/app.js`, `sis-06/code/inventory.js`, `sis-06/code/tests/reorder.test.js`, `sis-06/code/README.md` |
| Copilot SDK in VS Code (read-only review) | not displayed | read-only code review (Task 5) | none — "do not modify files" |
| Google Sheets (`Sharing with Agent`) | not displayed | browser session on `StockCheck` sheet (did not auto-generate formulas) | none |

**The low-code platform's built-in AI:** not used
<!-- Say what it generated, and what you changed afterwards. -->
Built-in AI was not used; I configured the Google Sheets cells, formulas, and sample rows myself.

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** yes

**The eight test cases in report.md §5 were written before I built either version:** yes

**No simulated or mocked result is counted as PASS:** yes

**I tested only my own application, on my own machine or my own free account:** yes

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** yes

**Every output in report.md was pasted from a real run, unedited:** yes — §6.3 and §6.4 show excerpts of real runs, shortened with "..."

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
None — I inspected the files, ran the tests and grep checks myself, and reviewed the diffs (`1fa9f64` and `a3eaa79`) before accepting the fixes.

Signed: Orazbay Koibagar
Date: 2026-12-05