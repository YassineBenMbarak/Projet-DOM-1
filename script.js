// نجيب كل الأزرار والعناصر المهمة من الـ HTML
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");
const totalDisplay = document.querySelector(".total");

// 🔹 دالة لحساب المجموع الكلي
function updateTotal() {
  const quantities = document.querySelectorAll(".quantity");
  const prices = document.querySelectorAll(".unit-price");
  let total = 0;

  for (let i = 0; i < quantities.length; i++) {
    const qty = parseInt(quantities[i].innerText);
    const price = parseInt(prices[i].innerText);
    total += qty * price;
  }

  totalDisplay.innerText = total + " $";
}

// 🔹 زيادة الكمية
plusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantityTag = btn.nextElementSibling;
    quantityTag.innerText = parseInt(quantityTag.innerText) + 1;
    updateTotal();
  });
});

// 🔹 إنقاص الكمية
minusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantityTag = btn.previousElementSibling;
    let current = parseInt(quantityTag.innerText);
    if (current > 0) {
      quantityTag.innerText = current - 1;
      updateTotal();
    }
  });
});

// 🔹 مسح المنتج من الكارت
deleteBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.closest(".card-body").remove();
    updateTotal();
  });
});

// 🔹 لايك (قلب ❤️)
heartBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("text-danger"); // يبدّل اللون للأحمر والعادي
  });
});
