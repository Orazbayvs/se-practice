import assert from "node:assert/strict";
import test from "node:test";
import { inventory } from "../inventory.js";
import { checkInventory } from "../logic.js";
import { validateInventoryRecord } from "../validation.js";

test("T1: an item above its reorder point is in stock", () => {
  assert.deepEqual(checkInventory("SKU-100"), {
    reasonCode: "in_stock",
    sku: "SKU-100",
    item: "USB-C Cable",
    onHand: 12,
    orderQuantity: 0,
    message: "SKU-100: USB-C Cable is in stock; no reorder is needed.",
  });
});

test("T2: stock exactly at the reorder point triggers a recommendation", () => {
  const result = checkInventory("SKU-200");
  assert.equal(result.reasonCode, "reorder");
  assert.equal(result.orderQuantity, 10);
  assert.equal(result.message, "SKU-200: Reorder 10 units of Wireless Mouse.");
});

test("T3: stock one below the reorder point uses the target-stock difference", () => {
  const result = checkInventory("SKU-300");
  assert.equal(result.reasonCode, "reorder");
  assert.equal(result.orderQuantity, 11);
});

test("T4: blank and malformed input are rejected", () => {
  assert.equal(checkInventory("   ").reasonCode, "invalid_input");
  assert.equal(checkInventory("SKU-12").reasonCode, "invalid_input");
});

test("T5: hostile markup is treated as invalid text", () => {
  const result = checkInventory("<img src=x onerror=alert(1)>");
  assert.equal(result.reasonCode, "invalid_input");
  assert.equal(result.message, "Enter a SKU in the format SKU-###.");
});

test("T6: repeating a lookup does not mutate the catalog", () => {
  const before = structuredClone(inventory);
  const first = checkInventory("SKU-200");
  const second = checkInventory("SKU-200");

  assert.deepEqual(second, first);
  assert.deepEqual(inventory, before);
});

test("T7: a missing but correctly formatted SKU is not found", () => {
  assert.deepEqual(checkInventory("SKU-404"), {
    reasonCode: "not_found",
    message: "No inventory record was found for SKU-404.",
  });
});

test("T8: a matching row with out-of-range quantities returns a data error", () => {
  assert.deepEqual(checkInventory("SKU-900"), {
    reasonCode: "data_error",
    message: "Inventory data for SKU-900 is invalid.",
  });
});

test("valid quantities at the upper limit are accepted", () => {
  const result = checkInventory("SKU-999");
  assert.equal(result.reasonCode, "in_stock");
  assert.equal(result.onHand, 10_000);
});

test("a malformed catalog entry returns a data error instead of throwing", () => {
  assert.deepEqual(checkInventory("SKU-100", [null]), {
    reasonCode: "data_error",
    message: "Inventory data for SKU-100 is invalid.",
  });
});

test("inventory record validation rejects an empty SKU", () => {
  assert.equal(validateInventoryRecord({ ...inventory[0], sku: "" }), false);
});

test("inventory record validation rejects a non-string item label", () => {
  assert.equal(validateInventoryRecord({ ...inventory[0], item: null }), false);
});
