
const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    const darkModeEnabled = document.body.classList.contains("dark-mode");

    if (darkModeEnabled) {
        themeButton.textContent = "Light Mode";
        themeButton.setAttribute("aria-pressed", "true");
    } else {
        themeButton.textContent = "Dark Mode";
        themeButton.setAttribute("aria-pressed", "false");
    }
});


const contactForm = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = emailInput.value.trim();

    if (email === "") {
        emailError.textContent = "Email is required!";
        emailInput.setAttribute("aria-invalid", "true");
    } else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address!";
        emailInput.setAttribute("aria-invalid", "true");
    } else {
        emailError.textContent = "";
        emailInput.removeAttribute("aria-invalid");

        alert("Your form has been submitted successfully!");

        contactForm.reset();
    }
});


emailInput.addEventListener("input", function () {
    emailError.textContent = "";
    emailInput.removeAttribute("aria-invalid");
});


const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }
});


backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
