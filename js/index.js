const categoryMenuBtn = document.getElementById("category-menu-btn");
const categoryMenu = document.getElementById("category-menu");
const slides = document.getElementsByClassName("my-slides");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

function toggleCategoryMenu() {
  categoryMenu.classList.toggle("hidden");
}

categoryMenuBtn.addEventListener("click", toggleCategoryMenu);

let slideIndex = 1;

function showSlides(n) {
  let i;

  if (n > slides.length) {
    slideIndex = 1;
  }
  if (n < 1) {
    slideIndex = slides.length;
  }
  for (i = 0; i < slides.length; i++) {
    slides[i].classList.add("hidden");
    slides[i].classList.remove("flex");
  }

  slides[slideIndex - 1].classList.remove("hidden");
  slides[slideIndex - 1].classList.add("flex");
}

showSlides(slideIndex);

function nextSlide() {
  showSlides((slideIndex += 1));
}

function prevSlides() {
  showSlides((slideIndex -= 1));
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlides);
