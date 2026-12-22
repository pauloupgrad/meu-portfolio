const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');

function getPreferredTheme() {
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function setTheme(theme) {
  root.dataset.theme = theme;
  const nextTheme = theme === "dark" ? "light" : "dark";
  const action = nextTheme === "dark" ? "Ativar tema escuro" : "Ativar tema claro";
  themeToggle.setAttribute("aria-label", action);
  themeToggle.setAttribute("title", action);
  themeColor.setAttribute("content", theme === "dark" ? "#0e0e20" : "#f7f7f5");
}

setTheme(getPreferredTheme());

themeToggle.addEventListener("click", function () {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("portfolio-theme", nextTheme);
  setTheme(nextTheme);
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
