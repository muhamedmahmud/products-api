function getQueryParam(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

async function loadProduct() {
  const id = getQueryParam("id");
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  const product = await res.json();

  const container = document.getElementById("product-details");
  container.innerHTML = `
    <h2>${product.title}</h2>
    <img src="${product.image}" style="max-width:200px;">
    <p>${product.description}</p>
    <p class="price">$${product.price}</p>
    <button onclick="addToCart(${product.id}, '${product.title}', ${product.price}, '${product.image}')">Add to Cart</button>
  `;
}

function addToCart(id, title, price, image) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, title, price, image, qty: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

loadProduct();
