const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const message = document.getElementById("message").value.trim();

    // ==========================
    // Name Validation
    // ==========================

    if (name === "") {
        alert("Name is required.");
        return;
    }
    if (name.length < 3) {
        alert("Name must be at least 3 characters.");
        return;
    }

    // ==========================
    // Email Validation
    // ==========================

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        alert("Email is required.");
        return;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }


    // ==========================
    // Phone Validation
    // ==========================

    const phonePattern = /^[0-9]{10}$/;

    if (phone === "") {
        alert("Phone number is required.");
        return;
    }

    if (!phonePattern.test(phone)) {
        alert("Phone number must contain exactly 10 digits.");
        return;
    }

    // ==========================
    // Message Validation
    // ==========================

    if (message === "") {
        alert("Message is required.");
        return;
    }

    if (message.length < 20) {
        alert("Message must be at least 20 characters.");
        return;
    }

    // ==========================
    // Success
    // ==========================

    alert("Form Submitted Successfully!");
    form.reset();
});

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if(window.scrollY > 50){

        navbar.classList.add("shadow");

    }else{

        navbar.classList.remove("shadow");

    }

});




// ==========================
// Scroll To Top Button
// ==========================

const scrollBtn = document.getElementById("scrollBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        scrollBtn.style.display = "block";

    } else {

        scrollBtn.style.display = "none";

    }

});

scrollBtn.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ==========================
// Active Navbar
// ==========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar .nav-link");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});

// ==========================
// Close Navbar on Mobile
// ==========================

const navItems = document.querySelectorAll(".nav-link");
const navbarCollapse = document.querySelector(".navbar-collapse");

navItems.forEach(link => {

    link.addEventListener("click", () => {

        if(navbarCollapse.classList.contains("show")){

            new bootstrap.Collapse(navbarCollapse).hide();

        }

    });

});