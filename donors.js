/**
 * HarvestBridge Development Consultancy (HBDC)
 * Interactive Excel Workbook Previewer, Filtering & Donor Modal
 */

(function () {
  'use strict';

  const donors = Array.isArray(window.HBDC_DONORS) ? window.HBDC_DONORS : [];
  if (!donors.length) return;

  const searchInput = document.getElementById('donor-search');
  const fitSelect = document.getElementById('donor-fit-filter');
  const catButtons = Array.from(document.querySelectorAll('[data-donor-cat]'));
  const quickCatButtons = Array.from(document.querySelectorAll('[data-quick-cat]'));
  const viewButtons = Array.from(document.querySelectorAll('[data-view-mode]'));
  const countNote = document.getElementById('donor-count-note');
  const tableWrap = document.getElementById('donor-table-wrap');
  const tableBody = document.getElementById('donor-table-body');
  const cardsWrap = document.getElementById('donor-cards-wrap');

  const modal = document.getElementById('donor-modal');
  const dmCat = document.getElementById('dm-cat');
  const dmTitle = document.getElementById('dm-title');
  const dmGrid = document.getElementById('dm-grid');
  const dmWebsite = document.getElementById('dm-website');
  const dmSource = document.getElementById('dm-source');
  const dmClose = document.getElementById('dm-close');

  const state = {
    query: '',
    category: 'all',
    minFit: 0,
    view: 'table'
  };

  let lastTriggerEl = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function categoryBadgeClass(cat) {
    if (cat === 'Traditional') return 'cat-badge cat-badge--trad';
    if (cat === 'Informal / Non-Traditional') return 'cat-badge cat-badge--informal';
    return 'cat-badge cat-badge--multi';
  }

  function fitBadgeClass(rating) {
    if (rating >= 5) return 'fit-pill fit-pill--5';
    if (rating <= 3) return 'fit-pill fit-pill--3';
    return 'fit-pill';
  }

  function filterDonors() {
    const q = state.query.trim().toLowerCase();
    return donors.filter((d) => {
      if (state.category !== 'all' && d.category !== state.category) return false;
      if (d.fitRating < state.minFit) return false;
      if (!q) return true;
      const haystack = [
        d.name,
        d.category,
        d.themes,
        d.geography,
        d.fundingForm,
        d.whoCanApply,
        d.evidence,
        d.contact,
        d.fitAnalysis
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderTable(list) {
    if (!tableBody) return;
    if (!list.length) {
      tableBody.innerHTML =
        '<tr><td colspan="13" style="text-align:center; padding:2rem; color:var(--ink-muted);">No donors match your current search or filter criteria.</td></tr>';
      return;
    }

    tableBody.innerHTML = list
      .map(
        (d) => `
        <tr>
          <td class="sheet-col-num">${d.no}</td>
          <td style="min-width:190px;">
            <span class="sheet-donor-name">${escapeHtml(d.name)}</span>
            <span style="font-size:0.75rem; color:var(--ink-muted);">Checked ${escapeHtml(d.dateChecked)}</span>
          </td>
          <td><span class="${categoryBadgeClass(d.category)}">${escapeHtml(d.category)}</span></td>
          <td><span class="${fitBadgeClass(d.fitRating)}">${d.fitRating} / 5</span></td>
          <td style="min-width:210px;">${escapeHtml(d.themes)}</td>
          <td style="min-width:165px;">${escapeHtml(d.geography)}</td>
          <td style="min-width:170px;">${escapeHtml(d.fundingForm)}</td>
          <td style="min-width:170px;">${escapeHtml(d.whoCanApply)}</td>
          <td style="min-width:155px;">${escapeHtml(d.howToApply)}</td>
          <td style="min-width:250px;">${escapeHtml(d.evidence)}</td>
          <td style="min-width:185px;">${escapeHtml(d.contact)}</td>
          <td style="min-width:220px;">${escapeHtml(d.fitAnalysis)}</td>
          <td style="min-width:125px;">
            <div style="display:grid; gap:0.4rem;">
              <button type="button" class="sheet-detail-btn" data-open-donor="${d.no}">Full Details</button>
              <a class="sheet-link" href="${escapeHtml(d.website)}" target="_blank" rel="noopener noreferrer">Website &nearr;</a>
            </div>
          </td>
        </tr>`
      )
      .join('');
  }

  function renderCards(list) {
    if (!cardsWrap) return;
    if (!list.length) {
      cardsWrap.innerHTML =
        '<div class="info-panel" style="grid-column:1/-1; text-align:center;"><p>No donors match your current search or filter criteria.</p></div>';
      return;
    }

    cardsWrap.innerHTML = list
      .map(
        (d) => `
        <article class="donor-card">
          <div>
            <div class="donor-card__head">
              <span class="${categoryBadgeClass(d.category)}">${escapeHtml(d.category)}</span>
              <span class="${fitBadgeClass(d.fitRating)}">Fit: ${d.fitRating} / 5</span>
            </div>
            <h3 class="donor-card__title">${d.no}. ${escapeHtml(d.name)}</h3>
          </div>

          <div class="donor-card__meta">
            <p><strong>Themes:</strong> ${escapeHtml(d.themes)}</p>
            <p><strong>Funding Form:</strong> ${escapeHtml(d.fundingForm)}</p>
            <p><strong>Ghana Evidence:</strong> ${escapeHtml(d.evidence)}</p>
            <p><strong>Fit Analysis:</strong> ${escapeHtml(d.fitAnalysis)}</p>
          </div>

          <div class="donor-card__foot">
            <button type="button" class="sheet-detail-btn" data-open-donor="${d.no}">View All 16 Fields</button>
            <a class="sheet-link" href="${escapeHtml(d.website)}" target="_blank" rel="noopener noreferrer">Official Site &nearr;</a>
          </div>
        </article>`
      )
      .join('');
  }

  function openDonorModal(no, trigger) {
    const donor = donors.find((item) => item.no === no);
    if (!donor || !modal) return;
    lastTriggerEl = trigger || document.activeElement;

    if (dmCat) dmCat.textContent = `Entry #${donor.no} · ${donor.category} · Fit Rating ${donor.fitRating}/5`;
    if (dmTitle) dmTitle.textContent = donor.name;
    if (dmWebsite) dmWebsite.setAttribute('href', donor.website);
    if (dmSource) dmSource.setAttribute('href', donor.sourceLink || donor.website);

    const fields = [
      ['Donor Category', donor.category, false],
      ['Fit Rating (1–5)', `${donor.fitRating} / 5`, false],
      ['Fit Analysis (One-Line Reason)', donor.fitAnalysis, true],
      ['Category Justification', donor.justification, true],
      ['Sector & Themes Funded', donor.themes, true],
      ['Geographical Focus', donor.geography, false],
      ['Ghana Contact Point', donor.contact, false],
      ['Funding Form', donor.fundingForm, false],
      ['Who Can Apply', donor.whoCanApply, false],
      ['How to Apply', donor.howToApply, false],
      ['Date Checked', donor.dateChecked, false],
      ['Evidence of Past Giving in Ghana', donor.evidence, true]
    ];

    if (dmGrid) {
      dmGrid.innerHTML = fields
        .map(
          ([label, val, full]) => `
          <div class="donor-field ${full ? 'donor-field--full' : ''}">
            <div class="donor-field__label">${escapeHtml(label)}</div>
            <div class="donor-field__val">${escapeHtml(val)}</div>
          </div>`
        )
        .join('');
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (dmClose) dmClose.focus();
  }

  function closeDonorModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function render() {
    const filtered = filterDonors();
    if (countNote) {
      countNote.textContent = `Showing ${filtered.length} of ${donors.length} donors`;
    }

    if (state.view === 'table') {
      if (tableWrap) tableWrap.hidden = false;
      if (cardsWrap) cardsWrap.hidden = true;
      renderTable(filtered);
    } else {
      if (tableWrap) tableWrap.hidden = true;
      if (cardsWrap) cardsWrap.hidden = false;
      renderCards(filtered);
    }
  }

  function setCategory(cat) {
    state.category = cat;
    catButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.donorCat === cat));
    render();
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      render();
    });
  }

  if (fitSelect) {
    fitSelect.addEventListener('change', (e) => {
      state.minFit = Number(e.target.value) || 0;
      render();
    });
  }

  catButtons.forEach((btn) => {
    btn.addEventListener('click', () => setCategory(btn.dataset.donorCat));
  });

  quickCatButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setCategory(btn.dataset.quickCat);
      const previewEl = document.getElementById('workbook-preview');
      if (previewEl) previewEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  viewButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.view = btn.dataset.viewMode;
      viewButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      render();
    });
  });

  document.addEventListener('click', (e) => {
    const detailBtn = e.target.closest('[data-open-donor]');
    if (detailBtn) {
      openDonorModal(Number(detailBtn.dataset.openDonor), detailBtn);
    }
  });

  if (dmClose) dmClose.addEventListener('click', closeDonorModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeDonorModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDonorModal();
  });

  render();
})();
