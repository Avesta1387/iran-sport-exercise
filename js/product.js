const colorBtn=document.getElementsByClassName("color-box")
const menuBtn=document.getElementById("menu-btn");
const menu=document.getElementById("menu");
const size=document.getElementById("size-selected");
const toggleShow=document.getElementById("show-btn");
const images=document.getElementsByClassName("product-images");
const dots=document.getElementsByClassName("demo")

function selectColor(evt,color){
    for (let i=0;i<colorBtn.length;i++){
        colorBtn[i].classList.add("hidden")
    }

    const selectedColor=document.getElementById(color);

    evt.currentTarget.querySelector(".color-box").classList.remove("hidden")
}

document.querySelector(".default-color").click()

function openMenu(){
    menu.classList.remove("hidden")
    menu.classList.add("flex")
}

menuBtn.addEventListener("click",openMenu)

function selectValue(evt,value){
    menu.classList.remove("flex")
    menu.classList.add("hidden")

    size.textContent=value
}

document.getElementById("default-size").click()

let slideIndex=1;


function showSlide(n){
    if (n>images.length){slideIndex=1}
    if(n<1){slideIndex=images.length}
    for (let i=0;i<images.length;i++){
        images[i].classList.add("hidden")
        images[i].classList.remove("block")
    }

    for (let i=0;i<dots.length;i++){
        dots[i].classList.remove("hidden")
        dots[i].classList.add("block")
    }

    images[slideIndex-1].classList.remove("hidden")
    images[slideIndex-1].classList.add("block")
    dots[slideIndex-1].classList.remove("block")
    dots[slideIndex-1].classList.add("hidden")
}

function currentSlide(n){
    showSlide(slideIndex=n)
}