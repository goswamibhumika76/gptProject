/* =========================================================
   NOVA STUDIO — SCRIPT
   1. Sticky nav background on scroll
   2. Mobile hamburger menu
   3. Smooth scroll for in-page links
   4. Scroll-reveal animations (IntersectionObserver)
   5. Animated statistics counter
   6. Contact form validation + demo submit
   7. Footer year
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- 1. Sticky nav background ---------- */
  const navbar = document.getElementById("navbar");

  const updateNavbar = () => {
    if (window.scrollY > 24) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };

  updateNavbar();
  window.addEventListener("scroll", updateNavbar, { passive: true });

  /* ---------- 2. Mobile hamburger menu ---------- */
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  const closeMobileMenu = () => {
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Open menu");
    mobileMenu.classList.remove("open");
  };

  hamburger.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    hamburger.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  document.querySelectorAll(".mobile-link, .mobile-cta").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  /* ---------- 3. Smooth scroll for in-page links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  /* ---------- 4. Scroll-reveal animations ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Slight stagger for grouped elements
            const delay = entry.target.dataset.revealDelay || 0;
            setTimeout(() => entry.target.classList.add("in-view"), delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback: reveal everything immediately
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------- 5. Animated statistics counter ---------- */
  const statNumbers = document.querySelectorAll(".stat-number");

  const animateCount = (el) => {
    const target = parseInt(el.dataset.target, 10) || 0;
    const suffix = el.dataset.suffix || "";
    const duration = 1400;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const value = Math.round(eased * target);
      el.textContent = value + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window && statNumbers.length) {
    const statObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );

    statNumbers.forEach((el) => statObserver.observe(el));
  } else {
    statNumbers.forEach((el) => {
      el.textContent = (el.dataset.target || "0") + (el.dataset.suffix || "");
    });
  }

  /* ---------- 6. Contact form validation ---------- */
  const form = document.getElementById("contactForm");
  const successBox = document.getElementById("formSuccess");

  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("nameError"),
      validate: (value) => (value.trim().length < 2 ? "Please enter your full name." : ""),
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("emailError"),
      validate: (value) => {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(value.trim()) ? "" : "Please enter a valid email address.";
      },
    },
    budget: {
      input: document.getElementById("budget"),
      error: document.getElementById("budgetError"),
      validate: (value) => (value ? "" : "Please select a project budget."),
    },
    details: {
      input: document.getElementById("details"),
      error: document.getElementById("detailsError"),
      validate: (value) => (value.trim().length < 10 ? "Please share a few more details (10+ characters)." : ""),
    },
  };

  const validateField = (key) => {
    const field = fields[key];
    const message = field.validate(field.input.value);
    const group = field.input.closest(".form-group");

    field.error.textContent = message;
    group.classList.toggle("invalid", Boolean(message));

    return !message;
  };

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    const eventType = field.input.tagName === "SELECT" ? "change" : "input";
    field.input.addEventListener(eventType, () => validateField(key));
    field.input.addEventListener("blur", () => validateField(key));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;
    Object.keys(fields).forEach((key) => {
      if (!validateField(key)) isValid = false;
    });

    if (!isValid) {
      const firstInvalid = form.querySelector(".form-group.invalid input, .form-group.invalid select, .form-group.invalid textarea");
      if (firstInvalid) firstInvalid.focus();
      successBox.hidden = true;
      return;
    }

    // No real backend — simulate a successful submission.
    successBox.hidden = false;
    form.reset();
    Object.keys(fields).forEach((key) => {
      fields[key].error.textContent = "";
      fields[key].input.closest(".form-group").classList.remove("invalid");
    });

    successBox.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  /* ---------- 7. Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});