// ===============================
// بيانات المنتجات (بدون صور)
const products = [
  { id: 1, name: "عقد لامورا الكلاسيكي", price: 250, category: "عقد" },
  { id: 2, name: "اسوار لؤلؤ أنيق", price: 180, category: "اسوار" },
  { id: 3, name: "حلق ذهبي بسيط", price: 120, category: "حلق" },
  { id: 4, name: "عقد بوردة", price: 220, category: "عقد" },
  { id: 5, name: "اسوار  وردي", price: 90, category: "اسوار" },
];

// ===============================
// متغيرات
let cart = [];

// ===============================
// عرض المنتجات في الصفحة
const productGrid = document.getElementById("productGrid");

function displayProducts(items) {
  productGrid.innerHTML = "";
  items.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product");
    card.innerHTML = `
      <h4>${product.name}</h4>
      <p>${product.price} جنيه</p>
      <button onclick="addToCart(${product.id})">أضف للسلة</button>
    `;
    productGrid.appendChild(card);
  });
}
displayProducts(products);

// ===============================
// إضافة إلى السلة
const cartBtn = document.getElementById("cartBtn");
const cartModal = document.getElementById("cartModal");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const cartCount = document.getElementById("cartCount");

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <p>${item.name} - ${item.price} جنيه</p>
      <button onclick="removeFromCart(${index})">حذف</button>
    `;
    cartItems.appendChild(div);
  });
  totalPrice.textContent = total;
  cartCount.textContent = cart.length;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// ===============================
// فتح / إغلاق السلة
cartBtn.onclick = () => (cartModal.style.display = "flex");
document.getElementById("closeCart").onclick = () => (cartModal.style.display = "none");

// ===============================
// الانتقال لصفحة إتمام الطلب
document.getElementById("checkoutBtn").onclick = () => {
  localStorage.setItem("cartItems", JSON.stringify(cart));
  window.location.href = "checkout.html";
};

// ===============================
// البحث والفلاتر
const searchInput = document.getElementById("searchInput");
const filterCategory = document.getElementById("filterCategory");
const filterPrice = document.getElementById("filterPrice");

function filterProducts() {
  let filtered = products;

  // بحث بالاسم
  const query = searchInput.value.toLowerCase();
  filtered = filtered.filter(p => p.name.toLowerCase().includes(query));

  // تصفية حسب الفئة
  const category = filterCategory.value;
  if (category !== "all") filtered = filtered.filter(p => p.category === category);

  // تصفية حسب السعر
  const price = filterPrice.value;
  if (price === "low") filtered = filtered.filter(p => p.price < 200);
  if (price === "high") filtered = filtered.filter(p => p.price >= 200);

  displayProducts(filtered);
}

searchInput.addEventListener("input", filterProducts);
filterCategory.addEventListener("change", filterProducts);
filterPrice.addEventListener("change", filterProducts);

// ===============================
// الوضع الليلي
const darkToggle = document.getElementById("darkModeToggle");
darkToggle.onclick = () => {
  document.body.classList.toggle("dark-mode");
  darkToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
};

// ===============================
// تحميل السلة من localStorage عند فتح الصفحة
window.onload = () => {
  const savedCart = localStorage.getItem("cartItems");
  if (savedCart) {
    cart = JSON.parse(savedCart);
    updateCart();
  }
};
