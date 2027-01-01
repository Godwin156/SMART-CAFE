/* Full Menu Filtering & Live Search — Smart Café & Bakery */
(function () {
  'use strict';

  const DATA = window.CAFE_DATA;
  const UI = window.CAFE_UI;
  const root = document.querySelector('[data-menu-results]');
  if (!root || !DATA || !UI) return;

  const state = {
    category: 'all',
    dietary: 'all',
    query: ''
  };

  const catContainer = document.querySelector('[data-category-tabs]');
  const dietContainer = document.querySelector('[data-dietary-pills]');
  const searchInput = document.querySelector('#menu-search');
  const statusEl = document.querySelector('[data-menu-count]');

  /* Render filter buttons */
  if (catContainer) {
    catContainer.innerHTML = DATA.categories
      .map(
        (cat) =>
          `<button class="pill-btn ${cat.id === 'all' ? 'is-active' : ''}" type="button" data-cat="${cat.id}" role="tab" aria-selected="${cat.id === 'all'}">${cat.label}</button>`
      )
      .join('');
  }

  if (dietContainer) {
    dietContainer.innerHTML = DATA.dietaryFilters
      .map(
        (f) =>
          `<button class="pill-btn ${f.id === 'all' ? 'is-active' : ''}" type="button" data-diet="${f.id}" aria-pressed="${f.id === 'all'}">${f.label}</button>`
      )
      .join('');
  }

  const render = () => {
    const q = state.query.trim().toLowerCase();
    const filtered = DATA.menu.filter((item) => {
      const catOk = state.category === 'all' || item.category === state.category;
      const dietOk = state.dietary === 'all' || item.tags.includes(state.dietary);
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && dietOk && qOk;
    });

    if (statusEl) {
      statusEl.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'item' : 'items'}`;
    }

    if (filtered.length === 0) {
      root.innerHTML = `
        <div class="menu-empty">
          <h3>No matching menu items</h3>
          <p>Try clearing your search or choosing another dietary filter.</p>
          <button class="btn btn--outline btn--sm" type="button" data-reset-filters>Reset Filters</button>
        </div>
      `;
      return;
    }

    const categoriesToShow = DATA.categories.filter((c) => c.id !== 'all');
    root.innerHTML = categoriesToShow
      .map((cat) => {
        const items = filtered.filter((item) => item.category === cat.id);
        if (items.length === 0) return '';
        return `
          <section class="menu-category-group" aria-labelledby="cat-${cat.id}">
            <div class="menu-category-head">
              <h2 id="cat-${cat.id}">${cat.label}</h2>
              <span>${items.length} ${items.length === 1 ? 'item' : 'items'}</span>
            </div>
            <div class="grid grid-3">
              ${items.map(UI.renderMenuCard).join('')}
            </div>
          </section>
        `;
      })
      .join('');

    UI.observeReveals();
  };

  catContainer?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    state.category = btn.dataset.cat;
    catContainer.querySelectorAll('[data-cat]').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    render();
  });

  dietContainer?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-diet]');
    if (!btn) return;
    state.dietary = btn.dataset.diet;
    dietContainer.querySelectorAll('[data-diet]').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    render();
  });

  searchInput?.addEventListener('input', (e) => {
    state.query = e.target.value;
    render();
  });

  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-reset-filters]')) {
      state.category = 'all';
      state.dietary = 'all';
      state.query = '';
      if (searchInput) searchInput.value = '';
      catContainer?.querySelectorAll('[data-cat]').forEach((b) => {
        const active = b.dataset.cat === 'all';
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      dietContainer?.querySelectorAll('[data-diet]').forEach((b) => {
        const active = b.dataset.diet === 'all';
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      render();
    }
  });

  render();
})();
