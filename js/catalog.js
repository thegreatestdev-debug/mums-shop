const grid = document.getElementById("everyday-grid");

products.forEach((product) => {
  const card = document.createElement("article");
  card.className = "card";

  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.name;
  const title = document.createElement("h3");
  title.textContent = product.name;

  const price = document.createElement("p");
  price.textContent = `GH₵ ${product.price}`;

   const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Add to cart";
   button.addEventListener("click", () => {
    addToCart(product.name);
    flyToCart(img);
  });
  card.append(img, title, price, button);
  grid.append(card);
});

document.querySelectorAll(".category-card").forEach((card) => {
  const name = card.querySelector("h3").textContent;
  const product = categoryProducts.find((item) => item.name === name);
  if (!product) {
    throw new Error(`Missing product data for "${name}"`);
  }

  const img = card.querySelector("img");
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Add to cart";
  button.addEventListener("click", () => {
    addToCart(product.name);
    flyToCart(img);
  });
  card.append(button);
});