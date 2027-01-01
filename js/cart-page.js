const list = document.getElementById("cart-items");
const totalBox = document.getElementById("cart-total");

function showCart() {
  const cart = getCart();
  list.textContent = "";
  let total = 0;

  cartProducts.forEach((product) => {
    const quantity = cart[product.name];
    if (!quantity) return;

    const line = quantity * product.price;
    total += line;

    const item = document.createElement("li");
    item.textContent = `${product.name} x ${quantity} = GH₵ ${line}`;
    list.append(item);
  });

  if (list.children.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "Your cart is empty.";
    list.append(empty);
  }

  totalBox.textContent = total;
}

document.getElementById("clear-cart").addEventListener("click", () => {
  localStorage.removeItem("cart");
  updateCartCount();
  showCart();
});

showCart();