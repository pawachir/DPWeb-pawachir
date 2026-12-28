const button = document.getElementById("theme");

// Click the button to switch light/dark mode
button.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark");
  button.textContent = isDark ? "Light mode" : "Dark mode";
});
