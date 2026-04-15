function toggleTheme() {
    document.body.classList.toggle("light-theme");
    const icon = document.querySelector(".theme-toggle i");
    if (document.body.classList.contains("light-theme")) {
        icon.className = "fas fa-sun";
    } else {
        icon.className = "fas fa-moon";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector(".carousel-track");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    let index = 0;

    nextBtn.addEventListener("click", () => {
        if (index < track.children.length - 1) {
            index++;
            track.style.transform = `translateX(-${index * 100}%)`;
        }
    });

    prevBtn.addEventListener("click", () => {
        if (index > 0) {
            index--;
            track.style.transform = `translateX(-${index * 100}%)`;
        }
    });
});
