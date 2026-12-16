// Modular collapsible SHA-256 verification badge rendered beside every file and bundle download.
import { escapeHtml } from '../js/dom-utils.js';
import { getGuardianDownloadMetaSync, loadGuardianDownloadMeta, formatGuardianAssetSize, copyTextToClipboard } from '../js/download-client.js';

let hashBadgeSeq = 0;

function hashBadgeFormatPreview(sha256) {
  if (!sha256) return 'Fetching SHA-256\u2026';
  if (sha256.length >= 20) {
    return `${sha256.slice(0, 8)}\u2026${sha256.slice(-8)}`;
  }
  return sha256;
}

function hashBadgeHydrateNode(widgetEl, meta) {
  if (!widgetEl || !meta || !meta.sha256) return;
  widgetEl.setAttribute('data-hash-value', meta.sha256);

  const previewEl = widgetEl.querySelector('[data-hash-preview]');
  if (previewEl) previewEl.textContent = hashBadgeFormatPreview(meta.sha256);

  const fullEl = widgetEl.querySelector('[data-hash-full]');
  if (fullEl) fullEl.textContent = meta.sha256;

  const sizeEl = widgetEl.querySelector('[data-hash-size]');
  if (sizeEl) {
    const sizeText = formatGuardianAssetSize(meta.size);
    sizeEl.textContent = sizeText;
    if (sizeText && typeof sizeEl.removeAttribute === 'function') {
      sizeEl.removeAttribute('hidden');
      sizeEl.hidden = false;
    }
  }
}

export function renderHashWidgetHtml(dlItem, options) {
  if (!dlItem || !dlItem.id) return '';
  const opts = options || {};
  const meta = getGuardianDownloadMetaSync(dlItem.id);
  const sha = (meta && meta.sha256) || '';
  const sizeText = meta && meta.size ? formatGuardianAssetSize(meta.size) : '';
  const preview = hashBadgeFormatPreview(sha);
  const fullText = sha || 'Run Start-WebsitePreview.ps1 or unlock the AES-256-GCM portal to load SHA-256.';
  const panelId = `hash-panel-${opts.idPrefix || 'dl'}-${dlItem.id}-${++hashBadgeSeq}`;
  const standaloneClass = opts.standalone ? ' is-standalone' : '';
  const safeFilename = escapeHtml(dlItem.filename || dlItem.id);

  return `
    <div class="hash-verify-box${standaloneClass}" data-hash-widget="${escapeHtml(dlItem.id)}" data-hash-filename="${safeFilename}" data-hash-value="${escapeHtml(sha)}">
      <div class="hash-verify-bar">
        <div class="hash-verify-chip">
          <span class="hash-verify-label">SHA-256</span>
          <code class="hash-verify-preview" data-hash-preview>${escapeHtml(preview)}</code>
          <span class="hash-verify-size" data-hash-size${sizeText ? '' : ' hidden'}>${escapeHtml(sizeText)}</span>
        </div>
        <div class="hash-verify-controls">
          <button
            type="button"
            class="hash-ctrl-btn"
            data-hash-toggle
            aria-expanded="false"
            aria-controls="${escapeHtml(panelId)}"
            title="Expand or collapse full 64-character SHA-256 digest"
          >
            Show Full
          </button>
          <button
            type="button"
            class="hash-ctrl-btn is-copy"
            data-hash-copy
            title="Copy full 64-character SHA-256 digest"
          >
            Copy SHA-256
          </button>
        </div>
      </div>
      <div id="${escapeHtml(panelId)}" class="hash-verify-expanded" data-hash-panel hidden>
        <span class="hash-full-caption">Full 64-Character SHA-256 Digest</span>
        <code class="hash-full-digest" data-hash-full>${escapeHtml(fullText)}</code>
        <div class="hash-cmd-row">
          <span class="hash-cmd-hint"><strong>Windows (PowerShell):</strong> <code>Get-FileHash .\\${safeFilename} -Algorithm SHA256</code></span>
          <span class="hash-cmd-hint"><strong>macOS / Linux:</strong> <code>shasum -a 256 ${safeFilename}</code></span>
        </div>
      </div>
    </div>
  `;
}

export function wireHashWidgets(rootEl) {
  if (!rootEl || typeof rootEl.querySelectorAll !== 'function') return;
  const widgets = rootEl.querySelectorAll('[data-hash-widget]');
  const pendingWidgets = [];

  widgets.forEach((widgetEl) => {
    if (!widgetEl || widgetEl.__guardianHashWired) return;
    widgetEl.__guardianHashWired = true;

    if (typeof widgetEl.getAttribute === 'function' && !widgetEl.getAttribute('data-hash-value')) {
      pendingWidgets.push(widgetEl);
    }

    const toggleBtn = widgetEl.querySelector('[data-hash-toggle]');
    const copyBtn = widgetEl.querySelector('[data-hash-copy]');
    const panelEl = widgetEl.querySelector('[data-hash-panel]');

    if (toggleBtn && panelEl) {
      toggleBtn.addEventListener('click', () => {
        const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        const nextExpanded = !isExpanded;
        toggleBtn.setAttribute('aria-expanded', nextExpanded ? 'true' : 'false');
        if (nextExpanded) {
          if (typeof panelEl.removeAttribute === 'function') panelEl.removeAttribute('hidden');
          panelEl.hidden = false;
        } else {
          if (typeof panelEl.setAttribute === 'function') panelEl.setAttribute('hidden', '');
          panelEl.hidden = true;
        }
        toggleBtn.textContent = nextExpanded ? 'Collapse' : 'Show Full';
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        let sha = typeof widgetEl.getAttribute === 'function' ? (widgetEl.getAttribute('data-hash-value') || '') : '';
        if (!sha && typeof widgetEl.getAttribute === 'function') {
          const id = widgetEl.getAttribute('data-hash-widget');
          const all = await loadGuardianDownloadMeta();
          if (id && all && all[id]) {
            hashBadgeHydrateNode(widgetEl, all[id]);
            sha = all[id].sha256 || '';
          }
        }
        const ok = sha ? await copyTextToClipboard(sha) : false;
        copyBtn.textContent = ok ? 'Copied!' : 'Copy Failed';
        if (copyBtn.classList && typeof copyBtn.classList.toggle === 'function') {
          copyBtn.classList.toggle('is-copied', ok);
        }
        setTimeout(() => {
          copyBtn.textContent = 'Copy SHA-256';
          if (copyBtn.classList && typeof copyBtn.classList.remove === 'function') {
            copyBtn.classList.remove('is-copied');
          }
        }, 1800);
      });
    }
  });

  if (pendingWidgets.length > 0) {
    loadGuardianDownloadMeta().then((allMeta) => {
      if (!allMeta) return;
      pendingWidgets.forEach((w) => {
        const id = w.getAttribute('data-hash-widget');
        if (id && allMeta[id]) hashBadgeHydrateNode(w, allMeta[id]);
      });
    });
  }
}
