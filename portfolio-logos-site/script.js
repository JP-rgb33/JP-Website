/* Minimal, accessible logo grid. */
(function () {
  const grid = document.getElementById('grid');
  const search = document.getElementById('search');
  const toggleNames = document.getElementById('toggle-names');
  const yearEl = document.getElementById('year');
  const updatedEl = document.getElementById('updated');

  yearEl.textContent = new Date().getFullYear();
  updatedEl.textContent = new Date(document.lastModified).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

  // Prefer inline data so it works off disk; fall back to /data/companies.json when served.
  function getCompanies() {
    try {
      const el = document.getElementById('companies-data');
      if (el && el.textContent.trim()) return JSON.parse(el.textContent);
    } catch (e) { /* ignore */ }
    // External file path for hosted environments
    return fetch('data/companies.json').then(r => r.json()).catch(() => []);
  }

  function render(list, showNames) {
    grid.innerHTML = '';
    list.forEach((c) => {
      const a = document.createElement('a');
      a.className = 'logo-card';
      a.href = c.url || '#';
      a.target = '_blank';
      a.rel = 'noopener';
      a.setAttribute('role', 'listitem');
      a.setAttribute('aria-label', `Visit ${c.name}`);

      const img = document.createElement('img');
      img.loading = 'lazy';
      img.decoding = 'async';
      img.src = c.logo;
      img.alt = c.alt || `${c.name} logo`;
      if (c.invertForDark) img.classList.add('invert-for-dark');
      if (c.outlineOnLight) img.classList.add('outline-on-light');

      a.appendChild(img);

      if (showNames) {
        const caption = document.createElement('span');
        caption.className = 'caption';
        caption.textContent = c.name;
        a.appendChild(caption);
      }

      grid.appendChild(a);
    });
  }

  const storedPref = localStorage.getItem('showNames');
  const defaultShow = storedPref === null ? window.matchMedia('(max-width: 480px)').matches : storedPref === 'true';
  toggleNames.checked = defaultShow;

  Promise.resolve(getCompanies()).then((companies) => {
    let current = companies.slice(0);

    function apply() {
      const q = (search.value || '').trim().toLowerCase();
      const filtered = q ? current.filter(c => c.name.toLowerCase().includes(q)) : current;
      render(filtered, toggleNames.checked);
    }

    search.addEventListener('input', apply);
    toggleNames.addEventListener('change', () => {
      localStorage.setItem('showNames', toggleNames.checked ? 'true' : 'false');
      apply();
    });

    apply();
  });
})();
