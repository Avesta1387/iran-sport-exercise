const colorBtn=document.getElementsByClassName("color-box")
const menuBtn=document.getElementById("menu-btn");
const menu=document.getElementById("menu");
const size=document.getElementById("size-selected");
const toggleShow=document.getElementById("show-btn")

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