(() => {
  "use strict";

  const WHATSAPP_NUMBER = "5519991964154";

  function createWhatsAppLink(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function setWhatsAppLinks() {
    document.querySelectorAll("[data-wa]").forEach((link) => {
      link.href = createWhatsAppLink(link.dataset.wa);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  }

  function setActiveNav() {
    const page = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("[data-page]").forEach((link) => {
      const isCurrent = page === `${link.dataset.page}.html`;
      link.classList.toggle("active", isCurrent);
      if (isCurrent) link.setAttribute("aria-current", "page");
    });
  }

  function setupMobileMenu() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".site-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  function renderExamples(filter = "Todos") {
    const grid = document.querySelector("#examples-grid");
    if (!grid || !window.SITE_DATA) return;
    const examples = window.SITE_DATA.examples.filter(
      (item) => filter === "Todos" || item.category === filter,
    );
    grid.innerHTML = examples
      .map((item) => {
        const message = `Olá! Tenho interesse no exemplo "${item.title}" (${item.category}). Gostaria de saber o orçamento e a disponibilidade.`;
        return `<article class="example-card"><div class="example-preview accent-${item.accent}" aria-hidden="true"><span></span></div><div class="example-content"><p class="card-kicker">${item.category}</p><h2>${item.title}</h2><p>${item.description}</p><div class="example-meta"><span>Material: <strong>${item.material}</strong></span><span>Tempo base: <strong>${item.time}</strong></span></div><a class="button button-primary" href="${createWhatsAppLink(message)}" target="_blank" rel="noopener noreferrer">Pedir parecido</a></div></article>`;
      })
      .join("");
  }

  function setupExampleFilters() {
    const filters = document.querySelector("#category-filters");
    if (!filters || !window.SITE_DATA) return;
    filters.innerHTML = window.SITE_DATA.categories
      .map(
        (category, index) =>
          `<button type="button" class="${index === 0 ? "active" : ""}" data-category="${category}" aria-pressed="${index === 0}">${category}</button>`,
      )
      .join("");
    filters.addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]");
      if (!button) return;
      filters.querySelectorAll("button").forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      renderExamples(button.dataset.category);
    });
    renderExamples();
  }

  function renderRecommendations() {
    const grid = document.querySelector("#recommendations-grid");
    if (!grid || !window.SITE_DATA) return;
    grid.innerHTML = window.SITE_DATA.recommendations
      .map(
        (item) =>
          `<article class="recommendation-card"><p class="card-kicker">${item.type}</p><h2>${item.name}</h2><p>${item.description}</p><a class="text-link" href="${item.url}" target="_blank" rel="noopener noreferrer">Acessar site <span aria-hidden="true">→</span></a></article>`,
      )
      .join("");
  }

  setActiveNav();
  setupMobileMenu();
  setWhatsAppLinks();
  setupExampleFilters();
  renderRecommendations();
})();
