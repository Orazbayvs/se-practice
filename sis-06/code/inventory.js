export const inventory = Object.freeze([
  Object.freeze({
    sku: "SKU-100",
    item: "USB-C Cable",
    onHand: 12,
    reorderPoint: 5,
    targetStock: 20,
  }),
  Object.freeze({
    sku: "SKU-200",
    item: "Wireless Mouse",
    onHand: 5,
    reorderPoint: 5,
    targetStock: 15,
  }),
  Object.freeze({
    sku: "SKU-300",
    item: "HDMI Adapter",
    onHand: 4,
    reorderPoint: 5,
    targetStock: 15,
  }),
  Object.freeze({
    sku: "SKU-999",
    item: "USB Hub",
    onHand: 10_000,
    reorderPoint: 9_999,
    targetStock: 10_000,
  }),
  Object.freeze({
    sku: "SKU-900",
    item: "Damaged sample row",
    onHand: -1,
    reorderPoint: 0,
    targetStock: 10_001,
  }),
]);
