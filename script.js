document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const navLinksContainer = document.getElementById("nav-links");
  const navLinks = document.querySelectorAll(".nav-link");
  const indicator = document.getElementById("nav-indicator");
  const sections = document.querySelectorAll("section");
  const mobileToggle = document.getElementById("mobile-toggle");

  // 1. Move the sliding pill indicator to a target link
  function moveIndicator(targetLink) {
    if (!targetLink || window.innerWidth <= 768) return;
    
    const linkRect = targetLink.getBoundingClientRect();
    const containerRect = navLinksContainer.getBoundingClientRect();

    indicator.style.width = `${linkRect.width}px`;
    indicator.style.left = `${linkRect.left - containerRect.left}px`;
  }

  // Initialize indicator on the default active link
  const initialActive = document.querySelector(".nav-link.active");
  moveIndicator(initialActive);

  // Hover effects for the sliding pill
  navLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => moveIndicator(link));
    
    // Close mobile menu on click
    link.addEventListener("click", () => {
      navLinksContainer.classList.remove("open");
    });
  });

  // Snap back to the active section link when mouse leaves the nav
  navLinksContainer.addEventListener("mouseleave", () => {
    const currentActive = document.querySelector(".nav-link.active");
    moveIndicator(currentActive);
  });

  // Recalculate pill position on window resize
  window.addEventListener("resize", () => {
    const currentActive = document.querySelector(".nav-link.active");
    moveIndicator(currentActive);
  });

  // 2. Smart Auto-Hide & Scroll-Spy Logic
  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    // Add background shadow after scrolling 20px
    if (currentScrollY > 20) {
      navbar.classList.add("nav-scrolled");
    } else {
      navbar.classList.remove("nav-scrolled");
    }

    // Hide navbar on scroll down, show on scroll up
    if (currentScrollY > lastScrollY && currentScrollY > 150) {
      navbar.classList.add("nav-hidden");
      navLinksContainer.classList.remove("open"); // close mobile menu if open
    } else {
      navbar.classList.remove("nav-hidden");
    }
    lastScrollY = currentScrollY;

    // Scroll Spy: Highlight active link based on scroll position
    let currentSectionId = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 200;
      if (currentScrollY >= sectionTop) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSectionId}`) {
        link.classList.add("active");
        // Only move indicator automatically if user isn't hovering over the nav
        if (!navLinksContainer.matches(":hover")) {
          moveIndicator(link);
        }
      }
    });
  });

  // 3. Mobile Hamburger Menu Toggle
  mobileToggle.addEventListener("click", () => {
    navLinksContainer.classList.toggle("open");
  });
});