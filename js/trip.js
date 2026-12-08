const menuButton = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");

menuButton.addEventListener("click", function () {
  siteNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", siteNav.classList.contains("open"));
});
