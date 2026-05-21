document.addEventListener("DOMContentLoaded", () => {
  // Toggle menu
  const menuToggle = document.getElementById("mobile-menu");
  const navMenu = document.querySelector(".nav-links");

  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  // Dynamic type animation
  const words = [
    "Scalable Backend Systems.",
    "Intuitive Web Experiences.",
    "Robust APIs.",
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingDelay = 100;
  const erasingDelay = 50;
  const newWordDelay = 2000;
  const typingTextTarget = document.getElementById("typing-text");

  function typeEffect() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      charIndex--;
      typingTextTarget.textContent = currentWord.substring(0, charIndex);
    } else {
      charIndex++;
      typingTextTarget.textContent = currentWord.substring(0, charIndex);
    }

    let typeSeed = isDeleting ? erasingDelay : typingDelay;

    if (!isDeleting && charIndex === currentWord.length) {
      typeSeed = newWordDelay;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSeed = 500;
    }

    setTimeout(typeEffect, typeSeed);
  }

  if (typingTextTarget) {
    setTimeout(typeEffect, newWordDelay);
  }

  // --- 3. Dynamic Navigation Active Tracking ---
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    let currentSectionId = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - sectionHeight / 3) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(currentSectionId)) {
        link.classList.add("active");
      }
    });
  });

  // --- 4. Interactive Form Handling (Prevention Mock) ---
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Standard client-side visual validation notification mockup
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;

      submitBtn.textContent = "Message Dispatched Successfully!";
      submitBtn.style.backgroundColor = "#22C55E"; // Success Emerald green
      submitBtn.style.color = "#FFF";

      contactForm.reset();

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.backgroundColor = "";
        submitBtn.style.color = "";
      }, 4000);
    });
  }
});
