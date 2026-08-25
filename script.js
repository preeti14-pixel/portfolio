// ======================================
// PORTFOLIO JAVASCRIPT
// ======================================

console.log("Welcome to Preeti's Portfolio!");

// ======================================
// SCROLL ANIMATION
// ======================================

const elements = document.querySelectorAll(
  ".about-section, .projects-section, .stats-section, .bottom-section",
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  elements.forEach(function (element) {
    element.classList.add("hidden");

    observer.observe(element);
  });
}

// ======================================
// NAVBAR SHADOW ON SCROLL
// ======================================

const navbar = document.querySelector(".navbar");

if (navbar) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = "0 15px 40px rgba(50, 30, 120, 0.18)";
    } else {
      navbar.style.boxShadow = "0 10px 30px rgba(45, 20, 100, 0.12)";
    }
  });
}

// ======================================
// ACTIVE NAVIGATION LINK
// ======================================

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(".nav-links a");

if (sections.length > 0 && navLinks.length > 0) {
  window.addEventListener("scroll", function () {
    let currentSection = "";

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 150;

      const sectionHeight = section.offsetHeight;

      if (
        window.scrollY >= sectionTop &&
        window.scrollY < sectionTop + sectionHeight
      ) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.style.color = "";

      if (link.getAttribute("href") === "#" + currentSection) {
        link.style.color = "#e8338a";
      }
    });
  });
}

// ======================================
// TOP BUTTON
// ======================================

const topButton = document.querySelector(".top-btn");

if (topButton) {
  topButton.addEventListener("click", function () {
    window.scrollTo({
      top: 0,

      behavior: "smooth",
    });
  });
}

// ======================================
// RESUME BUTTON
// ======================================

const resumeButton = document.querySelector(".resume-btn");

if (resumeButton) {
  resumeButton.addEventListener("click", function () {
    console.log("Opening Preeti's Resume...");
  });
}
