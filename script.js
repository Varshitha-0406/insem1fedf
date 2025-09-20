
const buttons = document.querySelectorAll(".theme-switcher button");
const body = document.body;
const savedTheme = localStorage.getItem("theme") || "light";
body.classList.add(savedTheme);
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const theme = button.dataset.theme;
    body.classList.remove("light", "dark", "sepia");
    body.classList.add(theme);
    localStorage.setItem("theme", theme);
  });
});
