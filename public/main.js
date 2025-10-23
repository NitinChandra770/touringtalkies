window.onload = function () {
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");
  const menuBtnIcon = menuBtn?.querySelector("i");

  const currentDate = new Date().toISOString().split("T")[0];

  if (
    window.location.pathname === "/" ||
    window.location.pathname === "/index.html"
  ) {
    const lastShownDate = localStorage.getItem("popupShownDate");
    // console.log("lastShownDate value is", lastShownDate);
    // console.log("currentDate value is", currentDate);

    if (lastShownDate !== currentDate) {
      openPopup();
      localStorage.setItem("popupShownDate", currentDate);
    }
  }

  // ✅ only attach if elements exist
  if (menuBtn && navLinks && menuBtnIcon) {
    menuBtn.addEventListener("click", (e) => {
      navLinks.classList.toggle("open");
      const isOpen = navLinks.classList.contains("open");
      menuBtnIcon.setAttribute(
        "class",
        isOpen ? "ri-close-line" : "ri-menu-line"
      );
    });

    navLinks.addEventListener("click", (e) => {
      navLinks.classList.remove("open");
      menuBtnIcon.setAttribute("class", "ri-menu-line");
    });
  }

  // ScrollReveal animations (safe to run always)
  const scrollRevealOption = {
    origin: "bottom",
    distance: "50px",
    duration: 1000,
  };

  if (typeof ScrollReveal !== "undefined") {
    ScrollReveal().reveal(".header__image img", {
      ...scrollRevealOption,
      origin: "right",
    });
    ScrollReveal().reveal(".header__content h1", {
      ...scrollRevealOption,
      delay: 500,
    });
    ScrollReveal().reveal(".header__content h2", {
      ...scrollRevealOption,
      delay: 1000,
    });
    ScrollReveal().reveal(".header__content p", {
      ...scrollRevealOption,
      delay: 1500,
    });
    ScrollReveal().reveal(".header__btn", {
      ...scrollRevealOption,
      delay: 2000,
    });
  }

  // ✅ popup functions
  function openPopup() {
    const popup = document.getElementById("popup");
    const video = document.getElementById("popupVideo");
    if (popup && video) {
      popup.style.display = "flex";
      video.play();
    }
  }

  window.closePopup = function () {
    const popup = document.getElementById("popup");
    const video = document.getElementById("popupVideo");
    if (popup && video) {
      video.pause();
      video.currentTime = 0;
      popup.style.display = "none";
    }
  }
};

    window.handleSectionClick = (sectionId, e) => {
    if (window.location.pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }




