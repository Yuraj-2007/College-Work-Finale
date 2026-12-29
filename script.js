document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");
const enquiryForm = document.getElementById("enquiry-form");
const formMessage = document.getElementById("form-message");

menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

links.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open menu");
    });
});

const setActiveLink = () => {
    const scrollPosition = window.scrollY + 140;
    sections.forEach((section) => {
        if (scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight) {
            links.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${section.id}`);
            });
        }
    });
};

window.addEventListener("scroll", setActiveLink, { passive: true });

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => observer.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("visible"));
}

enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.className = "form-message";

    if (!enquiryForm.checkValidity()) {
        enquiryForm.reportValidity();
        formMessage.textContent = "Please complete all required fields.";
        formMessage.classList.add("error");
        return;
    }

    const name = document.getElementById("name").value.trim();
    formMessage.textContent = `Thank you, ${name}! Your enquiry has been received.`;
    formMessage.classList.add("success");
    enquiryForm.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
