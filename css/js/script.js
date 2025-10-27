// ===============================
// 🌸 COFFEE SHOP WEBSITE SCRIPT 🌸
// ===============================

// ---------- HOME IMAGE CHANGE ----------
const mainImage = document.querySelector(".homeImg");

function changeImg(src) {
  fadeInImage();
  mainImage.src = src;
}

function fadeInImage() {
  mainImage.style.opacity = 0;
  setTimeout(() => {
    mainImage.style.opacity = 1;
  }, 150);
}

// ---------- NAVBAR TOGGLE (MOBILE) ----------
const menuIcon = document.querySelector(".menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

// ---------- BOOKING FORM SUBMISSION ----------
const bookingForm = document.querySelector(".booking form");

if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("✅ Your booking request has been sent successfully!");
    bookingForm.reset();
  });
}
