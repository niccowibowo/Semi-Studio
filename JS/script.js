    let lastScroll = 0;
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  let currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll) {
    // scroll ke bawah → hide
    navbar.classList.add("hide");
  } else {
    // scroll ke atas → muncul
    navbar.classList.remove("hide");
  }

  lastScroll = currentScroll;
});