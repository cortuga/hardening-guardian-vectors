// Modular Hero section presenting executive advocacy narrative and live orbital shield emblem.
import { escapeHtml } from '../js/dom-utils.js';

export function renderHero(containerEl, hero) {
  if (!containerEl) return;

  const statsHtml = hero.telemetryStats
    .map(
      (s) => `
      <div class="telemetry-stat glass-panel">
        <span class="telemetry-val">${escapeHtml(s.value)}</span>
        <span class="telemetry-lbl">${escapeHtml(s.label)}</span>
      </div>
    `
    )
    .join('');

  containerEl.innerHTML = `
    <section id="top" class="hero-section">
      <div class="container">
        <div class="hero-grid">
          <div>
            <span class="eyebrow">&#x2726; ${escapeHtml(hero.eyebrow)}</span>
            <h1 class="hero-title grad-text">${escapeHtml(hero.headline)}</h1>
            <p class="hero-lead">${escapeHtml(hero.lead)}</p>
            <div class="cta-row">
              <a href="#posture" class="btn btn-primary">${escapeHtml(hero.primaryCta)}</a>
              <a href="#tracks" class="btn btn-secondary">${escapeHtml(hero.secondaryCta)}</a>
            </div>
            <div class="telemetry-strip">
              ${statsHtml}
            </div>
          </div>

          <aside class="orbital-emblem-card glass-strong hud-frame" aria-label="Orbital Defense Concept">
            <svg width="210" height="210" viewBox="0 0 220 220" fill="none" aria-hidden="true">
              <g class="spin-slow">
                <circle cx="110" cy="110" r="94" stroke="rgba(56,189,248,0.32)" stroke-width="1.5" stroke-dasharray="6 8"/>
                <circle cx="110" cy="16" r="4.5" fill="#00E5FF"/>
                <circle cx="110" cy="204" r="3.5" fill="#818CF8"/>
              </g>
              <g class="spin-reverse">
                <ellipse cx="110" cy="110" rx="78" ry="44" transform="rotate(-24 110 110)" stroke="rgba(168,85,247,0.45)" stroke-width="1.4"/>
                <circle cx="184" cy="128" r="4" fill="#A855F7"/>
              </g>
              <path d="M110 48L152 149L110 128L68 149L110 48Z" fill="url(#heroDelta)" stroke="#38BDF8" stroke-width="2"/>
              <path d="M110 70L132 128L110 116L88 128L110 70Z" fill="rgba(3,7,18,0.65)" stroke="#00E5FF" stroke-width="1.2"/>
              <defs>
                <linearGradient id="heroDelta" x1="70" y1="48" x2="152" y2="152" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#38BDF8" stop-opacity="0.9"/>
                  <stop offset="1" stop-color="#818CF8" stop-opacity="0.55"/>
                </linearGradient>
              </defs>
            </svg>
            <h2 style="font-size:1.25rem;margin-top:0.8rem;margin-bottom:0.5rem;">${escapeHtml(hero.emblemTitle)}</h2>
            <p style="font-size:0.93rem;color:var(--text-secondary);margin:0;">${escapeHtml(hero.emblemBody)}</p>
          </aside>
        </div>
      </div>
    </section>
  `;
}
