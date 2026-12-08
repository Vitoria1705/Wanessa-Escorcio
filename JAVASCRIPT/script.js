const btn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");

btn.addEventListener("click", () => {
    btn.setAttribute("aria-expanded", menu.classList.toggle("aberto"));
});

menu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
        menu.classList.remove("aberto");
        btn.setAttribute("aria-expanded", "false");
    }
});

document.getElementById("ano").textContent = new Date().getFullYear();