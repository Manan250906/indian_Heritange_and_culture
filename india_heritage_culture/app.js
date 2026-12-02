// Interactive UI controller for Bhārata — Culture & Heritage of India

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initWonders();
  initArtsTabs();
  initFestivals();
  initRegions();
  initTimeline();
  initQuiz();
  initRevealAnimations();
});

function initNavbar() {
  const header = document.getElementById("navbar");
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  const links = menu.querySelectorAll("a");

  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initWonders() {
  const grid = document.getElementById("wonders-grid");
  const filterBtns = document.querySelectorAll("#monument-filters .pill");
  const searchInput = document.getElementById("monument-search");
  const modal = document.getElementById("monument-modal");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  let activeFilter = "all";
  let query = "";
  let lastFocused = null;

  const categoryLabels = {
    ancient: "Ancient & Rock-Cut",
    temple: "Temple Architecture",
    "indo-islamic": "Indo-Islamic & Mughal",
    forts: "Forts & Stepwells"
  };

  function render() {
    const q = query.trim().toLowerCase();
    const filtered = MONUMENTS.filter((m) => {
      const matchesCategory = activeFilter === "all" || m.category === activeFilter;
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">No monuments matched "${escapeHtml(query)}". Try clearing your search or switching filters.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (m) => `
      <article class="wonder-card" tabindex="0" data-id="${m.id}" role="button" aria-label="View details for ${escapeHtml(m.name)}">
        <div>
          <div class="wonder-meta">
            <span class="badge">${categoryLabels[m.category] || m.category}</span>
            <span class="unesco-tag">UNESCO</span>
          </div>
          <h3>${escapeHtml(m.name)}</h3>
          <p class="wonder-location">${escapeHtml(m.location)}</p>
          <p class="wonder-summary">${escapeHtml(m.summary)}</p>
        </div>
        <div class="wonder-footer">
          <span>${escapeHtml(m.era)}</span>
          <span>Read monograph →</span>
        </div>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll(".wonder-card").forEach((card) => {
      const open = () => openModal(card.dataset.id, card);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openModal(id, triggerEl) {
    const monument = MONUMENTS.find((m) => m.id === id);
    if (!monument) return;
    lastFocused = triggerEl || document.activeElement;

    modalBody.innerHTML = `
      <span class="badge">${categoryLabels[monument.category] || monument.category}</span>
      <h2 id="modal-title" style="margin-top:0.6rem;">${escapeHtml(monument.name)}</h2>
      <p class="wonder-location" style="margin-bottom:1rem;">${escapeHtml(monument.location)}</p>
      <p>${escapeHtml(monument.details)}</p>
      <div class="modal-specs">
        <div>
          <strong>Historical Era</strong>
          <span>${escapeHtml(monument.era)}</span>
        </div>
        <div>
          <strong>Recognition</strong>
          <span>${escapeHtml(monument.unesco)}</span>
        </div>
      </div>
      <p style="margin:0;font-size:0.9rem;color:var(--ink-muted);">
        <strong>Architectural Highlights:</strong> ${escapeHtml(monument.highlights)}
      </p>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeFilter = btn.dataset.filter;
      render();
    });
  });

  searchInput.addEventListener("input", (e) => {
    query = e.target.value;
    render();
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  render();
}

function initArtsTabs() {
  const tabs = document.querySelectorAll("#arts-tabs .tab-btn");
  const panel = document.getElementById("arts-panel");

  function renderTab(key) {
    const items = ARTS_TABS[key] || [];
    panel.innerHTML = `
      <div class="arts-grid">
        ${items
          .map(
            (item) => `
          <article class="art-card">
            <span class="art-origin">${escapeHtml(item.origin)}</span>
            <h3>${escapeHtml(item.name)}</h3>
            <p>${escapeHtml(item.desc)}</p>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderTab(tab.dataset.tab);
    });
  });

  renderTab("dances");
}

function initFestivals() {
  const grid = document.getElementById("festivals-grid");
  const btns = document.querySelectorAll("#festival-filters .pill");
  let activeSeason = "all";

  function render() {
    const items =
      activeSeason === "all"
        ? FESTIVALS
        : FESTIVALS.filter((f) => f.season === activeSeason);

    grid.innerHTML = items
      .map(
        (f) => `
      <article class="festival-card">
        <span class="festival-season">${escapeHtml(f.seasonLabel)}</span>
        <h3>${escapeHtml(f.name)}</h3>
        <p class="festival-region">${escapeHtml(f.region)}</p>
        <p>${escapeHtml(f.desc)}</p>
      </article>
    `
      )
      .join("");
  }

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeSeason = btn.dataset.season;
      render();
    });
  });

  render();
}

function initRegions() {
  const selector = document.getElementById("region-selector");
  const detail = document.getElementById("region-detail-card");
  let activeId = REGIONS[0].id;

  function renderSelector() {
    selector.innerHTML = REGIONS.map(
      (r) => `
      <button
        class="region-btn ${r.id === activeId ? "active" : ""}"
        data-region="${r.id}"
        role="tab"
        aria-selected="${r.id === activeId}"
      >
        <strong>${escapeHtml(r.title)}</strong>
        <span>${escapeHtml(r.tagline)}</span>
      </button>
    `
    ).join("");

    selector.querySelectorAll(".region-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeId = btn.dataset.region;
        renderSelector();
        renderDetail();
      });
    });
  }

  function renderDetail() {
    const region = REGIONS.find((r) => r.id === activeId) || REGIONS[0];
    detail.innerHTML = `
      <span class="eyebrow">Cultural Region</span>
      <h3>${escapeHtml(region.title)}</h3>
      <p class="lead">${escapeHtml(region.overview)}</p>
      <div class="region-detail-grid">
        <div class="region-pillar">
          <h4>Crafts &amp; Textiles</h4>
          <p>${escapeHtml(region.crafts)}</p>
        </div>
        <div class="region-pillar">
          <h4>Culinary Heritage</h4>
          <p>${escapeHtml(region.cuisine)}</p>
        </div>
        <div class="region-pillar">
          <h4>Languages &amp; Scripts</h4>
          <p>${escapeHtml(region.languages)}</p>
        </div>
      </div>
    `;
  }

  renderSelector();
  renderDetail();
}

function initTimeline() {
  const track = document.getElementById("timeline-track");
  track.innerHTML = TIMELINE.map(
    (item) => `
    <article class="timeline-card">
      <span class="timeline-era">${escapeHtml(item.era)}</span>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.desc)}</p>
    </article>
  `
  ).join("");
}

function initQuiz() {
  const card = document.getElementById("quiz-card");
  const progressBar = document.getElementById("quiz-progress-bar");
  const stepLabel = document.getElementById("quiz-step-label");

  let step = 0;
  const scores = { temple: 0, royal: 0, arts: 0, crafts: 0 };

  function render() {
    if (step >= QUIZ_QUESTIONS.length) {
      const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
      const result = QUIZ_RESULTS[winner];
      progressBar.style.width = "100%";
      stepLabel.textContent = "Your Trail is Ready";

      card.innerHTML = `
        <span class="eyebrow">Recommended Heritage Trail</span>
        <h3 class="quiz-question">${escapeHtml(result.title)}</h3>
        <p>${escapeHtml(result.summary)}</p>
        <div class="quiz-result-trail">
          <strong>Suggested Route:</strong> ${escapeHtml(result.route)}
        </div>
        <div style="margin-top:1.5rem;display:flex;gap:0.75rem;flex-wrap:wrap;">
          <button class="btn btn-primary" id="quiz-restart">Retake Discovery Quiz</button>
          <a href="#wonders" class="btn btn-ghost" style="color:var(--ink);border-color:var(--border-subtle);">Explore Wonders</a>
        </div>
      `;

      document.getElementById("quiz-restart").addEventListener("click", () => {
        step = 0;
        Object.keys(scores).forEach((k) => (scores[k] = 0));
        render();
      });
      return;
    }

    const q = QUIZ_QUESTIONS[step];
    const pct = ((step + 1) / QUIZ_QUESTIONS.length) * 100;
    progressBar.style.width = `${pct}%`;
    stepLabel.textContent = `Question ${step + 1} of ${QUIZ_QUESTIONS.length}`;

    card.innerHTML = `
      <h3 class="quiz-question">${escapeHtml(q.question)}</h3>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt) => `
          <button class="quiz-option" data-trail="${opt.trail}">
            ${escapeHtml(opt.label)}
          </button>
        `
          )
          .join("")}
      </div>
    `;

    card.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        scores[btn.dataset.trail] += 1;
        step += 1;
        render();
      });
    });
  }

  render();
}

function initRevealAnimations() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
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
  els.forEach((el) => observer.observe(el));
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
