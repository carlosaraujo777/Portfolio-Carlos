// Menu mobile simples
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// Revela cartões e itens suavemente ao rolar a página
const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document
  .querySelectorAll(".project-card, .skill-group, .timeline-item")
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(16px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    observer.observe(el);
  });
  // Efeito de luz seguindo o mouse + parallax sutil no Hero
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;

if (!prefersReducedMotion && !isTouchDevice) {
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 3;
  let ticking = false;

  const updateEffects = () => {
    const root = document.documentElement;
    root.style.setProperty("--mouse-x", `${targetX}px`);
    root.style.setProperty("--mouse-y", `${targetY}px`);

    // Parallax leve no Hero (máx. ~10px para cada lado)
    const offsetX = (targetX / window.innerWidth - 0.5) * 18;
    const offsetY = (targetY / window.innerHeight - 0.5) * 18;
    root.style.setProperty("--parallax-x", `${offsetX.toFixed(1)}px`);
    root.style.setProperty("--parallax-y", `${offsetY.toFixed(1)}px`);

    ticking = false;
  };

  window.addEventListener(
    "mousemove",
    (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!ticking) {
        window.requestAnimationFrame(updateEffects);
        ticking = true;
      }
    },
    { passive: true }
  );
}
// Barra de progresso de rolagem (HUD)
const scrollHudBar = document.getElementById("scrollHudBar");

if (scrollHudBar) {
  const updateScrollHud = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollHudBar.style.width = `${progress.toFixed(2)}%`;
  };

  window.addEventListener("scroll", updateScrollHud, { passive: true });
  window.addEventListener("resize", updateScrollHud, { passive: true });
  updateScrollHud();
}