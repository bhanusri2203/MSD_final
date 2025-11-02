document.addEventListener("DOMContentLoaded", () => {
  const billDetails = document.getElementById("billDetails");
  const backBtn = document.getElementById("backBtn");

  const order = JSON.parse(localStorage.getItem("order"));

  if (!order || !order.cart || order.cart.length === 0) {
    billDetails.innerHTML = "<p>No order found. Please place an order first.</p>";
    return;
  }

  let html = `
    <h2>Order Bill</h2>
    <p><strong>Date:</strong> ${order.date}</p>
    <p><strong>Token Number:</strong> ${order.token}</p>
    <h3>Items Ordered:</h3>
    <ul>
  `;

  let total = 0;
  order.cart.forEach(item => {
    const price = Number(item.price) || 0;
    const qty = Number(item.quantity) || 1;
    const itemTotal = price * qty;
    total += itemTotal;

    html += `<li>${item.name} (x${qty}) - ₹${itemTotal.toFixed(2)}</li>`;
  });

  html += `
    </ul>
    <h3>Total Amount: ₹${total.toFixed(2)}</h3>
  `;

  billDetails.innerHTML = html;

  backBtn.addEventListener("click", () => {
    window.location.href = "menu.html";
  });
});
