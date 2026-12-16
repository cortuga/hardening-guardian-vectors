// Interactive toggleable Stock Defaults vs. Guardian Hardened posture visualization.
// Each state heading links directly to its dedicated solo deep-dive page (#/posture/<slug>).
import { escapeHtml } from '../js/dom-utils.js';

export function renderThreatComparison(containerEl, data, initialMode) {
  if (!containerEl) return { setMode() {}, getMode() { return 'hardened'; } };

  let activeMode = initialMode === 'exposed' ? 'exposed' : 'hardened';
  const radius = 82;
  const circumference = 2 * Math.PI * radius;

  function draw() {
    const isHardened = activeMode === 'hardened';
    const score = isHardened ? data.hardenedScore : data.exposedScore;
    const strokeColor = isHardened ? '#10b981' : '#f43f5e';
    const dashOffset = circumference * (1 - score / 100);
    const summaryText = isHardened ? data.hardenedSummary : data.exposedSummary;

    const cardsHtml = data.dimensions
      .map((d) => {
        const stateTitle = isHardened ? d.hardenedState : d.exposedState;
        const stateDesc = isHardened ? d.hardenedDesc : d.exposedDesc;
        const cls = isHardened ? 'is-safe' : 'is-risk';
        const soloHref = `#/posture/${escapeHtml(d.slug)}?mode=${isHardened ? 'hardened' : 'exposed'}`;
        return `
          <div class="posture-card ${cls}">
            <span style="display:block;font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;">
              ${escapeHtml(d.area)}
            </span>
            <h3 class="posture-card-heading">
              <a href="${soloHref}" class="posture-heading-link ${cls}" data-posture-slug="${escapeHtml(d.slug)}">
                <span>${escapeHtml(stateTitle)}</span>
                <span class="posture-heading-arrow" aria-hidden="true">&#8594;</span>
              </a>
            </h3>
            <span style="display:block;font-size:0.88rem;color:var(--text-secondary);">
              ${escapeHtml(stateDesc)}
            </span>
            <a href="${soloHref}" class="posture-cue-link">Open deep-dive breakdown &#8594;</a>
          </div>
        `;
      })
      .join('');

    containerEl.innerHTML = `
      <section id="posture">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">${escapeHtml(data.eyebrow)}</span>
            <h2 class="section-title">${escapeHtml(data.title)}</h2>
            <p class="section-sub">${escapeHtml(data.subtitle)}</p>
          </div>

          <div class="posture-shell glass-strong hud-frame">
            <div class="posture-top">
              <div>
                <span class="tag-chip ${isHardened ? 'is-safe' : 'is-risk'}">
                  ${isHardened ? 'GUARDIAN HARDENED POSTURE' : 'UNHARDENED STOCK DEFAULTS'}
                </span>
                <p style="margin:0.6rem 0 0;color:var(--text-secondary);max-width:58ch;">
                  ${escapeHtml(summaryText)}
                </p>
              </div>

              <div class="mode-switch" role="group" aria-label="Compare Security Posture">
                <button type="button" class="mode-btn is-exposed" data-posture="exposed" aria-pressed="${!isHardened}">
                  Stock Defaults
                </button>
                <button type="button" class="mode-btn is-hardened" data-posture="hardened" aria-pressed="${isHardened}">
                  Guardian Hardened
                </button>
              </div>
            </div>

            <div class="posture-body">
              <div class="gauge-wrap">
                <svg class="gauge-svg" viewBox="0 0 200 200" aria-label="Resilience Index Gauge">
                  <circle cx="100" cy="100" r="${radius}" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="14"/>
                  <circle
                    class="gauge-progress"
                    cx="100" cy="100" r="${radius}"
                    fill="none"
                    stroke="${strokeColor}"
                    stroke-width="14"
                    stroke-linecap="round"
                    stroke-dasharray="${circumference.toFixed(2)}"
                    stroke-dashoffset="${dashOffset.toFixed(2)}"
                    transform="rotate(-90 100 100)"
                  />
                  <text x="100" y="98" text-anchor="middle" fill="#F1F5F9" font-size="38" font-weight="700" font-family="Bahnschrift, system-ui, sans-serif">
                    ${score}%
                  </text>
                  <text x="100" y="124" text-anchor="middle" fill="#94A3B8" font-size="11" font-family="monospace">
                    RESILIENCE INDEX
                  </text>
                </svg>
              </div>

              <div class="posture-cards">
                ${cardsHtml}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    containerEl.querySelectorAll('[data-posture]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMode = btn.getAttribute('data-posture') === 'exposed' ? 'exposed' : 'hardened';
        draw();
      });
    });
  }

  draw();

  return {
    setMode(nextMode) {
      const normalized = nextMode === 'exposed' ? 'exposed' : 'hardened';
      if (normalized !== activeMode) {
        activeMode = normalized;
        draw();
      }
    },
    getMode() {
      return activeMode;
    },
  };
}
