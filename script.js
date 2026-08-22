const profile = {
  githubUrl: "https://github.com/CharlesEdward07",
};

const games = [
  {
    title: "Castelo em Exploração",
    category: "game",
    description:
      "Jogo 3D em desenvolvimento, com um cavaleiro explorando áreas internas e externas de um castelo.",
    url: "https://github.com/CharlesEdward07/Anima-o.git",
    actionLabel: "Ver no GitHub",
    tags: ["3D", "Exploração", "Em desenvolvimento"],
    featured: true,
  },
  {
    title: "Análise de pH da Água",
    category: "game",
    description:
      "Jogo educativo em Unity no qual o jogador classifica níveis de pH para aprender sobre a qualidade da água.",
    url: "https://github.com/CharlesEdward07/Circuito-de-ci-ncias-2025.git",
    actionLabel: "Ver no GitHub",
    tags: ["Unity", "C#", "Educativo"],
    featured: true,
  },
  {
    title: "Jogo de Reconstrução da Biblioteca",
    category: "game",
    description:
      "Minigames educativos em Unity sobre o Cerrado e sustentabilidade, nos quais desafios ambientais restauram uma biblioteca.",
    url: "https://github.com/CharlesEdward07/Circuito.git",
    actionLabel: "Ver no GitHub",
    tags: ["Unity", "C#", "Sustentabilidade"],
    featured: true,
  },
  {
    title: "MoneyTax",
    category: "game",
    description:
      "Jogo educativo em Unity que simula a vida financeira, com carreira, salário, impostos, despesas e decisões de planejamento.",
    url: "https://github.com/CharlesEdward07/ProjetoIntegrador.git",
    actionLabel: "Ver no GitHub",
    tags: ["Unity", "C#", "Finanças"],
    featured: true,
  },
  {
    title: "Artistas em Pixel",
    category: "game",
    description:
      "Jogo 2D top-down em pixel art, em desenvolvimento, inspirado em artistas musicais e suas identidades visuais.",
    url: "https://github.com/CharlesEdward07/Jogo-Art.git",
    actionLabel: "Ver no GitHub",
    tags: ["2D", "Pixel Art", "Em desenvolvimento"],
    featured: true,
  },
];

const sites = [
  {
    title: "Tyler Player",
    category: "site",
    description:
      "Projeto de fã sobre a discografia e identidade visual de Tyler, The Creator, com álbuns e músicas em uma experiência interativa.",
    image: "assets/thumb-site-components.svg",
    url: "https://glittery-jelly-ea5225.netlify.app/",
    actionLabel: "Visitar site",
    tags: ["HTML", "CSS", "JavaScript"],
    featured: true,
  },
];

const projectTypeLabels = {
  game: "Jogo",
  site: "Site",
};

let activeCategory = "game";
let activeIndex = 0;
let currentProjects = [];

const projectSlider = document.querySelector("#project-slider");
const projectProgress = document.querySelector("#project-progress");
const projectDots = document.querySelector("#project-dots");
const projectShowcase = document.querySelector("#project-showcase");
const prevButton = document.querySelector(".nav-button.prev");
const nextButton = document.querySelector(".nav-button.next");

function getProjects(category) {
  return category === "site" ? sites : games;
}

function createProjectSlide(project, index) {
  const slide = document.createElement("article");
  slide.className = `project-slide reveal is-visible ${project.featured ? "featured" : ""}`;
  slide.innerHTML = `
    <div class="project-copy">
      <div class="project-card-meta">
        <span>${String(index + 1).padStart(2, "0")}</span>
        <span>${projectTypeLabels[project.category]}</span>
      </div>
      <h3>${project.title}</h3>
      <p class="project-description">${project.description}</p>
      <ul class="tag-list" aria-label="Tecnologias e características">
        ${project.tags.map((tag) => `<li>${tag}</li>`).join("")}
      </ul>
      <div class="project-actions">
        <a class="project-link" href="${project.url}" target="_blank" rel="noreferrer">
          <span aria-hidden="true">&#8594;</span> ${project.actionLabel}
        </a>
      </div>
    </div>
  `;

  return slide;
}

function renderProjects(category = activeCategory) {
  currentProjects = getProjects(category);
  projectSlider.innerHTML = "";
  currentProjects.forEach((project, index) => projectSlider.appendChild(createProjectSlide(project, index)));
  activeIndex = Math.min(activeIndex, currentProjects.length - 1);
  updateSliderPosition();
  renderProgress();
  renderDots();
  updateNavButtons();
  setupVideoControls();
  syncActiveVideo();
}

function updateSliderPosition() {
  projectSlider.style.transform = "none";
  projectSlider.querySelectorAll(".project-slide").forEach((slide, index) => {
    const isActive = index === activeIndex;
    slide.classList.toggle("is-active", isActive);
  });
  syncActiveVideo();
}

function syncActiveVideo() {
  projectSlider.querySelectorAll(".project-slide").forEach((slide, index) => {
    const video = slide.querySelector("video");
    if (!video) return;

    if (index === activeIndex) {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          video.pause();
        });
      }
    } else {
      video.pause();
    }
  });
}

function renderProgress() {
  if (!projectProgress) return;
  projectProgress.textContent = `${activeIndex + 1} / ${currentProjects.length}`;
}

function renderDots() {
  if (!projectDots) return;
  projectDots.innerHTML = currentProjects
    .map(
      (_, index) =>
        `<button class="dot ${index === activeIndex ? "active" : ""}" type="button" aria-label="Projeto ${index + 1} de ${currentProjects.length}" data-index="${index}"></button>`
    )
    .join("");

  projectDots.querySelectorAll(".dot").forEach((dot) => {
    dot.addEventListener("click", () => goToSlide(Number(dot.dataset.index)));
  });
}

function updateDotState() {
  if (!projectDots) return;
  projectDots.querySelectorAll(".dot").forEach((dot, index) => {
    dot.classList.toggle("active", index === activeIndex);
  });
}

function updateNavButtons() {
  if (!prevButton || !nextButton) return;
  prevButton.disabled = activeIndex === 0;
  nextButton.disabled = activeIndex === currentProjects.length - 1;
}

function setupVideoControls() {
  projectSlider.querySelectorAll(".video-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const slide = button.closest(".project-slide");
      const video = slide.querySelector("video");
      if (!video) return;
      video.muted = !video.muted;
      button.textContent = video.muted ? "Som" : "Mudo";
      button.setAttribute("aria-label", video.muted ? "Ativar som do vídeo" : "Desativar som do vídeo");
    });
  });
}

function goToSlide(index) {
  if (index < 0 || index >= currentProjects.length) return;
  activeIndex = index;
  updateSliderPosition();
  renderProgress();
  updateDotState();
  updateNavButtons();
}

function prevSlide() {
  goToSlide(activeIndex - 1);
}

function nextSlide() {
  goToSlide(activeIndex + 1);
}

function setActiveCategory(category) {
  activeCategory = category;
  activeIndex = 0;

  document.querySelectorAll(".tab-button").forEach((button) => {
    const isActive = button.dataset.category === category;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  renderProjects(category);
}

function setupTabs() {
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => setActiveCategory(button.dataset.category));
  });

  setActiveCategory(activeCategory);
}

function setupSliderNavigation() {
  if (prevButton) {
    prevButton.addEventListener("click", prevSlide);
  }

  if (nextButton) {
    nextButton.addEventListener("click", nextSlide);
  }

  document.addEventListener("keydown", (event) => {
    if (event.target.matches("input, textarea, select")) return;
    if (event.key === "ArrowRight") {
      nextSlide();
    }
    if (event.key === "ArrowLeft") {
      prevSlide();
    }
  });

  if (projectShowcase) {
    projectShowcase.addEventListener(
      "wheel",
      (event) => {
        if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
        event.preventDefault();
        if (event.deltaY > 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      },
      { passive: false }
    );

    let startX = null;

    projectShowcase.addEventListener("pointerdown", (event) => {
      startX = event.clientX;
    });

    projectShowcase.addEventListener("pointerup", (event) => {
      if (startX === null) return;
      const diffX = event.clientX - startX;
      if (Math.abs(diffX) > 40) {
        if (diffX > 0) {
          prevSlide();
        } else {
          nextSlide();
        }
      }
      startX = null;
    });
  }
}

function setupMobileNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  const links = nav.querySelectorAll("a");

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("nav-open", !isOpen);
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    });
  });
}

function setupRevealOnScroll() {
  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  elements.forEach((element) => observer.observe(element));
}

function setupCursor() {
  const cursor = document.querySelector(".cursor-dot");
  const interactiveElements = "a, button, .project-slide";

  if (window.matchMedia("(pointer: coarse)").matches) {
    cursor.remove();
    return;
  }

  window.addEventListener("pointermove", (event) => {
    cursor.classList.add("is-visible");
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });

  document.addEventListener("pointerover", (event) => {
    if (event.target.closest(interactiveElements)) {
      cursor.classList.add("is-loud");
    }
  });

  document.addEventListener("pointerout", (event) => {
    if (event.target.closest(interactiveElements)) {
      cursor.classList.remove("is-loud");
    }
  });
}

function syncProfileLinks() {
  document.querySelectorAll('a[href="https://github.com/CharlesEdward07"]').forEach((link) => {
    link.href = profile.githubUrl;
  });
}

syncProfileLinks();
setupMobileNavigation();
setupTabs();
setupSliderNavigation();
setupRevealOnScroll();
