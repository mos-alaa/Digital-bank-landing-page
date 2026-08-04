/* Navbar and menu */
const menuBtn = document.getElementById("hamburger");
const list = document.getElementById("list");
menuBtn.addEventListener("click", () => {
  if (menuBtn.src.includes("icon-hamburger.svg")) {
    menuBtn.src = "images/icon-close.svg";
    list.style.display = "block";
  } else {
    menuBtn.src = "images/icon-hamburger.svg";
    list.style.display = "none";
  }
});
window.addEventListener("resize", () => {
  if (window.innerWidth >= 1024) {
    list.style.display = "none";
    menuBtn.src = "images/icon-hamburger.svg";
  }
});
/*================================================*/

/* Scrool to top button */
const toUp = document.getElementById("toUpButton");
window.addEventListener("scroll", () => {
  if (window.scrollY >= 800) {
    toUp.style.display = "block";
  } else {
    toUp.style.display = "none";
  }
});
toUp.addEventListener("click", () => {
  window.scrollTo(0, 0);
});
/*================================================*/
