const productGrid = document.getElementById("home-products");
const searchInput = document.getElementById("product-search");
const noResults = document.getElementById("home-no-results");
const basketItems = document.getElementById("basket-items");
const basketEmpty = document.getElementById("basket-empty");
const basketTotal = document.getElementById("basket-total");
const categoryFilters = document.querySelectorAll(".category-filters button");

let activeCategory = "all";

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const visibleProducts = cartProducts.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  productGrid.replaceChildren();
  noResults.hidden = visibleProducts.length > 0;

  visibleProducts.forEach((product) => {
    const card = document.createElement("article");
    card.className = "home-product-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    const details = document.createElement("div");
    details.className = "home-product-details";

    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `GH₵ ${product.price}`;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Add to basket";
    button.setAttribute("aria-label", `Add ${product.name} to basket`);
    button.addEventListener("click", () => {
      addToCart(product.name);
      renderBasket();
      flyToCart(image);
    });

    details.append(category, name, price, button);
    card.append(image, details);
    productGrid.append(card);
  });
}

function renderBasket() {
  const cart = getCart();
  let total = 0;
  let itemCount = 0;
  basketItems.replaceChildren();

  cartProducts.forEach((product) => {
    const quantity = Number(cart[product.name]) || 0;
    if (quantity <= 0) return;

    const item = document.createElement("li");
    item.textContent = `${product.name} × ${quantity}`;
    basketItems.append(item);
    total += quantity * product.price;
    itemCount += quantity;
  });

  basketEmpty.hidden = itemCount > 0;
  basketItems.hidden = itemCount === 0;
  basketTotal.textContent = total;
}

searchInput.addEventListener("input", renderProducts);

categoryFilters.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    categoryFilters.forEach((filter) => {
      filter.setAttribute("aria-pressed", String(filter === button));
    });
    renderProducts();
  });
});

renderProducts();
renderBasket();
