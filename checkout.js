const cart = JSON.parse(localStorage.getItem("cart")) || [];
const orderItems = document.getElementById("orderItems");
const orderTotal = document.getElementById("orderTotal");
const checkoutForm = document.getElementById("checkoutForm");
const confirmationMsg = document.getElementById("confirmationMsg");

function renderOrderSummary() {
  orderItems.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    const div = document.createElement("div");
    div.innerHTML = `<p>${item.name} - ${item.price} جنيه</p>`;
    orderItems.appendChild(div);
    total += item.price;
  });
  orderTotal.textContent = total;
}

checkoutForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const notes = document.getElementById("notes").value.trim();

  if (!name || !phone || !address) {
    alert("أدخلي كل البيانات المطلوبة!");
    return;
  }

  const order = { name, phone, address, notes, items: cart, total: orderTotal.textContent, date: new Date().toLocaleString() };
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));
  localStorage.removeItem("cart");

  checkoutForm.style.display = "none";
  confirmationMsg.style.display = "block";
});

renderOrderSummary();

// الوضع الليلي
const darkToggle = document.getElementById("darkModeToggle");
if (darkToggle) {
  darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    darkToggle.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("darkMode", isDark);
  });
  const savedDark = localStorage.getItem("darkMode") === "true";
  if (savedDark) {
    document.body.classList.add("dark");
    darkToggle.textContent = "☀️";
  }
}