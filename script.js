
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

const navLinks = document.querySelectorAll(".nav-link");

// MOBILE MENU

menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    overlay.classList.toggle("show");
});

function closeMenu() {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
}

overlay.addEventListener("click", closeMenu);

navLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
});


// ACTIVE NAVIGATION SECTION

const sections = document.querySelectorAll(
    "main section[id], footer[id]"
);

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    "#" + entry.target.id
                ) {
                    link.classList.add("active");
                }

            });

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});

sections.forEach(section => {
    observer.observe(section);
});


// CLOSE MENU WHEN RESIZING TO DESKTOP

window.addEventListener("resize", () => {

    if (window.innerWidth > 760) {
        closeMenu();
    }

});
