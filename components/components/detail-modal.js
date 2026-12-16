// Accessible frosted-glass detail modal with 1-click local server or encrypted in-memory downloads.
import { escapeHtml } from '../js/dom-utils.js';
import { downloadGuardianAsset } from '../js/download-client.js';
import { findResourceInfo } from '../content/resource-info.js';
import { renderHashWidgetHtml, wireHashWidgets } from './hash-badge.js';

export function createDetailModal(containerEl) {
  if (!containerEl) return { open() {}, close() {} };

  function close() {
    const backdrop = containerEl.querySelector('.modal-backdrop');
    if (backdrop) backdrop.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  function open(track) {
    if (!track) return;
    const listHtml = track.highlights
      .map((h) => `<li style="margin-bottom:0.45rem;">${escapeHtml(h)}</li>`)
      .join('');

    const downloads = Array.isArray(track.downloads) ? track.downloads : [];
    const downloadsHtml = downloads
      .map((dl) => {
        const infoPage = findResourceInfo(dl.id);
        const infoHref = infoPage
          ? `#/info/${escapeHtml(infoPage.slug)}?from=${escapeHtml(track.id)}`
          : '';
        const titleHtml = infoPage
          ? `<a href="${infoHref}" class="download-title-link" data-resource-info="${escapeHtml(infoPage.slug)}">${escapeHtml(dl.filename)}</a>`
          : `<strong style="display:block;font-size:0.9rem;color:var(--text-primary);word-break:break-word;">${escapeHtml(dl.filename)}</strong>`;
        const infoPillHtml = infoPage
          ? `<a href="${infoHref}" class="btn-info-pill" data-resource-info="${escapeHtml(infoPage.slug)}" title="Open verbose problem statement, executive summary, & stage walkthrough">&#9432; Info</a>`
          : '';
        return `
        <div class="download-item">
          <div class="download-item-top">
            <div style="min-width:0;">
              ${titleHtml}
              <span style="display:block;font-size:0.8rem;color:var(--text-muted);">
                ${escapeHtml(dl.note)}
              </span>
            </div>
            <div class="download-actions">
              ${infoPillHtml}
              <a href="#/feedback?asset=${encodeURIComponent(dl.id)}" class="feedback-link" data-modal-feedback-link>Feedback</a>
              <button
                type="button"
                class="btn ${dl.primary ? 'btn-primary' : 'btn-secondary'}"
                data-download-id="${escapeHtml(dl.id)}"
                style="white-space:nowrap;padding:0.55rem 1rem;font-size:0.84rem;"
              >
                ${dl.primary ? 'Download Bundle / File' : 'Download'}
              </button>
            </div>
          </div>
          ${renderHashWidgetHtml(dl, { idPrefix: 'modal' })}
        </div>
      `;
      })
      .join('');

    containerEl.innerHTML = `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-track-title">
        <div class="modal-dialog glass-strong hud-frame">
          <button type="button" class="modal-close" aria-label="Close modal">&times;</button>
          <span class="tag-chip">${escapeHtml(track.badge)}</span>
          <h2 id="modal-track-title" style="margin-top:0.8rem;margin-bottom:0.35rem;font-size:1.6rem;">
            ${escapeHtml(track.title)}
          </h2>
          <p style="font-family:var(--font-mono);font-size:0.8rem;color:var(--accent-cyan);margin:0 0 1rem;">
            ${escapeHtml(track.metrics)}
          </p>
          <p style="color:var(--text-secondary);margin:0 0 1.1rem;">
            ${escapeHtml(track.summary)}
          </p>

          <h3 style="font-size:1rem;color:var(--text-primary);margin-bottom:0.5rem;">Key Protections &amp; Safeguards</h3>
          <ul style="color:var(--text-secondary);font-size:0.93rem;padding-left:1.2rem;margin:0 0 1.25rem;">
            ${listHtml}
          </ul>

          ${
            downloads.length
              ? `
            <div style="margin-bottom:1.2rem;">
              <h3 style="font-size:1rem;color:var(--text-primary);margin-bottom:0.55rem;">Direct Downloads (Personal Device Ready)</h3>
              <div class="download-list">
                ${downloadsHtml}
              </div>
              <div id="modal-download-status" class="download-status" role="status" aria-live="polite"></div>
            </div>
          `
              : ''
          }

          <div style="background:rgba(3,7,18,0.82);border:1px solid var(--border-glass);border-radius:var(--radius-sm);padding:0.9rem 1rem;margin-bottom:1.1rem;">
            <span style="display:block;font-family:var(--font-mono);font-size:0.7rem;color:var(--text-muted);text-transform:uppercase;margin-bottom:0.35rem;">
              Repository Entry Point / Command
            </span>
            <code id="modal-cmd-code" style="font-family:var(--font-mono);font-size:0.83rem;color:var(--accent-ion);word-break:break-all;">
              ${escapeHtml(track.quickStart)}
            </code>
          </div>

          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;">
            <span style="font-family:var(--font-mono);font-size:0.76rem;color:var(--text-muted);">
              Reference: ${escapeHtml(track.docRef)}
            </span>
            <button type="button" class="btn btn-secondary" data-copy-cmd>Copy Entry Command</button>
          </div>
        </div>
      </div>
    `;

    document.body.style.overflow = 'hidden';

    const backdrop = containerEl.querySelector('.modal-backdrop');
    const closeBtn = containerEl.querySelector('.modal-close');
    const copyBtn = containerEl.querySelector('[data-copy-cmd]');
    const statusEl = containerEl.querySelector('#modal-download-status');

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (backdrop) {
      backdrop.addEventListener('click', (evt) => {
        if (evt.target === backdrop) close();
      });
    }

    containerEl.querySelectorAll('[data-download-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dlId = btn.getAttribute('data-download-id');
        const match = downloads.find((item) => item.id === dlId);
        if (match) downloadGuardianAsset(match, statusEl);
      });
    });

    wireHashWidgets(containerEl);

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(track.quickStart);
            copyBtn.textContent = 'Copied to Clipboard';
          }
        } catch {
          copyBtn.textContent = 'Copy Unavailable';
        }
      });
    }
  }

  document.addEventListener('keydown', (evt) => {
    if (evt.key === 'Escape') close();
  });

  return { open, close };
}
