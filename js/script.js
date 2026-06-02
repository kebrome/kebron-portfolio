// Theme Toggle Functionality
document.addEventListener("DOMContentLoaded", function () {
  const themeToggle = document.getElementById("themeToggle");
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const htmlElement = document.documentElement;

  // Initialize AOS (Animate On Scroll)
  AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100
  });

  // Check for saved theme preference or default to light
  const savedTheme = localStorage.getItem("theme") || "light";

  // Apply saved theme
  if (savedTheme === "dark") {
    htmlElement.classList.add("dark");
    themeToggle.textContent = "☀️ Light";
  } else {
    htmlElement.classList.remove("dark");
    themeToggle.textContent = "🌙 Dark";
  }

  // Toggle theme on button click
  themeToggle.addEventListener("click", function () {
    const isDark = htmlElement.classList.contains("dark");

    if (isDark) {
      htmlElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      themeToggle.textContent = "🌙 Dark";
    } else {
      htmlElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      themeToggle.textContent = "☀️ Light";
    }
  });

  // Mobile Menu Toggle
  mobileMenuToggle.addEventListener("click", function () {
    mobileMenu.classList.toggle("hidden");
  });

  // Close mobile menu when a link is clicked
  const mobileLinks = mobileMenu.querySelectorAll("a");
  mobileLinks.forEach(link => {
    link.addEventListener("click", function () {
      mobileMenu.classList.add("hidden");
    });
  });

  console.log("Portfolio website loaded!");
});
