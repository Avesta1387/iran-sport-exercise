const tabs=document.getElementById("tabs")
const tabLinks=document.getElementsByClassName("tablinks")
const tabContent=document.getElementsByClassName("tabcontent")

function openTab(evt,tab){
    for (let i=0;i<tabContent.length;i++){
        tabContent[i].classList.add("hidden")
        tabContent[i].classList.remove("flex")
    }
    for (let i=0;i<tabLinks.length;i++){
        tabLinks[i].classList.remove("bg-primary-4")
    }

    const selectedTab=document.getElementById(tab)
    selectedTab.classList.remove("hidden");
    selectedTab.classList.add("flex");
    evt.currentTarget.classList.add("bg-primary-4")
} 

document.getElementById("default-tab").click()