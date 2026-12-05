# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai desktop app, linked to my Mac) | Claude Opus 5.5 (`claude-opus-5-5`) | generated the code-based implementation from my Task 3 prompt; proposed the Google Sheets formulas; ran existing CLI checks and helped format my raw terminal outputs and Russian notes into report tables, which I reviewed and edited | `app/src/contract/*`, `app/src/App.tsx`, `lab-report.md`, `lowcode/formulas.md`, `evidence/*.txt` |
| Gemini (web chat) | Gemini (model not displayed) | not used to build the sheet; initially proposed an `unsupported` label for one claim in §9.3 without checking, which I then verified myself against the evidence before assigning the final label | none — I entered and tested everything in Google Sheets myself |
| Claude (same chat) | Claude Opus 5.5 (`claude-opus-5-5`) | generated the comparison response to the deck's Part 8 comparison prompt | none — chat output saved by me in `evidence/comparison_answer.txt` |
| Copilot SDK in VS Code | not displayed | helped verify file paths/formatting for the exported XLSX and `submission.yml`, and gave minor grammar/structure feedback on text I wrote for §§9.3–10 | `lowcode/Week12 Smart Campus.xlsx`, `AI_USAGE.md`, `submission.yml` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** yes
<!-- Name anything you accepted without reading. -->

**The contract and T1–T8's expected results were committed before either build:** yes

**No booking rule was changed to make one build pass:** yes

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes

**I tested only my own builds and my own account in §8:** yes

**I labelled every claim in §9.3 after checking it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
Gemini (model not displayed) initially suggested an `unsupported` label for one claim in §9.3 without checking it; I verified the claim against my evidence myself before setting the final label. Copilot SDK in VS Code (model not displayed) assisted with formatting checks on `submission.yml` and grammar review of my own §§9.3–10 text.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**Anything I accepted from the AI without fully understanding it:**
The Claude-proposed B9 `SWITCH` message formula worked in Google Sheets, though I did not initially verify whether its exported `.xlsx` version recalculates identically in desktop Excel without opening it in Google Sheets.

Signed: Koibagar Orazbay
Date: 2026-12-05