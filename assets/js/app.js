(function () {
  const cfg = window.SCHOOL_CONFIG;
  if (!cfg) return;

  const plugins = [];
  window.SchoolApp = {
    registerPlugin(plugin) {
      if (plugin && typeof plugin.render === "function") {
        plugins.push(plugin);
      }
    },
    getConfig() {
      return cfg;
    }
  };

  // Header & Hero
  document.getElementById("brand-title").textContent = cfg.school.name;
  document.getElementById("hero-badge").textContent = cfg.school.badge;
  document.getElementById("hero-title").textContent = cfg.school.name;
  document.getElementById("hero-subtitle").textContent = cfg.school.tagline;
  document.getElementById("about-text").textContent = cfg.school.about;
  document.getElementById("contact-address").textContent = "Alamat: " + cfg.school.address;
  document.getElementById("contact-hours").textContent = cfg.school.hours;
  document.getElementById("footer-text").textContent = cfg.school.name;
  document.getElementById("year").textContent = new Date().getFullYear();

  // Stats
  const statsGrid = document.getElementById("stats-grid");
  statsGrid.innerHTML = cfg.stats.map(s => `
    <div class="stat-card">
      <div class="stat-value">${escapeHtml(s.value)}</div>
      <div class="stat-label">${escapeHtml(s.label)}</div>
    </div>
  `).join("");

  // Facilities
  const facGrid = document.getElementById("facilities-grid");
  facGrid.innerHTML = cfg.facilities.map(f => `
    <article class="card">
      <h3>${escapeHtml(f.title)}</h3>
      <p>${escapeHtml(f.desc)}</p>
    </article>
  `).join("");

  // Organizations + Filter
  const categories = ["Semua", ...new Set(cfg.organizations.map(o => o.category))];
  let activeCat = "Semua";
  const filtersEl = document.getElementById("org-filters");
  const orgGrid = document.getElementById("org-grid");

  function renderOrgs() {
    filtersEl.innerHTML = categories.map(cat => `
      <button class="filter-btn ${cat === activeCat ? "active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
    `).join("");

    const list = activeCat === "Semua"
      ? cfg.organizations
      : cfg.organizations.filter(o => o.category === activeCat);

    orgGrid.innerHTML = list.map(o => `
      <article class="card">
        <span class="tag">${escapeHtml(o.category)}</span>
        <h3>${escapeHtml(o.name)}</h3>
        <p>${escapeHtml(o.desc)}</p>
      </article>
    `).join("");

    filtersEl.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        renderOrgs();
      });
    });
  }
  renderOrgs();

  // Media with safe fallback
  const mediaGrid = document.getElementById("media-grid");
  mediaGrid.innerHTML = cfg.media.map((item, idx) => {
    let mediaHtml = "";
    if (item.type === "image" && item.src) {
      mediaHtml = `<img id="media-img-${idx}" src="${escapeAttr(item.src)}" alt="${escapeAttr(item.title)}" />`;
    } else if (item.type === "video" && item.src) {
      mediaHtml = `<video id="media-vid-${idx}" src="${escapeAttr(item.src)}" controls preload="metadata"></video>`;
    } else if (item.type === "embed" && item.src) {
      mediaHtml = `<iframe src="${escapeAttr(item.src)}" title="${escapeAttr(item.title)}" allowfullscreen></iframe>`;
    } else {
      mediaHtml = `<div class="media-fallback">${escapeHtml(item.fallbackText || "Media belum diatur")}</div>`;
    }

    return `
      <article class="media-card">
        ${mediaHtml}
        <div class="media-caption"><strong>${escapeHtml(item.title)}</strong></div>
      </article>
    `;
  }).join("");

  // Attach error fallbacks for local image/video
  cfg.media.forEach((item, idx) => {
    if (item.type === "image" && item.src) {
      const img = document.getElementById(`media-img-${idx}`);
      img?.addEventListener("error", () => {
        img.replaceWith(createFallback(item.fallbackText || "Gambar tidak ditemukan"));
      });
    }
    if (item.type === "video" && item.src) {
      const vid = document.getElementById(`media-vid-${idx}`);
      vid?.addEventListener("error", () => {
        vid.replaceWith(createFallback(item.fallbackText || "Video tidak ditemukan"));
      });
    }
  });

  // Mobile nav
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  toggle?.addEventListener("click", () => menu.classList.toggle("open"));

  // Form demo (tanpa backend)
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "Pesan tercatat secara lokal (belum terhubung ke server/database).";
    form.reset();
  });

  // Render registered plugins after DOM ready
  window.addEventListener("DOMContentLoaded", mountPlugins);
  mountPlugins();

  function mountPlugins() {
    const slot = document.getElementById("plugins-container");
    if (!slot || !plugins.length) return;
    slot.innerHTML = plugins.map(p => p.render(cfg)).join("");
  }

  function createFallback(text) {
    const div = document.createElement("div");
    div.className = "media-fallback";
    div.textContent = text;
    return div;
  }

  function escapeHtml(str) {
    return String(str ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  }
  function escapeAttr(str) {
    return escapeHtml(str);
  }
})();