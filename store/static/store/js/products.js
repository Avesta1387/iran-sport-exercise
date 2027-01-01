const sortMenu = document.getElementById("sort-menu");
const sorts = document.getElementsByClassName("sort");

function sortBy(evt) {
  for (let i = 0; i < sorts.length; i++) {
    sorts[i].classList.remove(
      "rounded-full",
      "bg-primary-5",
      "text-primary-10",
    );
  }

  const sortType = evt.currentTarget.dataset.sort;

  evt.currentTarget.classList.add(
    "rounded-full",
    "bg-primary-5",
    "text-primary-10",
  );

  sortProducts(sortType);
}

for (let i = 0; i < sorts.length; i++) {
    sorts[i].addEventListener("click",sortBy)
}

document.getElementById("default-sort").click();

function sortProducts(sortType) {
  switch (sortType) {
    case "relevant":
      break;
    case "views":
      break;
    case "newest":
      break;
    case "popular":
      break;
    case "price-asc":
      break;
    case "price-desc":
      break;
  }
}
