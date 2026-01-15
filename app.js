document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".navbar .nav-link");
  const navbar = document.querySelector(".navbar");
  const navbarCollapse = document.querySelector(".navbar-collapse");

  // dynamic offset
  function getNavOffset() {
    return navbar.offsetHeight + 100; // adjusted for preferred positioning
  }

  // adjust active nav link on scroll
  function updateActiveNav() {
    const scrollPos = window.scrollY + getNavOffset();
    let currentSectionId = null;

    document.querySelectorAll("main[id], section[id]").forEach((section) => {
      if (section.offsetTop <= scrollPos) {
        currentSectionId = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentSectionId}`);
    });
  }

  window.addEventListener("scroll", updateActiveNav);
  window.addEventListener("resize", updateActiveNav);
  updateActiveNav();

  // close hamburger when nav link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  // close hamburger when clicking outside of menu
  document.addEventListener("click", (event) => {
    const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);

    // only run if menu is open
    if (navbarCollapse.classList.contains("show")) {
      // if click is not inside the navbar or hamburger icon
      if (
        !navbarCollapse.contains(event.target) &&
        !document.querySelector(".navbar-toggler").contains(event.target)
      ) {
        bsCollapse.hide();
      }
    }
  });

  // scroll to projects based on selected book
  const books = document.querySelectorAll(".book");

  books.forEach((book) => {
    book.addEventListener("click", () => {
      const targetClass = book.getAttribute("data-target");
      const details = document.querySelector(`.project-category.${targetClass} details`);

      if (!details) return;

      details.open = true;

      const y = details.getBoundingClientRect().top + window.pageYOffset - getNavOffset() + 65; // adjusted for preferred positioning

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    });
  });
});
