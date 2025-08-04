function addToBasket() {
  const input = document.getElementById("itemInput");
  const itemName = input.value.trim();
  if (itemName == "") return;

  const basket = document.getElementById("basket");
  const li = document.createElement("li");
  li.textContent = itemName + " ";

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.onclick = function () {
    basket.removeChild(li);
  };

  li.appendChild(removeBtn);
  basket.appendChild(li);
}