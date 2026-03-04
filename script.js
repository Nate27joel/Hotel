const menu = document.getElementById('menu')
const navigation = document.getElementById('navigation')

menu.addEventListener('click', ()=> {
    navigation.classList.toggle('active')
})

const input = document.querySelector(".theme-switcher input");
input.addEventListener("change", (e) => {
    if (e.target.checked) {
        document.body.setAttribute("data-theme", "dark");
    } else {
        document.body.setAttribute("data-theme", "light");
    }
});
