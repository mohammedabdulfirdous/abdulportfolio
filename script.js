/* =========================
   1. MOBILE SIDEBAR MENU
========================= */

const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");
const navLinks = document.querySelectorAll(".nav-link");


menuToggle.addEventListener("click", function () {

    const isOpen = sidebar.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


/* CLOSE MENU AFTER CLICKING A LINK */

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        sidebar.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation");

        menuToggle.textContent = "☰";

    });

});


/* CLOSE MOBILE MENU WHEN CLICKING OUTSIDE */

document.addEventListener("click", function (event) {

    if (
        window.innerWidth <= 760 &&
        sidebar.classList.contains("open") &&
        !sidebar.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        sidebar.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    }

});


/* =========================
   2. ACTIVE NAVIGATION LINK
========================= */

const sections = document.querySelectorAll("main section[id]");


function updateActiveLink() {

    let currentSection = "home";

    sections.forEach(function (section) {

        if (window.scrollY >= section.offsetTop - 180) {

            currentSection = section.id;

        }

    });


    navLinks.forEach(function (link) {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );

    });

}


window.addEventListener("scroll", updateActiveLink);

window.addEventListener("load", updateActiveLink);


/* =========================
   3. BACK TO TOP BUTTON
========================= */

const backToTop = document.getElementById("back-to-top");


window.addEventListener("scroll", function () {

    backToTop.classList.toggle(
        "show",
        window.scrollY > 300
    );

});


backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================
   4. SCROLL REVEAL ANIMATION
========================= */

const revealElements = document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.08
        }
    );


    revealElements.forEach(function (element) {

        observer.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("visible");

    });

}


/* =========================
   5. CONTACT FORM VALIDATION
========================= */

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    if (!name || !email || !message) {

        formStatus.textContent = "Please fill in all fields.";

        return;

    }


    formStatus.textContent =
        "Your details are valid! Connect a backend or email service to send this message.";

});


/* =========================
   6. AUTOMATIC COPYRIGHT YEAR
========================= */

document.getElementById("year").textContent =
    new Date().getFullYear();