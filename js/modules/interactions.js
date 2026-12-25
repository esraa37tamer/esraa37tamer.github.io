/**
 * UI Rendering & Interactive Micro-Interactions (Parallax, Scroll Reveal, HUD)
 */

export function renderSkills(skills) {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;

  grid.innerHTML = skills
    .map(
      (group) => `
      <article class="skill-card glass-panel reveal">
        <div class="skill-card-head">
          <span class="skill-accent-bar" style="background:${group.accent}; box-shadow:0 0 16px ${group.accent};"></span>
          <h3>${group.category}</h3>
        </div>
        <div class="skill-pills">
          ${group.items.map((item) => `<span class="skill-pill">${item}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");
}

export function renderProjects(projects, videoModal) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = "";
  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card glass-panel reveal";

    const isVideo = project.mediaType === "drive-video";
    card.innerHTML = `
      <div class="project-thumb">
        <img src="${project.image}" alt="${project.title}" loading="lazy" />
        <span class="project-category-badge">${project.category}</span>
      </div>
      <div class="project-body">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.description}</p>
        <div class="project-tags">
          ${project.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join("")}
        </div>
        <div class="project-actions">
          ${
            isVideo
              ? `<button type="button" class="btn-shimmer btn-shimmer--primary" data-watch="${project.id}">
                   <span>▶</span> ${project.actionLabel}
                 </button>`
              : `<a class="btn-shimmer btn-shimmer--primary" href="${project.url}" target="_blank" rel="noopener noreferrer">
                   <span>↗</span> ${project.actionLabel}
                 </a>`
          }
        </div>
      </div>
    `;

    // 3D Tilt micro-interaction on desktop pointers
    card.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-6px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });

    const watchBtn = card.querySelector("[data-watch]");
    if (watchBtn) {
      watchBtn.addEventListener("click", () => videoModal.open(project));
    }

    grid.appendChild(card);
  });
}

export function initHeroParallax() {
  const heroVisual = document.getElementById("hero-visual");
  const holoCore = document.getElementById("holo-core");
  if (!heroVisual || !holoCore) return;

  heroVisual.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const rect = heroVisual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    holoCore.style.transform = `rotateX(${(-y * 16).toFixed(2)}deg) rotateY(${(x * 16).toFixed(2)}deg)`;
  });

  heroVisual.addEventListener("pointerleave", () => {
    holoCore.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
}

export function initScrollObservers() {
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-links a");
  const hudDots = document.querySelectorAll(".hud-dot");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    if (navbar) {
      navbar.classList.toggle("is-scrolled", window.scrollY > 40);
    }
  });

  // Reveal on scroll
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // Active section tracking for Navbar & Game HUD
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
        });
        hudDots.forEach((dot) => {
          dot.classList.toggle("is-active", dot.getAttribute("href") === `#${id}`);
        });
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));
}

export function initMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}
