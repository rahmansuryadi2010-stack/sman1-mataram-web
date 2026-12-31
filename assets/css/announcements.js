window.SchoolApp?.registerPlugin({
  render(cfg) {
    const items = cfg.announcements || [];
    if (!items.length) return "";
    return `
      <h2>Pengumuman (Plugin Terpisah)</h2>
      ${items.map(a => `
        <article class="plugin-card">
          <strong>${a.title}</strong> <small>(${a.date})</small>
          <p style="margin:6px 0 0;">${a.body}</p>
        </article>
      `).join("")}
    `;
  }
});