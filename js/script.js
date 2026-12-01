(function () {
    "use strict";
    var root = document.documentElement;
    var themeBtn = document.getElementById("theme");
    var menuBtn = document.getElementById("menu");
    var nav = document.getElementById("nav");

    function syncTheme() {
        var light = root.dataset.theme === "light";
        themeBtn.setAttribute("aria-label", light ? "Ativar tema escuro" : "Ativar tema claro");
        themeBtn.querySelector("use").setAttribute("href", light ? "#i-moon" : "#i-sun");
    }

    themeBtn.addEventListener("click", function () {
        root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
        try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
        syncTheme();
    });

    function setMenu(open) {
        nav.classList.toggle("open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
    }

    menuBtn.addEventListener("click", function () {
        setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
        if (e.target.tagName === "A") setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") setMenu(false);
    });

    syncTheme();
})();
