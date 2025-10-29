// ==============================
// 🌙 تفعيل الوضع الليلي / النهاري
// ==============================
const darkToggle = document.getElementById("darkModeToggle");
if (darkToggle) {
  darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    darkToggle.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("darkMode", isDark);
  });

  // تحميل الوضع المحفوظ
  const savedDark = localStorage.getItem("darkMode") === "true";
  if (savedDark) {
    document.body.classList.add("dark");
    darkToggle.textContent = "☀️";
  }
}

// ==============================
// 🛒 السلة (بسيطة للصفحات العامة)
// ==============================
const cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartBtn = document.getElementById("cartBtn");
if (cartBtn) {
  cartBtn.addEventListener("click", () => {
    alert(`السلة تحتوي على ${cart.length} منتج. اذهبي لصفحة المتجر للإتمام.`);
  });
}

// ==============================
// 📨 Formspree (لنموذج التواصل في index.html)
// ==============================
const form = document.getElementById('adminForm');
const successMsg = document.getElementById('successMsg');
const errorMsg = document.getElementById('errorMsg');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    }).then(response => {
      if (response.ok) {
        successMsg.style.display = 'block';
        errorMsg.style.display = 'none';
        form.reset();
        setTimeout(() => {
          window.location.href = form.querySelector('input[name="_redirect"]')?.value || 'admin-dashboard.html';
        }, 1000);
      } else {
        throw new Error('Network error');
      }
    }).catch(() => {
      errorMsg.style.display = 'block';
      successMsg.style.display = 'none';
    });
  });
}