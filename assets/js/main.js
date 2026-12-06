/*
    Easy Digital 
    Site v.3.2.1
    Novembro 2026
*/

/*==================== MENU SHOW AND HIDDEN ====================*/
const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close");

/*===== MENU SHOW =====*/
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}

/*===== MENU HIDDEN =====*/
if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll(".nav__link");

function linkAction() {
  const navMenu = document.getElementById("nav-menu");
  navMenu.classList.remove("show-menu");
}
navLink.forEach((n) => n.addEventListener("click", linkAction));

/*==================== ACCORDION SKILLS ====================*/
const skillsContent = document.getElementsByClassName("skills__content"),
  skillsHeader = document.querySelectorAll(".skills__header");

function toggleSkills() {
  let itemClass = this.parentNode.className;

  for (let i = 0; i < skillsContent.length; i++) {
    skillsContent[i].className = "skills__content skills__close";
  }
  if (itemClass === "skills__content skills__close") {
    this.parentNode.className = "skills__content skills__open";
  }
}

skillsHeader.forEach((el) => {
  el.addEventListener("click", toggleSkills);
});

/*==================== QUALIFICATION TABS ====================*/
const tabs = document.querySelectorAll("[data-target]"),
  tabContents = document.querySelectorAll("[data-content]");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetQuery = tab.dataset.target;
    if (!targetQuery) return;
    const target = document.querySelector(targetQuery);

    if (target) {
      tabContents.forEach((tabContent) => {
        tabContent.classList.remove("qualification__active");
      });
      target.classList.add("qualification__active");

      tabs.forEach((t) => {
        t.classList.remove("qualification__active");
      });
      tab.classList.add("qualification__active");
    }
  });
});

/*==================== PORTFOLIO SWIPER ====================*/
if (document.querySelector(".portfolio__container")) {
  new Swiper(".portfolio__container", {
    cssMode: true,
    loop: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });
}

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll("section[id]");

function scrollActive() {
  const scrollY = window.scrollY;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 50;
    const sectionId = current.getAttribute("id");
    const navLinkEl = document.querySelector(
      ".nav__menu a[href*=" + sectionId + "]",
    );

    if (navLinkEl) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinkEl.classList.add("active-link");
      } else {
        navLinkEl.classList.remove("active-link");
      }
    }
  });
}
window.addEventListener("scroll", scrollActive);

/*==================== CHANGE BACKGROUND HEADER ====================*/
function scrollHeader() {
  const nav = document.getElementById("header");
  if (nav) {
    if (window.scrollY >= 80) nav.classList.add("scroll-header");
    else nav.classList.remove("scroll-header");
  }
}
window.addEventListener("scroll", scrollHeader);

/*==================== SHOW SCROLL UP ====================*/
function scrollUp() {
  const scrollUpBtn = document.getElementById("scroll-up");
  if (scrollUpBtn) {
    if (window.scrollY >= 560) scrollUpBtn.classList.add("show-scroll");
    else scrollUpBtn.classList.remove("show-scroll");
  }
}
window.addEventListener("scroll", scrollUp);

/*==================== DARK LIGHT THEME ====================*/
const themeButton = document.getElementById("theme-button");
const darkTheme = "dark-theme";
const iconTheme = "uil-sun";

const storageGet = (key) => {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    return null;
  }
};
const storageSet = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch (e) {}
};

const selectedTheme = storageGet("selected-theme");
const selectedIcon = storageGet("selected-icon");

const getCurrentTheme = () =>
  document.body.classList.contains(darkTheme) ? "dark" : "light";
const getCurrentIcon = () =>
  themeButton && themeButton.classList.contains(iconTheme)
    ? "uil-moon"
    : "uil-sun";

if (selectedTheme) {
  document.body.classList[selectedTheme === "dark" ? "add" : "remove"](
    darkTheme,
  );
  if (themeButton && selectedIcon) {
    themeButton.classList[selectedIcon === "uil-moon" ? "add" : "remove"](
      iconTheme,
    );
  }
}

if (themeButton) {
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle(darkTheme);
    themeButton.classList.toggle(iconTheme);
    storageSet("selected-theme", getCurrentTheme());
    storageSet("selected-icon", getCurrentIcon());
  });
}

/*==================== MÁSCARA DE CAMPOS / FORMULÁRIOS ====================*/
if (typeof $ !== "undefined") {
  $(document).ready(function () {
    const campoTelefone = $("#user_phone");

    if (campoTelefone.length && $.fn.mask) {
      // Fixo: (00) 0000-0000 | Celular: (00) 00000-0000
      const mascaraTelefone = function (val) {
        return val.replace(/\D/g, "").length > 10
          ? "(00) 00000-0000"
          : "(00) 0000-00009";
      };

      campoTelefone.mask(mascaraTelefone, {
        onKeyPress: function (val, e, field, options) {
          field.mask(mascaraTelefone.apply({}, arguments), options);
        },
      });
    }
  });
}

/*==================== VALIDAR E ENVIAR E-MAIL ====================*/
const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return regex.test(email);
};

const emailForm = document.querySelector("#contact-form");
if (emailForm) {
  const emailInput = document.querySelector("#user_email");
  const contactMessage = document.getElementById("contact-message");
  const submitButton = emailForm.querySelector('button[type="submit"]');

  const showMessage = (text, color, ms) => {
    if (!contactMessage) return;
    contactMessage.textContent = text;
    contactMessage.style.color = color;
    setTimeout(() => {
      contactMessage.textContent = "";
    }, ms);
  };

  emailForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!emailInput) return;

    if (!validateEmail(emailInput.value.trim())) {
      showMessage("Formato de e-mail inválido ❌", "#cd5c5c", 5000);
      return;
    }

    if (typeof emailjs === "undefined") {
      showMessage("Erro ao enviar ❌ Tente o WhatsApp.", "#cd5c5c", 8000);
      return;
    }

    if (submitButton) submitButton.disabled = true;

    emailjs
      .sendForm(
        "service_4l9jo6q",
        "template_fia6p1r",
        "#contact-form",
        "5jrs-CXFsaJQYjBvT",
      )
      .then(() => {
        showMessage("Mensagem enviada com sucesso ✅", "#006400", 5000);
        emailForm.reset();
      })
      .catch(() => {
        showMessage("Erro ao enviar ❌ Tente o WhatsApp.", "#cd5c5c", 8000);
      })
      .finally(() => {
        if (submitButton) submitButton.disabled = false;
      });
  });
}

/*==================== SCROLL REVEAL ====================*/
if (
  typeof ScrollReveal !== "undefined" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  // Animação mais ágil: aparece em 1 segundo e sem espera inicial
  ScrollReveal({
    distance: "40px",
    duration: 1000,
    delay: 0,
  });

  ScrollReveal().reveal(".home__data", { origin: "left" });
  ScrollReveal().reveal(".home__img", { origin: "right" });
  ScrollReveal().reveal(
    ".section__title, .section__subtitle, .about, .service-box, .qualification__container, .skills__content, .form, .project, .local, .portfolio, .footer",
    { origin: "top" },
  );
}

/*==================== SCROLL IT ====================*/
if (typeof $ !== "undefined") {
  $(function () {
    if (typeof $.scrollIt === "function") {
      $.scrollIt();
    }
  });
}
