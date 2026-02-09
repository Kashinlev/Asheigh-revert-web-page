// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close nav when clicking a link (on mobile)
  nav.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.tagName === "A") {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Smooth scroll with small offset for sticky header (for browsers that ignore CSS smooth scrolling)
const header = document.querySelector(".site-header");
const headerHeight = header instanceof HTMLElement ? header.offsetHeight : 0;

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const link =
    target.closest("a[href^='#']") ||
    (target.tagName === "A" && target.getAttribute("href")?.startsWith("#")
      ? target
      : null);

  if (!link) return;

  const href = link.getAttribute("href");
  if (!href || href === "#" || href === "#top") return;

  const section = document.querySelector(href);
  if (!section) return;

  event.preventDefault();
  const rect = section.getBoundingClientRect();
  const offset = window.pageYOffset + rect.top - (headerHeight + 12);

  window.scrollTo({
    top: offset,
    behavior: "smooth",
  });
});

// Simple fake form submission (waitlist)
const form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const emailInput = form.querySelector("input[type='email']");
    const successMsg = form.querySelector(".form-success");

    if (!(emailInput instanceof HTMLInputElement) || !successMsg) return;

    if (!emailInput.value || !emailInput.checkValidity()) {
      emailInput.focus();
      return;
    }

    successMsg.hidden = false;
    form.classList.add("submitted");
  });
}

// Set copyright year
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}
