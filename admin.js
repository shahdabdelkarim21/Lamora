const orders = JSON.parse(localStorage.getItem("orders")) || [];
const ordersList = document.getElementById("ordersList");

function renderOrders() {
  ordersList.innerHTML = "";
  orders.forEach((order, index) => {
    const orderCard = document.createElement("div");
    orderCard.classList.add("order-card");
    orderCard.innerHTML = `
      <h3>طلب من: ${order.name}</h3>
      <p><strong>الهاتف:</strong> ${order.phone}</p>
      <p><strong>العنوان:</strong> ${order.address}</p>
      <p><strong>الملاحظات:</strong> ${order.notes || 'لا توجد'}</p>
      <p><strong>المنتجات:</strong> ${order.items.map(item => `${item.name} - ${item.price} جنيه`).join(', ')}</p>
      <p><strong>المجموع:</strong> ${order.total} جنيه</p>
      <p><strong>التاريخ:</strong> ${order.date}</p>
      <div class="actions">
        <button class="btn done" onclick="markDone(${index})">تم</button>
        <button class="btn delete" onclick="deleteOrder(${index})">حذف</button>
      </div>
    `;
    ordersList.appendChild(orderCard);
  });
}

function markDone(index) {
  alert("تم تحديث الطلب كمكتمل!");
  // يمكن إضافة منطق إضافي هنا
}

function deleteOrder(index) {
  orders.splice(index, 1);
  localStorage.setItem("orders", JSON.stringify(orders));
  renderOrders();
}

renderOrders();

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