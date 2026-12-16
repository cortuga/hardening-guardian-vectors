// Resynthesized Problem Statement & Mission Solution advocacy sections.
import { escapeHtml } from '../js/dom-utils.js';

export function renderAdvocacySections(threatContainerEl, solutionContainerEl, problemData, solutionData) {
  if (threatContainerEl) {
    const pillarCards = problemData.pillars
      .map(
        (p) => `
        <article class="card-pad glass-panel hud-frame hover-lift">
          <span class="tag-chip is-risk">${escapeHtml(p.tag)}</span>
          <h3 style="font-size:1.2rem;margin-top:0.9rem;margin-bottom:0.65rem;">${escapeHtml(p.title)}</h3>
          <p style="margin:0;color:var(--text-secondary);font-size:0.96rem;">${escapeHtml(p.body)}</p>
        </article>
      `
      )
      .join('');

    const annex = problemData.annexCallout;
    const annexCalloutHtml = annex
      ? `
      <div class="boundary-callout glass-panel" style="margin-top:1.5rem;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1.15rem;">
        <div style="max-width:66ch;">
          <span class="eyebrow" style="margin-bottom:0.35rem;">${escapeHtml(annex.eyebrow)}</span>
          <strong style="display:block;font-family:var(--font-display);font-size:1.05rem;margin-bottom:0.3rem;color:var(--text-primary);">${escapeHtml(annex.title)}</strong>
          <span style="color:var(--text-secondary);font-size:0.92rem;">${escapeHtml(annex.body)}</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
          <a href="${escapeHtml(annex.annexHref)}" class="btn btn-secondary">${escapeHtml(annex.annexLabel)}</a>
          <a href="${escapeHtml(annex.guideHref)}" class="btn btn-primary">${escapeHtml(annex.guideLabel)}</a>
        </div>
      </div>
    `
      : '';

    threatContainerEl.innerHTML = `
      <section id="threat">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">${escapeHtml(problemData.eyebrow)}</span>
            <h2 class="section-title">${escapeHtml(problemData.title)}</h2>
            <p class="section-sub">${escapeHtml(problemData.subtitle)}</p>
          </div>
          <div class="grid-3">
            ${pillarCards}
          </div>
          ${annexCalloutHtml}
        </div>
      </section>
    `;
  }

  if (solutionContainerEl) {
    const principleCards = solutionData.principles
      .map(
        (item) => `
        <article class="card-pad glass-panel hover-lift">
          <span class="tag-chip">${escapeHtml(item.badge)}</span>
          <h3 style="font-size:1.22rem;margin-top:0.9rem;margin-bottom:0.6rem;">${escapeHtml(item.title)}</h3>
          <p style="margin:0;color:var(--text-secondary);font-size:0.96rem;">${escapeHtml(item.body)}</p>
        </article>
      `
      )
      .join('');

    solutionContainerEl.innerHTML = `
      <section id="solution">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">${escapeHtml(solutionData.eyebrow)}</span>
            <h2 class="section-title">${escapeHtml(solutionData.title)}</h2>
            <p class="section-sub">${escapeHtml(solutionData.subtitle)}</p>
          </div>
          <div class="grid-2">
            ${principleCards}
          </div>
        </div>
      </section>
    `;
  }
}
