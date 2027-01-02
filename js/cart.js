function getCart() {
  try {
    const cart = JSON.parse(localStorage.getItem("cart")) || {};
    return Object.fromEntries(
      Object.entries(cart).filter(([name, qty]) => Number.isInteger(qty) && qty > 0)
    );
  } catch {
    return {};
  }
}
function getCartLink() {
  const link = document.querySelector('nav a[data-cart-link], nav a[href="cart.html"]');
  if (!link) {
    throw new Error("Cart navigation link not found.");
  }
  return link;
}

function updateCartCount() {
  const link = getCartLink();
  const total = Object.values(getCart()).reduce((sum, qty) => sum + qty, 0);
  const label = link.dataset.cartLabel || "Cart";
  link.textContent = `${label} (${total})`;
}

function addToCart(name) {
  const cart = getCart();
  cart[name] = (cart[name] || 0) + 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function flyToCart(img) {
  const from = img.getBoundingClientRect();
  const to = getCartLink().getBoundingClientRect();

  const copy = img.cloneNode();
  copy.className = "flying";
  copy.style.left = `${from.left}px`;
  copy.style.top = `${from.top}px`;
  copy.style.width = `${from.width}px`;
  copy.style.height = `${from.height}px`;
  document.body.append(copy);

  const x = to.left + to.width / 2 - (from.left + from.width / 2);
  const y = to.top + to.height / 2 - (from.top + from.height / 2);

  const animation = copy.animate(
    [
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
      { transform: `translate(${x}px, ${y}px) scale(0.1)`, opacity: 0.4 },
    ],
    { duration: 700, easing: "ease-in" }
  );
  animation.onfinish = () => copy.remove();
}

updateCartCount();