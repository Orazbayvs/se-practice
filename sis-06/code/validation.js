const SKU_PATTERN = /^SKU-\d{3}$/;
const MAX_QUANTITY = 10_000;

export function validateSku(value) {
  if (typeof value !== "string") {
    return { valid: false, sku: "" };
  }

  const sku = value.trim().toUpperCase();
  return { valid: SKU_PATTERN.test(sku), sku };
}

export function validateInventoryRecord(record) {
  if (record === null || typeof record !== "object") {
    return false;
  }

  if (
    typeof record.sku !== "string" ||
    !record.sku.trim() ||
    typeof record.item !== "string" ||
    !record.item.trim()
  ) {
    return false;
  }

  const quantities = [record.onHand, record.reorderPoint, record.targetStock];
  const validQuantities = quantities.every(
    (quantity) =>
      Number.isInteger(quantity) && quantity >= 0 && quantity <= MAX_QUANTITY,
  );

  return validQuantities && record.targetStock > record.reorderPoint;
}
