const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

// Ambil theme dari localStorage
let currentTheme = localStorage.getItem("theme") || "dark";

// Terapkan theme
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  localStorage.setItem("theme", theme);

  // Ganti icon berdasarkan theme
  if (theme === "dark") {
    themeIcon.className = "fa-regular fa-moon";
  } else {
    themeIcon.className = "fa-regular fa-sun";
  }
}

// Terapkan theme awal
setTheme(currentTheme);

// Tombol pergantian theme
themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";

  setTheme(currentTheme);
});
