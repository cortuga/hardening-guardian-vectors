// Filterable Operating System & Briefing track grid linking Guardians to exact workflows.
import { escapeHtml } from '../js/dom-utils.js';
import { findResourceInfo } from '../content/resource-info.js';

export function renderOsTracks(containerEl, tracks, brandFooter, onOpenTrack) {
  if (!containerEl) return;

  let activeFilter = 'all';
  const filters = [
    { key: 'all', label: 'All Tracks' },
    { key: 'desktop', label: 'Desktop & Laptop' },
    { key: 'mobile', label: 'Mobile (iOS / Android)' },
    { key: 'leadership', label: 'White Paper & Briefs' },
  ];

  function draw() {
    const visibleTracks =
      activeFilter === 'all' ? tracks : tracks.filter((t) => t.category === activeFilter);

    const pillsHtml = filters
      .map(
        (f) => `
        <button type="button" class="filter-pill" data-track-filter="${escapeHtml(f.key)}" aria-pressed="${activeFilter === f.key}">
          ${escapeHtml(f.label)}
        </button>
      `
      )
      .join('');

    const cardsHtml = visibleTracks
      .map((t) => {
        const bullets = t.highlights
          .map((h) => `<li style="margin-bottom:0.4rem;">${escapeHtml(h)}</li>`)
          .join('');
        const infoLinks = (t.downloads || [])
          .map((dl) => findResourceInfo(dl.id))
          .filter(Boolean)
          .map(
            (info) => `
            <a href="#/info/${escapeHtml(info.slug)}?from=${escapeHtml(t.id)}" class="track-info-link" data-track-info-link="${escapeHtml(info.slug)}">
              <span>&#9432; Info Brief: ${escapeHtml(info.shortLabel)}</span>
              <span aria-hidden="true">&#8594;</span>
            </a>
          `
          )
          .join('');
        return `
          <article class="card-pad glass-panel hud-frame hover-lift${t.fullWidth ? ' track-card-wide' : ''}" data-track-id="${escapeHtml(t.id)}" style="display:flex;flex-direction:column;justify-content:space-between;gap:1.15rem;">
            <div>
              <span class="tag-chip">${escapeHtml(t.badge)}</span>
              <h3 style="font-size:1.3rem;margin-top:0.85rem;margin-bottom:0.35rem;">${escapeHtml(t.title)}</h3>
              <p style="font-family:var(--font-mono);font-size:0.76rem;color:var(--accent-cyan);margin:0 0 0.8rem;">
                ${escapeHtml(t.metrics)}
              </p>
              <p style="color:var(--text-secondary);font-size:0.95rem;margin:0 0 0.9rem;">
                ${escapeHtml(t.summary)}
              </p>
              <ul style="margin:0;padding-left:1.1rem;color:var(--text-muted);font-size:0.89rem;">
                ${bullets}
              </ul>
            </div>
            <div class="track-card-actions">
              <button type="button" class="btn btn-secondary" data-open-track="${escapeHtml(t.id)}" style="width:100%;">
                Open Details &amp; Download
              </button>
              ${infoLinks ? `<div class="track-info-links">${infoLinks}</div>` : ''}
            </div>
          </article>
        `;
      })
      .join('');

    containerEl.innerHTML = `
      <section id="tracks">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">Multi-Platform Guardian Release Kit</span>
            <h2 class="section-title">Segmented Tracks for Every Personal Device</h2>
            <p class="section-sub">
              Choose the exact bundle tailored to your desktop, laptop, or smartphone—or review the formal briefing documents prepared for Senior Master Sergeant Kloeppel.
            </p>
          </div>

          <div class="filter-row" role="group" aria-label="Filter Device Tracks">
            ${pillsHtml}
          </div>

          <div class="grid-2">
            ${cardsHtml}
          </div>

          <div class="boundary-callout glass-panel">
            <strong style="display:block;font-family:var(--font-display);margin-bottom:0.25rem;color:var(--accent-cyan);">
              Mandatory Boundary Reminder
            </strong>
            <span style="color:var(--text-secondary);font-size:0.94rem;">
              ${escapeHtml(brandFooter.notice)}
            </span>
          </div>
        </div>
      </section>
    `;

    containerEl.querySelectorAll('[data-track-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-track-filter');
        draw();
      });
    });

    containerEl.querySelectorAll('[data-open-track]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-open-track');
        const match = tracks.find((t) => t.id === id);
        if (match && typeof onOpenTrack === 'function') {
          onOpenTrack(match);
        }
      });
    });
  }

  draw();
}
