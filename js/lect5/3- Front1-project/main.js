const upBtnEl = document.querySelector(".upBtn");
const headerEl = document.querySelector("header");
const menuBtnEl = document.querySelector(".menuBtn");
const menuListEl = document.querySelector(".menuListSm");

menuBtnEl.onclick = _ => {
    menuListEl.classList.toggle("show")
    // if (menuListEl.classList.contains('show')) {
    //     menuListEl.classList.remove("show")

    // } else {
    //     menuListEl.classList.add("show")

    // }
}
window.onscroll = _ => {
    if (scrollY > 200) {
        upBtnEl.classList.add("show")
        headerEl.classList.add('scroll')
    } else {
        upBtnEl.classList.remove("show")
        headerEl.classList.remove('scroll')
    }
}

