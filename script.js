
// CmdTech — remplace la valeur vide par ton numéro WhatsApp professionnel.
// Format international sans +, espace ni tiret.
// Exemple de format : 2217XXXXXXXX.
const CMDTECH_WHATSAPP = "221788799732";
const CMDTECH_EMAIL = "cheikhmouhameddiop55@gmail.com";

// MENU MOBILE
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Fermer le menu" : "Ouvrir le menu"
    );
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Ouvrir le menu");
    });
  });
}

// SELECTION AUTOMATIQUE DU SERVICE
document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const serviceField = document.querySelector("#service");

    if (serviceField) {
      serviceField.value = link.dataset.service;
    }
  });
});

// FORMULAIRE WHATSAPP
const contactForm = document.querySelector("#contactForm");
const formNote = document.querySelector("#formNote");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const phone = CMDTECH_WHATSAPP.replace(/\D/g, "");

    if (!phone) {
      formNote.textContent =
        "Le numéro WhatsApp de CmdTech n'est pas encore configuré. Ajoute-le dans script.js.";

      formNote.classList.add("error");
      return;
    }

    const data = new FormData(contactForm);

    const message = [
      "Bonjour CmdTech, je souhaite vous contacter.",
      `Nom : ${data.get("name")}`,
      `E-mail : ${data.get("email")}`,
      `Service : ${data.get("service")}`,
      `Message : ${data.get("message")}`
    ].join("\n");

    const url =
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    const newWindow = window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );

    if (!newWindow) {
      window.location.href = url;
    }

    formNote.textContent =
      "Votre message est préparé dans WhatsApp. Vérifiez-le puis appuyez sur Envoyer.";

    formNote.classList.remove("error");
  });
}

// ANNEE AUTOMATIQUE
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// ANIMATION AU DEFILEMENT
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// NAVIGATION ACTIVE
const sections = document.querySelectorAll("main section[id]");

const sectionObserver =
  "IntersectionObserver" in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            document.querySelectorAll(".nav-link").forEach(link => {
              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${entry.target.id}`
              );
            });
          }
        });
      }, { rootMargin: "-35% 0px -55% 0px" })
    : null;

if (sectionObserver) {
  sections.forEach(section => sectionObserver.observe(section));
}
