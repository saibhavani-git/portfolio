const header = document.querySelector("[data-header]");
const navLinks = [...document.querySelectorAll(".nav a")];
const sections = ["work", "projects", "about", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 8);

  const mark = window.scrollY + 120;
  let current = "";
  sections.forEach((section) => {
    if (mark >= section.offsetTop) current = section.id;
  });

  navLinks.forEach((link) => {
    const on = link.getAttribute("href") === `#${current}`;
    if (on) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
