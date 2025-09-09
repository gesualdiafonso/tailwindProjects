const menuMobile = document.getElementById("menu")
const btnClose = docuemnt.getElementById("btn-close")
const btnOpen = docuemtn.getElementById("btn-open")

function openMenu(){
    menuMobile.classList.remove("hidden")
    menuMobile.classList.add("flex")
}

function closeMenu(){
    menuMobile.classList.remove("flex")
    menuMobile.classList.add("hidden")
}