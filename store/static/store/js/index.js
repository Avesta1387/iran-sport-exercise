const categoryMenuBtn = document.getElementById("category-menu-btn");
const categoryMenu = document.getElementById("category-menu");
const slides = document.getElementsByClassName("my-slides");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const sliderDots = document.getElementsByClassName("dots");
const tablinks = document.getElementsByClassName("tablinks");
const tabContent = document.getElementsByClassName("tabcontent");
const searchOpenBtn = document.getElementById("search-btn");
const searchSection = document.getElementById("search-section");
const closeSearchBtn = document.getElementById("close-search");
const searchInput = document.getElementById("search-input");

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
  for (i = 0; i < sliderDots.length; i++) {
    sliderDots[i].classList.add("w-2.5", "opacity-50");
    sliderDots[i].classList.remove("opacity-100", "w-10");
  }

  slides[slideIndex - 1].classList.remove("hidden");
  slides[slideIndex - 1].classList.add("flex");
  sliderDots[slideIndex - 1].classList.remove("w-2.5", "opacity-50");
  sliderDots[slideIndex - 1].classList.add("opacity-100", "w-10");
}

function currentSlide(n) {
  showSlides((slideIndex = n));
}

showSlides(slideIndex);

function nextSlide() {
  slideIndex++;
  showSlides(slideIndex);
}

function prevSlides() {
  slideIndex--;
  showSlides(slideIndex);
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlides);

function openCategory(evt, category) {
  for (let i = 0; i < tabContent.length; i++) {
    tabContent[i].classList.add("hidden");
    tabContent[i].classList.remove("grid");
  }

  for (let i = 0; i < tablinks.length; i++) {
    tablinks[i].classList.remove(
      "py-1.25",
      "px-4",
      "bg-primary-4",
      "rounded-lg",
    );
    tablinks[i].classList.add("text-natural-5");
  }

  const selectedCategory = document.getElementById(category);
  selectedCategory.classList.remove("hidden");
  selectedCategory.classList.add("grid");
  evt.currentTarget.classList.remove("text-natural-5");
  evt.currentTarget.classList.add(
    "py-1.25",
    "px-4",
    "bg-primary-4",
    "rounded-lg",
  );
}

document.getElementById("default-tab").click();

function openSearch(){
  searchSection.classList.remove("hidden");
  searchOpenBtn.classList.add("hidden")
  searchInput.focus()
}

function closeSearch(){
  searchSection.classList.add("hidden")
  searchOpenBtn.classList.remove("hidden")
}

searchOpenBtn.addEventListener("click",openSearch)
closeSearchBtn.addEventListener("click",closeSearch)