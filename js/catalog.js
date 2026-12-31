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

  card.append(img, title, price);
  grid.append(card);
});