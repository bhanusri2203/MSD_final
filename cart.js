document.addEventListener("DOMContentLoaded", () => {
  const cartItemsDiv = document.getElementById("cartItems");
  const totalAmountDiv = document.getElementById("totalAmount");
  const confirmOrderBtn = document.getElementById("confirmOrderBtn");
  const backBtn = document.getElementById("backBtn");

  // read cart and normalize it
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (!Array.isArray(cart)) cart = [];

  function displayCart() {
    cartItemsDiv.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
      cartItemsDiv.innerHTML = "<p>No items in cart.</p>";
      totalAmountDiv.textContent = "";
      return;
    }

    cart.forEach(item => {
      // normalize values to numbers
      const quantity = Number(item.quantity) || 0;
      const price = Number(item.price) || 0;
      const itemTotal = price * quantity;

      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `
        <span class="item-name">${item.name}</span>
        <span class="item-qty">x${quantity}</span>
        <span class="item-price">₹${itemTotal}</span>
      `;
      cartItemsDiv.appendChild(div);

      total += itemTotal;
    });

    totalAmountDiv.textContent = `Total Amount: ₹${total}`;
  }

  displayCart();

  confirmOrderBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const tokenNumber = Math.floor(1000 + Math.random() * 9000);
    const order = {
      token: tokenNumber,
      date: new Date().toLocaleString(),
      cart: cart,
      total: cart.reduce((sum, item) => {
        const price = Number(item.price) || 0;
        const qty = Number(item.quantity) || 0;
        return sum + price * qty;
      }, 0)
    };

    localStorage.setItem("order", JSON.stringify(order));
    localStorage.removeItem("cart");
    window.location.href = "bill.html";
  });

  backBtn.addEventListener("click", () => {
    window.location.href = "menu.html";
  });
});
