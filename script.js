/* =========================
   SMOOTH SCROLLING
========================= */
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    const targetId = link.getAttribute("href").substring(1);
    const target = document.getElementById(targetId);

    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }

    // Close mobile menu after click
    nav.classList.remove("active");
    menuBtn.classList.remove("active");
  });
});

/* =========================
   HAMBURGER MENU
========================= */
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("active");
  menuBtn.classList.toggle("active");
});

/* =========================
   DARK MODE TOGGLE
========================= */
const themeBtn = document.querySelector(".theme-btn");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");

  themeBtn.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
