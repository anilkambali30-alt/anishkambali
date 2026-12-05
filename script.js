
/* =========================
   1. MOBILE NAVBAR
========================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.innerHTML = "✕";
    } else {
        menuBtn.innerHTML = "☰";
    }

});

// Close menu after clicking a link

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");
        menuBtn.innerHTML = "☰";

    });

});


/* =========================
   2. TYPING ANIMATION
========================= */

const typingText = document.getElementById("typing");

const programmingLanguages = [
    "C Programming",
    "C++ Programming",
    "Python",
    "Advanced Python",
    "Java",
    "HTML",
    "Power BI"
];

let languageIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentLanguage =
        programmingLanguages[languageIndex];

    if (isDeleting) {

        characterIndex--;

    } else {

        characterIndex++;

    }

    typingText.textContent =
        currentLanguage.substring(0, characterIndex);

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting &&
        characterIndex === currentLanguage.length) {

        speed = 1500;
        isDeleting = true;

    } else if (isDeleting && characterIndex === 0) {

        isDeleting = false;

        languageIndex++;

        if (languageIndex >= programmingLanguages.length) {
            languageIndex = 0;
        }

        speed = 500;
    }

    setTimeout(typeEffect, speed);

}

if (typingText) {
    typeEffect();
}


/* =========================
   3. SCROLL REVEAL
========================= */

const revealElements =
    document.querySelectorAll("section");

const observer = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function (section) {

    observer.observe(section);

});


/* =========================
   4. CURRENT YEAR
========================= */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}
