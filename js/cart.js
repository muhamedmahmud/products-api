function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const container = document.getElementById("cart-items");
  container.innerHTML = "";

  if(cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    document.getElementById("cart-total").textContent = "";
    return;
  }

  let total = 0;
  cart.forEach((item, idx) => {
    const itemTotal = item.price * item.qty;
    total += itemTotal;
    container.innerHTML += `
      <div class="card">
        <img src="${item.image}" style="max-width:100px;">
        <h4>${item.title}</h4>
        <p>Price: $${item.price}</p>
        <p>
          Quantity: 
          <button onclick="updateQty(${item.id}, -1)">-</button>
          <span id="qty-${item.id}">${item.qty}</span>
          <button onclick="updateQty(${item.id}, 1)">+</button>
        </p>
        <p>Subtotal: $${itemTotal.toFixed(2)}</p>
        <button onclick="removeFromCart(${item.id})" style="background:#e74c3c;">Remove</button>
      </div>
    `;
  });

  document.getElementById("cart-total").textContent = "Total: $" + total.toFixed(2);
}

function updateQty(id, change) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += change;
  if (item.qty < 1) item.qty = 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function removeFromCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart = cart.filter(i => i.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

loadCart();
