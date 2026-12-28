const categoryMenuBtn=document.getElementById("category-menu-btn")
const categoryMenu=document.getElementById("category-menu")

function toggleCategoryMenu(){
    categoryMenu.classList.toggle("hidden")
}

categoryMenuBtn.addEventListener("click",toggleCategoryMenu)