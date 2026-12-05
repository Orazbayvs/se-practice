# SIS #06 — Report

**Name:** Orazbay Koibagar
**Group:** [CSCI-2208] Software Engineering - Fall 2026
**Date:** 5.12.26

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | StockCheck — looks up fictional store inventory and recommends replenishment. |
| The feature (one line) | Look up one SKU and return its stock status, reason code, and recommended order quantity. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript ES modules, HTML and CSS; no framework. |
| Low-code platform and plan | Google Sheets (free Google account). |
| Assistant (tool) | Copilot SDK in VS Code. |
| Exact model (with its version, or `not displayed`) | not displayed |
| Environment (OS, browser, editor, runtime versions) | macOS; Safari; VS Code; Node.js v22.23.4; Python 3.14.6. |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

This check is built for a warehouse clerk in a fictional store who needs to check whether a single item is ready to use or needs a reorder. Without it, the clerk has to look through the inventory table manually and compare each item's stock against its reorder point, which makes mistakes easy when stock gets low. In this check, the user enters a single SKU string and receives a clear availability status, one of the contract result codes (`in_stock`, `reorder`, `invalid_input`, `not_found`, or `data_error`), stock or order-quantity details, and a short message. The scope covers one fictional catalog table and lookup by SKU, while authentication, payments, live external warehouse sync, and real customer or commercial data are out of scope. Keeping the input to one SKU and the rules deterministic makes this check practical for comparing a code build and a low-code build on the exact same test cases.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | When I enter `SKU-100` (stock above the reorder point), I see the `in_stock` code, order quantity `0`, and a message that the item is in stock, and the catalog remains unchanged. | normal | Enter `SKU-100` in both builds. |
| AC2 | When I enter `SKU-300` (stock `4` with reorder point `5` and target `15`), I see the `reorder` code and the calculated order quantity (`11`), and the catalog remains unchanged. | normal | Enter `SKU-300` in both builds. |
| AC3 | When I enter `SKU-200` (stock `5` right on the reorder point `5` with target `15`), I see the `reorder` code and the calculated order quantity (`10`), and the catalog remains unchanged. | normal | Enter `SKU-200` in both builds. |
| AC4 | When I enter an empty string or malformed `SKU` (such as whitespace or invalid characters), I see the `invalid_input` code and a clear input error message, and the catalog remains unchanged. | invalid input | Submit a blank value and a malformed string in both builds. |
| AC5 | When I enter `SKU-900` (a catalog row where the reorder point is `0`, but values are corrupted: negative stock `-1` and target `10,001` above the allowed maximum of `10,000`), I see the `data_error` code and a data error message rather than a blank screen or false success. | failure | Enter `SKU-900` in both builds. |
| AC6 | When I enter `SKU-404` (a SKU missing from the catalog), I see the `not_found` code and a message that the item was not found, and catalog data stays unchanged after this and any other check. | normal | Enter `SKU-404`, then check that the catalog rows are unchanged. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | One SKU string. Trim spaces and compare case-insensitively; accepted format is `SKU-` followed by exactly three digits. Each inventory quantity must be an integer from 0 through 10,000; `targetStock` must be greater than `reorderPoint`. |
| Outputs | `reasonCode` (`invalid_input`, `not_found`, `data_error`, `reorder` or `in_stock`), a user-facing message, and, for a valid record, its `onHand` stock and `orderQuantity` (a non-negative integer; 0 for `in_stock`). Errors have no stock or order-quantity details. |
| Rules | Reject blank or malformed SKU input; return `not_found` if no SKU matches. Validate the matching row before calculating. If `onHand <= reorderPoint`, return `reorder` with `targetStock - onHand`; otherwise return `in_stock` with 0. A lookup never changes inventory, so repeating it gives the same result. |
| Error feedback | `invalid_input`: “Enter a SKU in the format SKU-###.” `not_found`: “No inventory record was found for [SKU].” `data_error`: “Inventory data for [SKU] is invalid.” |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | `SKU-100` | `in_stock`; `onHand=12`; `orderQuantity=0`; “SKU-100: USB-C Cable is in stock; no reorder is needed.” |
| 2 | `SKU-200` | `reorder`; `onHand=5`; `orderQuantity=10`; “SKU-200: Reorder 10 units of Wireless Mouse.” |
| 3 | `SKU-300` | `reorder`; `onHand=4`; `orderQuantity=11`; “SKU-300: Reorder 11 units of HDMI Adapter.” |

Fictional inventory rows used by both implementations:

| SKU | Item | onHand | reorderPoint | targetStock |
| --- | --- | ---: | ---: | ---: |
| `SKU-100` | USB-C Cable | 12 | 5 | 20 |
| `SKU-200` | Wireless Mouse | 5 | 5 | 15 |
| `SKU-300` | HDMI Adapter | 4 | 5 | 15 |
| `SKU-999` | USB Hub | 10,000 | 9,999 | 10,000 |
| `SKU-900` | Damaged sample row | -1 | 0 | 10,001 |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validation.js` | Validates SKU format and catalog quantity ranges. |
| Core logic | `code/logic.js` | `checkInventory` maps validated input and catalog data to the contract result. |
| User-facing output | `code/app.js`, `code/index.html`, `code/styles.css` | Accepts a SKU, displays the result and read-only catalog, and styles the responsive page. |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
node --test tests/reorder.test.js

cd sis-06/code
python3 -m http.server 8000
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

`evidence/code-stockcheck-390.png` shows the code-based application in a 390 px-wide mobile viewport.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Asked the assistant to generate the code-based inventory check implementation with separate input validation, core logic, and user-facing output | Needed a clean modular structure matching the contract before writing and running tests |
| 2 | prompt | Ran a read-only agentic review prompt covering correctness, security, maintainability, testing, and failure handling without allowing automatic file edits | Wanted independent inspection of potential flaws while keeping full control over edits and git status |
| 3 | decision | Decided to fix findings #2 and #1 and accepted the fail-safe rule where any malformed catalog entry returns `data_error` | Preventing an unhandled TypeError on null records and rejecting empty item/sku fields avoids crashes and hides corrupted catalog state behind a safe error code |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets |
| Plan (`free` and its name) | Free Google account |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `StockCheck Inventory.xlsx` |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | `Check!B2` accepts one SKU string. The helper formula trims whitespace and converts it to uppercase in `Check!E2`. |
| Rules | `Check!B3` checks for blank/malformed input, looks up the normalized SKU, validates the matching inventory row, then returns `not_found`, `data_error`, `reorder` or `in_stock`. Reorder is triggered when on-hand stock is less than or equal to the reorder point. |
| Outputs | `Check!B3:B6` show reason code, message, on-hand quantity and order quantity. Error cases leave the quantity outputs blank. `evidence/lowcode-form.png` shows T8; `evidence/lowcode-reorder-boundary.png` shows T2. |
| Sample data | `Inventory!A2:E6` contains the five fictional catalog rows from §2.3, including the deliberately invalid `SKU-900` row; `evidence/lowcode-inventory.png` shows these rows after testing. |
| Expressions | `Check!E2:E7` normalize and validate the lookup data; formulas in `Check!B3:B6` produce the contract result. The inventory sheet is read by formulas and was not changed by lookups. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Long output messages are clipped visually by the default width of column B. | The full result was checked from the cell's accessible value; `lowcode-reorder-boundary.png` shows the T2 result, though the visible message is clipped. |
| Logic is expressed in editable spreadsheet formulas rather than a separate application layer. | Kept lookup helpers in `Check!E2:E7` and source records in the separate `Inventory` sheet. |
| The XLSX export represents Google Sheets `TO_TEXT` and `REGEXMATCH` formulas using `__xludf.DUMMYFUNCTION`; recalculation in Excel/Numbers was not tested. | Use the live Google Sheet for the tested behavior; retain the XLSX as the requested export, not as verified cross-application behavior. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

None. T1–T8 were entered and observed in the live Google Sheet; no results were simulated.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | `SKU-100` | `in_stock`; `onHand=12`; order quantity 0; USB-C Cable in-stock message. | `IN_STOCK`; “SKU-100: USB-C Cable is in stock; no reorder is needed.”; on hand 12; order quantity 0. | PASS | `in_stock`; “SKU-100: USB-C Cable is in stock; no reorder is needed.”; on hand 12; order quantity 0. | PASS |
| T2 | boundary | `SKU-200` (on hand equals reorder point) | `reorder`; `onHand=5`; quantity 10; Wireless Mouse reorder message. | `REORDER`; “SKU-200: Reorder 10 units of Wireless Mouse.”; on hand 5; order quantity 10. | PASS | `reorder`; “SKU-200: Reorder 10 units of Wireless Mouse.”; on hand 5; order quantity 10. | PASS |
| T3 | boundary | `SKU-300` (one below reorder point) | `reorder`; `onHand=4`; quantity 11; HDMI Adapter reorder message. | `REORDER`; “SKU-300: Reorder 11 units of HDMI Adapter.”; on hand 4; order quantity 11. | PASS | `reorder`; “SKU-300: Reorder 11 units of HDMI Adapter.”; on hand 4; order quantity 11. | PASS |
| T4 | invalid | Blank or whitespace-only SKU | `invalid_input`; “Enter a SKU in the format SKU-###.”; no stock or order details. | `INVALID_INPUT`; “Enter a SKU in the format SKU-###.” | PASS | Blank input returned `invalid_input`; “Enter a SKU in the format SKU-###.”; no stock or order details. | PASS |
| T5 | invalid | `<img src=x onerror=alert(1)>` as the SKU | `invalid_input`; generic format message; no alert or HTML execution. | `INVALID_INPUT`; generic format message; no alert appeared. | PASS | `invalid_input`; “Enter a SKU in the format SKU-###.”; no alert appeared. | PASS |
| T6 | repeated | Submit `SKU-200` twice without editing inventory | Both results are identical (`reorder`, `onHand=5`, quantity 10); catalog row is unchanged. | Both submissions returned the same REORDER result, on hand 5 and quantity 10; catalog text before/after was identical. | PASS | Both submissions returned `reorder`; “SKU-200: Reorder 10 units of Wireless Mouse.”; on hand 5 and quantity 10. The Inventory rows remained unchanged when checked after the cases. | PASS |
| T7 | error | `SKU-404` (valid format, no matching row) | `not_found`; “No inventory record was found for SKU-404.” | `NOT_FOUND`; “No inventory record was found for SKU-404.” | PASS | `not_found`; “No inventory record was found for SKU-404.” | PASS |
| T8 | error | `SKU-900` (`onHand=-1`; `targetStock=10,001`) | `data_error`; “Inventory data for SKU-900 is invalid.”; no stock or order details and no crash. | `DATA_ERROR`; “Inventory data for SKU-900 is invalid.”; no stock/order details; page remained responsive. | PASS | `data_error`; “Inventory data for SKU-900 is invalid.”; no stock or order details. | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

The `security-review` agent was run in read-only mode and was explicitly told not to edit or generate modifications. It was limited to `sis-06/code/`; it was not given `report.md`, `lowcode/` or `evidence/`. The code worktree had no changes before the regression tests and fixes were started.

What you sent, exactly:

````text
Perform the SIS #06 Task 5 review of only the code-based application under sis-06/code/. Read files and tests only; do not edit or generate modifications. Review five areas: correctness, security, maintainability, testing, and failure handling. Return at least five distinct findings with area, severity, exact file/line or test evidence, whether confirmed by inspection versus requiring user verification, and practical fix suggestions. Also identify two concrete, low-risk confirmed findings that the student could fix and retest. Do not review or modify report.md, lowcode/, or evidence/. Stop after the findings and fix suggestions.
````

The answer, pasted unedited:

````text
## Findings

1. **Area:** Correctness  
   **Severity:** Medium  
   **Location:** `/Users/orazbajkojbagar/Desktop/5 semester/Software/2 assignment/sis-06/code/validation.js:13-24`  
   **Evidence:** `validateInventoryRecord()` checks quantities only. It does not verify that `record.sku` or `record.item` is a non-empty string. A record with a missing or object-valued `item` can pass validation, causing a malformed message or `"undefined"` text.  
   **Status:** Confirmed by inspection; exploitability is limited because the catalog is currently a fixed module.  
   **Fix:** Require a matching string SKU and a non-empty string item in `validateInventoryRecord()`. Add tests for missing/invalid SKU and item fields.

2. **Area:** Failure handling  
   **Severity:** Medium  
   **Location:** `/Users/orazbajkojbagar/Desktop/5 semester/Software/2 assignment/sis-06/code/logic.js:14`  
   **Evidence:** `catalog.filter((record) => record.sku === sku)` dereferences `record.sku` before corruption is passed to `validateInventoryRecord()`. A `null`, `undefined`, or primitive catalog entry throws a `TypeError` instead of returning `data_error`.  
   **Status:** Confirmed by inspection; requires verification that the catalog may be supplied or replaced externally.  
   **Fix:** Safely handle entries, for example `catalog.filter((record) => record?.sku === sku)`, and cover malformed catalog entries with tests.

3. **Area:** Failure handling / Correctness  
   **Severity:** Low  
   **Location:** `/Users/orazbajkojbagar/Desktop/5 semester/Software/2 assignment/sis-06/code/app.js:4-7,63-68`  
   **Evidence:** The UI stores DOM queries directly and immediately registers handlers/rendering. If any required element is absent or renamed, the submit handler or catalog renderer throws instead of producing a recoverable UI error.  
   **Status:** Confirmed in code; browser failure requires user verification by changing or omitting the corresponding HTML.  
   **Fix:** Check required elements for `null` and return with one clear initialization warning, or centralize DOM initialization and fail visibly.

4. **Area:** Testing  
   **Severity:** Medium  
   **Location:** `/Users/orazbajkojbagar/Desktop/5 semester/Software/2 assignment/sis-06/code/tests/reorder.test.js:30-68`  
   **Evidence:** The suite passes 9/9 tests, but it does not test normalized lookup with surrounding whitespace/lowercase, duplicate SKUs through the custom `catalog` argument, malformed catalog entries, wrong item types, or quantity relationships beyond the damaged sample.  
   **Status:** Confirmed by inspection and test execution.  
   **Fix:** Add table-driven tests for each malformed record shape and boundary case, including duplicate SKU and lowercase/trimmed input.

5. **Area:** Testing / Maintainability  
   **Severity:** Low  
   **Location:** `/Users/orazbajkojbagar/Desktop/5 semester/Software/2 assignment/sis-06/code/tests/reorder.test.js:64-68`  
   **Evidence:** The upper-bound test asserts acceptance of `SKU-999` but only because `onHand=10,000` and `reorderPoint=9,999`; it does not verify the other upper-limit combinations or that values above 10,000 are rejected.  
   **Status:** Confirmed by inspection.  
   **Fix:** Replace the single upper-bound test with an explicit boundary table: 0, 10,000 accepted; −1 and 10,001 rejected.

6. **Area:** Security  
   **Severity:** Low  
   **Location:** `/Users/orazbajkojbagar/Desktop/5 semester/Software/2 assignment/sis-06/code/app.js:24-30,55-57` and `/Users/orazbajkojbagar/Desktop/5 semester/Software/2 assignment/sis-06/code/tests/reorder.test.js:35-38`  
   **Evidence:** Browser output uses `textContent` rather than HTML parsing, and the hostile markup test returns `invalid_input`. No confirmed DOM-XSS sink is present.  
   **Status:** Confirmed.  
   **Fix:** Preserve `textContent`; do not replace it with `innerHTML` if the UI is later refactored.

7. **Area:** Maintainability  
   **Severity:** Low  
   **Location:** `/Users/orazbajkojbagar/Desktop/5 semester/Software/2 assignment/sis-06/code/inventory.js:1-37`  
   **Evidence:** The production-style catalog contains an intentionally damaged row and fixed sample boundary rows. This makes it unclear whether a deployed catalog should contain test fixtures, and it tightly mixes data and validation fixtures.  
   **Status:** Confirmed by inspection; deployment use requires user verification.  
   **Fix:** Keep the catalog clean and move damaged/boundary data into dedicated test fixtures.

## Two low-risk confirmed fixes

1. **Catalog-record validation:** Add SKU/item type checks in `/Users/orazbajkojbagar/Desktop/5 semester/Software/2 assignment/sis-06/code/validation.js:13-24`, then add matching tests to `/Users/orazbajkojbagar/Desktop/5 semester/Software/2 assignment/sis-06/code/tests/reorder.test.js`.  
   **Retest:** `node --test tests/reorder.test.js`

2. **Boundary test coverage:** Add explicit 0, 10,000, −1, and 10,001 quantity cases plus normalized/lowercase lookup cases in `/Users/orazbajkojbagar/Desktop/5 semester/Software/2 assignment/sis-06/code/tests/reorder.test.js`.  
   **Retest:** `node --test tests/reorder.test.js`
````

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Empty `item` or `sku` in a catalog record is not rejected as `data_error` | correctness | Ran `checkInventory('SKU-100', [{sku:'SKU-100', item:'', onHand:12, reorderPoint:5, targetStock:20}])` and read `code/validation.js` | confirmed | `code/validation.js`; returned `in_stock` with an empty item label before fix `a3eaa79` |
| 2 | A malformed (`null`) catalog entry throws `TypeError` instead of returning `data_error` | failure handling | Ran `checkInventory('SKU-100', [null])` and read `code/logic.js` | confirmed | `code/logic.js:14:53`; threw `TypeError: Cannot read properties of null (reading 'sku')` before fix `1fa9f64` |
| 3 | No tests for whitespace/case normalization or duplicate SKUs | testing | Ran `grep -nE "^test\(" tests/reorder.test.js` | confirmed | `code/tests/reorder.test.js` lists T1–T8 and 4 other tests, but no case/whitespace or duplicate-SKU test |
| 4 | The app assumes the DOM elements exist in `app.js`; altered markup would break start-up | failure handling | Read `code/app.js` without changing the HTML | plausible | Not reproduced with altered HTML; a risk from reading the code only |
| 5 | No separate tests for `-1`, `0` or `10001` | testing | Ran `grep -nE "^test\(" tests/reorder.test.js` | confirmed | `code/tests/reorder.test.js` has no test named for `-1`, `0` or `10001` |
| 6 | Boundary and corrupt sample rows sit in the app's catalog | maintainability | Ran `grep -n "SKU-9" inventory.js` | confirmed | `code/inventory.js:24` (`SKU-999`) and `:31` (`SKU-900`, onHand `-1`, target `10001`) |

### 6.3 The first fix

**Finding:** #2

**What I changed, and why:** In commit `1fa9f64`, added a guard before `catalog.filter` so a non-array catalog or a catalog containing `null`, a primitive, or an array returns `data_error` instead of throwing while reading `.sku`.

The diff (`git diff`), or `not feasible` and why:

```diff
diff --git a/sis-06/code/logic.js b/sis-06/code/logic.js
index aa1dfdc..6a2e0d2 100644
--- a/sis-06/code/logic.js
+++ b/sis-06/code/logic.js
@@ -11,6 +11,16 @@ export function checkInventory(input, catalog = inventory) {
     return errorResult("invalid_input", "Enter a SKU in the format SKU-###.");
   }
 
+  if (
+    !Array.isArray(catalog) ||
+    catalog.some(
+      (record) =>
+        record === null || typeof record !== "object" || Array.isArray(record),
+    )
+  ) {
+    return errorResult("data_error", `Inventory data for ${sku} is invalid.`);
+  }
+
   const matches = catalog.filter((record) => record.sku === sku);
   if (matches.length === 0) {
     return errorResult("not_found", `No inventory record was found for ${sku}.`);
```

The re-test (the real output, or the T-cases run again and their results):

```text
Before fix, `node --test --test-name-pattern="malformed catalog entry" tests/reorder.test.js` (output excerpt):
TAP version 13
# Subtest: a malformed catalog entry returns a data error instead of throwing
not ok 1 - a malformed catalog entry returns a data error instead of throwing
  failureType: 'testCodeFailure'
error: "Cannot read properties of null (reading 'sku')"
  code: 'ERR_TEST_FAILURE'
  name: 'TypeError'
...
1..1
# tests 1
# suites 0
# pass 0
# fail 1

After fix, the focused test (output excerpt):
TAP version 13
# Subtest: a malformed catalog entry returns a data error instead of throwing
ok 1 - a malformed catalog entry returns a data error instead of throwing
...
1..1
# tests 1
# suites 0
# pass 1
# fail 0

After both fixes, `node --test tests/reorder.test.js`:
1..12
# tests 12
# suites 0
# pass 12
# fail 0
```

### 6.4 The second fix

**Finding:** #1

**What I changed, and why:** In commit `a3eaa79`, `validateInventoryRecord` now rejects records whose SKU or item label is not a non-empty string, preventing malformed records from producing invalid output.

The diff (`git diff`), or `not feasible` and why:

```diff
diff --git a/sis-06/code/tests/reorder.test.js b/sis-06/code/tests/reorder.test.js
index cbed9f6..4b26bd1 100644
--- a/sis-06/code/tests/reorder.test.js
+++ b/sis-06/code/tests/reorder.test.js
@@ -2,6 +2,7 @@ import assert from "node:assert/strict";
 import test from "node:test";
 import { inventory } from "../inventory.js";
 import { checkInventory } from "../logic.js";
+import { validateInventoryRecord } from "../validation.js";
@@ -66,3 +67,18 @@ test("valid quantities at the upper limit are accepted", () => {
   assert.equal(result.onHand, 10_000);
 });
+
+test("a malformed catalog entry returns a data error instead of throwing", () => {
+  assert.deepEqual(checkInventory("SKU-100", [null]), {
+    reasonCode: "data_error",
+    message: "Inventory data for SKU-100 is invalid.",
+  });
+});
+
+test("inventory record validation rejects an empty SKU", () => {
+  assert.equal(validateInventoryRecord({ ...inventory[0], sku: "" }), false);
+});
+
+test("inventory record validation rejects a non-string item label", () => {
+  assert.equal(validateInventoryRecord({ ...inventory[0], item: null }), false);
+});
diff --git a/sis-06/code/validation.js b/sis-06/code/validation.js
index ff574b3..a943dd7 100644
--- a/sis-06/code/validation.js
+++ b/sis-06/code/validation.js
@@ -15,6 +15,15 @@ export function validateInventoryRecord(record) {
     return false;
   }
 
+  if (
+    typeof record.sku !== "string" ||
+    !record.sku.trim() ||
+    typeof record.item !== "string" ||
+    !record.item.trim()
+  ) {
+    return false;
+  }
+
   const quantities = [record.onHand, record.reorderPoint, record.targetStock];
```

The re-test (the real output, or the T-cases run again and their results):

```text
Before fix, `node --test --test-name-pattern="inventory record validation" tests/reorder.test.js` (output excerpt):
TAP version 13
# Subtest: inventory record validation rejects an empty SKU
not ok 1 - inventory record validation rejects an empty SKU
  error: |-
    Expected values to be strictly equal:
    
    true !== false
  code: 'ERR_ASSERTION'
# Subtest: inventory record validation rejects a non-string item label
not ok 2 - inventory record validation rejects a non-string item label
  error: |-
    Expected values to be strictly equal:
    
    true !== false
  code: 'ERR_ASSERTION'
1..2
# tests 2
# suites 0
# pass 0
# fail 2

After both fixes, `node --test tests/reorder.test.js` (output excerpt):
# Subtest: inventory record validation rejects an empty SKU
ok 11 - inventory record validation rejects an empty SKU
# Subtest: inventory record validation rejects a non-string item label
ok 12 - inventory record validation rejects a non-string item label
1..12
# tests 12
# suites 0
# pass 12
# fail 0
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Fictional inventory catalog records (SKU-100, SKU-200, SKU-300, SKU-404, SKU-900, SKU-999), stock/reorder calculations, and local project/spreadsheet state |
| Trust boundaries | Boundary between raw user/catalog input and validation/calculation logic, and boundary between local files/browser sheet and external/agent tools |
| Attack surfaces | SKU input field, catalog rows/fields (onHand, reorderPoint, targetStock, item), Google Sheets sharing/access controls, and assistant/agent access |
| Likely misuse | Submitting empty, negative, out-of-range, or markup strings, exposing a sheet via permissive sharing, or giving an agent overly broad file/sheet access |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Submitted `abc`, `-5` and hostile markup to the code app. | ok | Each produced `INVALID_INPUT` and `Enter a SKU in the format SKU-###.` |
| Injection or XSS | Searched the code for common HTML/JavaScript sinks and submitted `<img src=x onerror=alert(1)>` in both builds. | ok | The search had no matches; the code app returned `INVALID_INPUT`, and no alert appeared in either build. |
| Permissions | Checked the static app's scope; it has no sign-in or role-based permission flow. | n/a | Local app structure in `code/index.html` and `code/app.js`. |
| Public sharing | Opened the Google Sheets sharing panel without changing settings. | ok | General access showed `Доступ ограничен.` (Restricted). |
| Secrets | Ran a targeted search for common API-token and private-key patterns in `code/`. | ok | No matches found. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Static review of source code or formulas without running the app to spot risky patterns, logic flaws, or unsafe DOM/data handling | Ran `rg` for `innerHTML`, `outerHTML`, `document.write` and `eval(` in `sis-06/code`. | No matches; this was a narrow source search, not a full SAST scan. |
| DAST | Running the actual application with test or hostile inputs to observe real runtime behavior and error responses | Submitted `abc`, `-5` and `<img src=x onerror=alert(1)>` in the code app and Google Sheet; watched for output and alert dialogs. | Code: all three returned `INVALID_INPUT` and `Enter a SKU in the format SKU-###.`; no alert. Sheets: B3 showed `invalid_input`; on the repeated capture B4 showed the same validation message; no alert. The first capture of `abc` read a stale `SKU-900` message, so I repeated it. |
| SCA | Checking third-party libraries and packages for known vulnerabilities or dependency issues | Ran `npm audit` and `npm audit --omit=dev` in `sis-06/code`; checked for `package*.json`. | Both audits stopped with `ENOLOCK` because there is no lockfile; no `package*.json` was present, so dependency vulnerabilities were not assessed. |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->
In the code workflow, I kept the review read-only so the assistant could inspect files without making automatic edits, while in the Google Sheets build (StockCheck) general access was set to Restricted, though the browser showed a Sharing with Agent badge indicating a browser agent could view or potentially edit the sheet. Untrusted text typed by a user or stored in catalog rows could reach a model as instructions if raw input or external strings are concatenated into prompts or agent context without separation from system instructions. To limit this risk, I keep inputs treated as plain data rather than executable instructions, avoid real/sensitive data, restrict sharing permissions, and manually verify every change and command output.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 10 | 10 |
| Implementation | 20 | 15 |
| Debugging | 37 | 5 |
| Testing | 10 | 10 |

Setup, Implementation, Testing and all low-code minutes are estimates from memory, not timed with a stopwatch; code-based Debugging is ~37 minutes by the terminal, 17:36 to 18:13, while finding and fixing findings #2 and #1.

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | Both builds passed all 8 cases T1–T8 in §5 (8/8 PASS) |
| Customization | High | Medium | Custom validation/error rules and regression tests are straightforward in code; spreadsheet formulas fit standard rules but are less flexible for complex logic |
| Maintainability | High | Medium | Code is split into separate modules with versioned tests, whereas formulas and sheet cells are harder to diff and refactor cleanly |
| Security controls | High | Medium | Full control over input checks and output handling in code; Google Sheets has Restricted general access, but Sharing with Agent requires care |
| Portability / versioning | High | Low | Stored directly in git with diffs and test runners; spreadsheet export was not verified in Excel and formula diffs are less portable |
| Cost | Free | Free | Built with local tools and a free Google account with no paid subscriptions |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->
I select the code-based implementation for this inventory check feature even though it took more time overall in §8.1 (including the 37-minute post-review fix window for findings #2 and #1) while both builds achieved 8/8 PASS on T1–T8. For this feature, code gives deterministic control over edge cases, clear separation of validation and logic, and versioned tests in git that are easier to audit and maintain than spreadsheet formulas.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Findings #1 (empty item/sku not rejected as `data_error`), #2 (null entry throwing TypeError), #3 (missing whitespace/case and duplicate-SKU tests), #5 (no standalone tests for -1, 0, or 10001), and #6 (SKU-999 and SKU-900 sample rows inside inventory.js) |
| Fixes | Fixed #2 (`1fa9f64`) so malformed catalog entries return `data_error`, and fixed #1 (`a3eaa79`) to reject empty sku or item with regression tests (12/12 passing) |
| Remaining limitations | No separate tests for case/whitespace, duplicate SKUs, or -1/0/10001; sample/edge records remain in inventory.js; .xlsx export was not verified in Excel |
| Residual security risks | Finding #4 (plausible DOM assumption if HTML changes) and Sharing with Agent visibility/edit exposure if a browser agent has access to the sheet |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->
I choose Ready with conditions because both builds pass 8/8 cases in T1–T8 and findings #1 and #2 are fixed and re-tested, but test coverage gaps (#3, #5), catalog sample rows (#6), unverified DOM assumption (#4), and unchecked Excel export remain.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->
Working on SIS 06 showed me that AI speeds up drafting and formula setup, but checking claims by hand and running commands is essential. During the code review, the assistant marked findings as confirmed by inspection, so I verified them myself with tests and grep, which showed #3, #5, and #6 were real gaps while #4 remained plausible. Fixing #2 so malformed catalog entries return `data_error` instead of throwing a TypeError prevented crashes, and testing SKU-404 with [null] showed the fix is broader than the happy path because any corrupted catalog entry triggers `data_error`. In the Google Sheets version, basic stock checks worked quickly, yet edge cases, restricted access, and sharing permissions needed careful manual checks, and I also did not open or verify the exported spreadsheet file in Excel. Overall, AI is useful for generating drafts and comparisons, while reading diffs, running automated and manual tests, and checking boundary conditions stay my responsibility as the developer.


**Next improvement:** Add dedicated unit tests for whitespace/case normalization, duplicate SKUs, and individual boundary values (`-1`, `0`, `10001`), separate test/edge fixtures from the catalog data, and verify the `.xlsx` export in a spreadsheet client.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Copilot SDK in VS Code, security-review agent; 2026-12-05 |
| Exact model | not displayed |
| Prompt (summary) | The exact read-only review prompt is recorded in §6.1; it limited the review to `sis-06/code/` and requested findings across five areas. |
| Output I used | The seven findings in §6.1; findings #1 and #2 were selected for test-first verification and fixes. |
| Problems I found in it | The review's “Confirmed by inspection” labels were the agent's assessment, not my verification; I reproduced #1 and #2 before marking them confirmed in §6.2. |
| Changes I made | Added failing regression tests first, then fixed malformed catalog handling and SKU/item validation; I committed the changes as `1fa9f64` and `a3eaa79`. |
| Verification sources | My reproductions and labels in §6.2, diffs and before/after test output in §6.3–§6.4, and the 12/12 run of `node --test tests/reorder.test.js`. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Copilot SDK in VS Code; 2026-12-05 |
| Exact model | not displayed |
| Prompt (summary) | “Fix #2 and #1. For each, first show a failing test and its output, then the minimal fix, then all tests and the diff. Do not commit.” |
| Output I used | The two regression tests, minimal guards in `logic.js` and `validation.js`, failing-test output, full test output and diff. |
| Problems I found in it | The fixes only added lines, so checker L10 still fails because its diff pattern requires both removed and added lines; this is recorded in §11.3 rather than worked around. |
| Changes I made | Reviewed the changes and committed them myself as `1fa9f64` and `a3eaa79`; no commit was made by the assistant. |
| Verification sources | Terminal output in §6.3–§6.4 and `node --test tests/reorder.test.js`: 12 passed, 0 failed. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L10 | Both fixes only add guard/validation lines, so the diffs have no removed lines; the checker's diff pattern requires both `-` and `+`. |
