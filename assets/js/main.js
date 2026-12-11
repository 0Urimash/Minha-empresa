"use strict";

document.documentElement.classList.add("js");

document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
});

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(contactForm);
        const message = [
            "Olá! Gostaria de conversar sobre um projeto.",
            "",
            `Nome: ${formData.get("nome")}`,
            `E-mail: ${formData.get("email")}`,
            `Assunto: ${formData.get("assunto")}`,
            `Mensagem: ${formData.get("mensagem")}`,
        ].join("\n");
        const whatsappUrl = `https://wa.me/5532988254424?text=${encodeURIComponent(message)}`;
        const whatsappWindow = window.open(whatsappUrl, "_blank");

        if (whatsappWindow) {
            whatsappWindow.opener = null;
        } else {
            window.location.assign(whatsappUrl);
        }
    });
}

const revealElements = document.querySelectorAll(
    ".section-shell, .feature-card, .info-card, .stat-box, .card, .accordion-item"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealElements.forEach((element) => {
        element.setAttribute("data-reveal", "");
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
}
