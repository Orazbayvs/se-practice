import { inventory } from "./inventory.js";
import { checkInventory } from "./logic.js";

const form = document.querySelector("#inventory-form");
const skuInput = document.querySelector("#sku");
const resultRegion = document.querySelector("#result");
const catalogRows = document.querySelector("#catalog-rows");

function appendDetail(list, label, value) {
  const row = document.createElement("div");
  const term = document.createElement("dt");
  const description = document.createElement("dd");
  term.textContent = label;
  description.textContent = String(value);
  row.append(term, description);
  list.append(row);
}

function renderResult(result) {
  const card = document.createElement("article");
  card.className = "result-card";
  card.dataset.status = result.reasonCode;

  const code = document.createElement("p");
  code.className = "result-code";
  code.textContent = result.reasonCode;

  const message = document.createElement("p");
  message.className = "result-message";
  message.textContent = result.message;

  card.append(code, message);

  if (result.sku !== undefined && result.onHand !== undefined) {
    const details = document.createElement("dl");
    details.className = "result-details";
    appendDetail(details, "On hand:", result.onHand);
    appendDetail(details, "Order quantity:", result.orderQuantity);
    card.append(details);
  }

  resultRegion.replaceChildren(card);
}

function renderCatalog() {
  for (const record of inventory) {
    const row = document.createElement("tr");
    for (const value of [
      record.sku,
      record.item,
      record.onHand,
      record.reorderPoint,
      record.targetStock,
    ]) {
      const cell = document.createElement("td");
      cell.textContent = String(value);
      row.append(cell);
    }
    catalogRows.append(row);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderResult(checkInventory(skuInput.value));
});

renderCatalog();
