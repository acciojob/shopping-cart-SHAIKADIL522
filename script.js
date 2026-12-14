//your code here
const nameInput = document.getElementById("item-name-input");
const priceInput = document.getElementById("item-price-input");
const addBtn = document.getElementById("add");
const body = document.getElementById("cart-body");
const totalEl = document.getElementById("total");

let total = 0;

addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const raw = priceInput.value.trim();
  const price = Number(raw);

  // invalid input: ignore
  if (!name || raw === "" || !Number.isFinite(price) || price < 0) return;

  const tr = document.createElement("tr");
  tr.setAttribute("role", "row");

  const tdName = document.createElement("td");
  tdName.setAttribute("role", "cell");
  tdName.textContent = name;

  const tdPrice = document.createElement("td");
  tdPrice.setAttribute("role", "cell");
  tdPrice.textContent = price;

  tr.append(tdName, tdPrice);
  body.appendChild(tr);

  total = Math.round((total + price) * 100) / 100; // avoid 0.1+0.2 float drift
  totalEl.textContent = total;

  nameInput.value = "";
  priceInput.value = "";
  nameInput.focus();
});