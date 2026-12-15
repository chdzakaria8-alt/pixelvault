async function loadTemplates() {
  const grid = document.getElementById("grid");
  const res = await fetch("data/templates.json");
  const items = await res.json();

  grid.innerHTML = items.map(t => `
    <article class="card">
      <span class="tag">${t.category}</span>
      <h2>${t.title}</h2>
      <div class="actions">
        <a class="btn btn-ghost" href="preview.html?id=${encodeURIComponent(t.id)}">Live Demo</a>
        <a class="btn btn-primary" href="download.html?zip=${encodeURIComponent(t.zip)}">Download</a>
      </div>
    </article>
  `).join("");
}

loadTemplates();
