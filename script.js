const root = document.documentElement;
const themeButtons = [...document.querySelectorAll("[data-theme-set]")];
const themeColor = document.querySelector('meta[name="theme-color"]');
const header = document.querySelector("[data-header]");
const navLinks = [...document.querySelectorAll(".nav a")];
const sections = ["stories", "made", "hello"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const themeColors = {
  night: "#0c0b09",
  paper: "#f3eee6",
  volt: "#070807",
};

function applyTheme(theme) {
  const next = themeColors[theme] ? theme : "night";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch (err) {
    /* storage can be blocked */
  }
  themeColor?.setAttribute("content", themeColors[next]);
  themeButtons.forEach((button) => {
    button.setAttribute("aria-checked", String(button.dataset.themeSet === next));
  });
}

themeButtons.forEach((button) => {
  button.addEventListener("click", () => applyTheme(button.dataset.themeSet));
});

applyTheme(root.dataset.theme);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 8);
  const mark = window.scrollY + 140;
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
