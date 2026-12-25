// 1. Menu mobile com acessibilidade (aria-expanded, links e Esc)
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  const setMenuOpen = (isOpen) => {
    navLinks.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = !navLinks.classList.contains("is-open");
    setMenuOpen(isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
}

// 2. Revela cartões e itens suavemente ao rolar (sem travar o :hover do CSS)
const revealTargets = document.querySelectorAll(
  ".project-card, .skill-group, .timeline-item"
);

if (revealTargets.length > 0) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "";
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealTargets.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(16px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    observer.observe(el);
  });
}

// 3. Luz seguindo o cursor + parallax sutil no Hero
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;
const isTouchDevice = window.matchMedia(
  "(hover: none), (pointer: coarse)"
).matches;

if (!prefersReducedMotion && !isTouchDevice) {
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 3;
  let ticking = false;

  const updateEffects = () => {
    const root = document.documentElement;
    const width = Math.max(window.innerWidth, 1);
    const height = Math.max(window.innerHeight, 1);

    root.style.setProperty("--mouse-x", `${targetX}px`);
    root.style.setProperty("--mouse-y", `${targetY}px`);

    const offsetX = (targetX / width - 0.5) * 18;
    const offsetY = (targetY / height - 0.5) * 18;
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

// 4. Barra de progresso de rolagem (HUD)
const scrollHudBar = document.getElementById("scrollHudBar");

if (scrollHudBar) {
  let hudTicking = false;

  const updateScrollHud = () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const rawProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    const progress = Math.min(100, Math.max(0, rawProgress));

    scrollHudBar.style.width = `${progress.toFixed(2)}%`;
    hudTicking = false;
  };

  const requestHudUpdate = () => {
    if (!hudTicking) {
      window.requestAnimationFrame(updateScrollHud);
      hudTicking = true;
    }
  };

  window.addEventListener("scroll", requestHudUpdate, { passive: true });
  window.addEventListener("resize", requestHudUpdate, { passive: true });
  updateScrollHud();
}
// 5. Filtros interativos por categoria nos projetos
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const projectCards = Array.from(document.querySelectorAll(".project-card"));
const projectsGrid = document.querySelector(".projects-grid");

if (filterButtons.length > 0 && projectCards.length > 0 && projectsGrid) {
  let emptyState = document.getElementById("projectsEmptyState");

  if (!emptyState) {
    emptyState = document.createElement("p");
    emptyState.id = "projectsEmptyState";
    emptyState.className = "projects-empty";
    emptyState.hidden = true;
    emptyState.textContent = "Nenhum projeto encontrado nessa categoria ainda.";
    projectsGrid.insertAdjacentElement("afterend", emptyState);
  }

  const getCategories = (card) =>
    (card.getAttribute("data-category") || "")
      .toLowerCase()
      .trim()
      .split(/[\s,]+/)
      .filter(Boolean);

  const applyFilter = (filterValue) => {
    const selected = (filterValue || "all").toLowerCase().trim();
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const categories = getCategories(card);
      const matches = selected === "all" || categories.includes(selected);

      card.classList.toggle("is-hidden", !matches);
      if (matches) {
        visibleCount += 1;
      }
    });

    emptyState.hidden = visibleCount > 0;
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter || "all";

      filterButtons.forEach((btn) => {
        const isSelected = btn === button;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
      });

      applyFilter(selected);
    });
  });

  applyFilter("all");
}