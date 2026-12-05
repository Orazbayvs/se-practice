import { inventory } from "./inventory.js";
import { validateInventoryRecord, validateSku } from "./validation.js";

function errorResult(reasonCode, message) {
  return { reasonCode, message };
}

export function checkInventory(input, catalog = inventory) {
  const { valid, sku } = validateSku(input);
  if (!valid) {
    return errorResult("invalid_input", "Enter a SKU in the format SKU-###.");
  }

  if (
    !Array.isArray(catalog) ||
    catalog.some(
      (record) =>
        record === null || typeof record !== "object" || Array.isArray(record),
    )
  ) {
    return errorResult("data_error", `Inventory data for ${sku} is invalid.`);
  }

  const matches = catalog.filter((record) => record.sku === sku);
  if (matches.length === 0) {
    return errorResult("not_found", `No inventory record was found for ${sku}.`);
  }

  if (matches.length !== 1 || !validateInventoryRecord(matches[0])) {
    return errorResult("data_error", `Inventory data for ${sku} is invalid.`);
  }

  const record = matches[0];
  const needsReorder = record.onHand <= record.reorderPoint;
  const orderQuantity = needsReorder ? record.targetStock - record.onHand : 0;
  const reasonCode = needsReorder ? "reorder" : "in_stock";
  const message = needsReorder
    ? `${sku}: Reorder ${orderQuantity} units of ${record.item}.`
    : `${sku}: ${record.item} is in stock; no reorder is needed.`;

  return {
    reasonCode,
    sku,
    item: record.item,
    onHand: record.onHand,
    orderQuantity,
    message,
  };
}
