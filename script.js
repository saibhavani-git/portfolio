const cursor = document.querySelector(".cursor");
const orb = document.querySelector(".orb");
const progress = document.querySelector(".progress");
const navLinks = [...document.querySelectorAll(".nav a")];
const sections = [...document.querySelectorAll("section[id]")];

document.querySelectorAll("a, button, .made, .chips li").forEach((el) => {
  el.addEventListener("mouseenter", () => cursor.classList.add("hot"));
  el.addEventListener("mouseleave", () => cursor.classList.remove("hot"));
});

window.addEventListener("pointermove", (event) => {
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
  orb.style.left = `${event.clientX}px`;
  orb.style.top = `${event.clientY}px`;
});

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("in");
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

document.querySelectorAll("[data-card]").forEach((card) => {
  card.addEventListener("click", () => {
    const open = card.classList.contains("open");
    document.querySelectorAll("[data-card]").forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".open-hint").textContent = "Read more";
    });
    if (!open) {
      card.classList.add("open");
      card.querySelector(".open-hint").textContent = "Show less";
    }
  });
});

function onScroll() {
  const scrolled = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${height ? (scrolled / height) * 100 : 0}%`;

  let current = sections[0]?.id;
  sections.forEach((section) => {
    if (scrolled >= section.offsetTop - 180) current = section.id;
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
