// Modular top glassmorphic navigation bar with original geometric orbital-delta SVG emblem.
import { escapeHtml } from '../js/dom-utils.js';

export function renderNavbar(containerEl, brand) {
  if (!containerEl) return;
  containerEl.innerHTML = `
    <div class="nav-wrap">
      <div class="container">
        <nav class="nav-bar glass-panel" aria-label="Primary Navigation">
          <a href="#top" class="brand-lockup">
            <svg width="38" height="38" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <circle cx="24" cy="24" r="21" stroke="rgba(56,189,248,0.45)" stroke-width="1.5" stroke-dasharray="4 4"/>
              <path d="M24 6L36.5 35L24 28.5L11.5 35L24 6Z" fill="url(#navDeltaGrad)" stroke="#38BDF8" stroke-width="1.4"/>
              <defs>
                <linearGradient id="navDeltaGrad" x1="12" y1="6" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#00E5FF" stop-opacity="0.9"/>
                  <stop offset="1" stop-color="#818CF8" stop-opacity="0.75"/>
                </linearGradient>
              </defs>
            </svg>
            <span>
              <span class="brand-title">${escapeHtml(brand.title)}</span>
              <span class="brand-sub">${escapeHtml(brand.subtitle)}</span>
            </span>
          </a>

          <ul class="nav-links">
            <li><a href="#threat">The Threat</a></li>
            <li><a href="#solution">Our Mission</a></li>
            <li><a href="#posture">Posture Shift</a></li>
            <li><a href="#tracks">OS Tracks</a></li>
            <li><a href="#/info/step-by-step-instructions">Step-by-Step</a></li>
          </ul>

          <span class="boundary-badge" title="Programmatically enforces zero DoD NIPR/SIPR/GFE modification">
            <span aria-hidden="true">&#x25CF;</span>
            ${escapeHtml(brand.boundaryPill)}
          </span>
        </nav>
      </div>
    </div>
  `;
}
