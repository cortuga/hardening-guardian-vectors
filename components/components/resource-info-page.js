// Standalone Resource Information Page renderer (#/info/<slug>).
// Renders verbose purpose, problem statement, threat rationale, multi-stage walkthroughs,
// platform caveats, and direct AES-256-GCM / local server download controls.
import { escapeHtml } from '../js/dom-utils.js';
import { downloadGuardianAsset } from '../js/download-client.js';
import { renderHashWidgetHtml, wireHashWidgets } from './hash-badge.js';

function resInfoBuildThreatCards(threatVectors) {
  return (threatVectors || [])
    .map(
      (tv) => `
      <article class="posture-card glass-panel hud-frame is-risk">
        <div class="solo-card-meta">
          <span class="tag-chip is-risk">${escapeHtml(tv.tag)}</span>
          <code class="control-id-badge">${escapeHtml(tv.controlIds)}</code>
        </div>
        <h3 style="font-size:1.15rem;margin:0.5rem 0 0.5rem;color:#fda4af;">
          ${escapeHtml(tv.title)}
        </h3>
        <p style="margin:0;color:var(--text-secondary);font-size:0.94rem;">
          ${escapeHtml(tv.body)}
        </p>
      </article>
    `
    )
    .join('');
}

function resInfoBuildDesignCards(pillars) {
  return (pillars || [])
    .map(
      (p) => `
      <article class="card-pad glass-panel hud-frame">
        <span class="tag-chip is-safe">${escapeHtml(p.badge)}</span>
        <h3 style="font-size:1.15rem;margin:0.7rem 0 0.45rem;color:var(--text-primary);">
          ${escapeHtml(p.title)}
        </h3>
        <p style="margin:0;color:var(--text-secondary);font-size:0.94rem;">
          ${escapeHtml(p.body)}
        </p>
      </article>
    `
    )
    .join('');
}

function resInfoBuildStageCards(stages) {
  return (stages || [])
    .map((stage) => {
      const actionsHtml = (stage.actions || [])
        .map(
          (act) => `
          <div class="info-action-item">
            <div class="solo-card-meta" style="margin-bottom:0.45rem;">
              <strong style="font-family:var(--font-display);font-size:1.05rem;color:var(--text-primary);">
                ${escapeHtml(act.title)}
              </strong>
              <code class="control-id-badge">${escapeHtml(act.controlIds)}</code>
            </div>
            <p style="margin:0 0 0.5rem;color:var(--text-secondary);font-size:0.93rem;">
              <strong style="color:var(--accent-cyan);">Action:</strong> ${escapeHtml(act.instruction)}
            </p>
            <p style="margin:0;color:var(--text-muted);font-size:0.89rem;">
              <strong style="color:#6ee7b7;">Why It Matters:</strong> ${escapeHtml(act.rationale)}
            </p>
          </div>
        `
        )
        .join('');

      return `
      <article class="info-stage-card glass-panel hud-frame">
        <div class="solo-card-meta" style="margin-bottom:0.4rem;">
          <span class="tag-chip">Stage ${escapeHtml(stage.number)} &bull; ${escapeHtml(stage.context)}</span>
        </div>
        <h3 style="font-size:1.35rem;margin:0.35rem 0 0.45rem;color:var(--accent-ion);">
          ${escapeHtml(stage.name)}
        </h3>
        <p style="margin:0 0 1rem;color:var(--text-secondary);font-size:0.96rem;">
          ${escapeHtml(stage.goal)}
        </p>
        <div class="info-action-list">
          ${actionsHtml}
        </div>
      </article>
    `;
    })
    .join('');
}

function resInfoBuildPlatformCard(info, chipClass) {
  if (!info) return '';
  const bullets = (info.bullets || [])
    .map((b) => `<li style="margin-bottom:0.45rem;">${escapeHtml(b)}</li>`)
    .join('');

  return `
    <article class="card-pad glass-panel hud-frame">
      <div class="solo-card-meta">
        <span class="tag-chip ${chipClass}">${escapeHtml(info.platform)}</span>
        <code class="control-id-badge">${escapeHtml(info.versions)}</code>
      </div>
      <p style="font-family:var(--font-mono);font-size:0.78rem;color:var(--accent-cyan);margin:0.75rem 0 0.75rem;word-break:break-word;">
        ${escapeHtml(info.keyPath)}
      </p>
      <div class="info-warning-box">
        ${escapeHtml(info.criticalWarning)}
      </div>
      <ul style="margin:0.85rem 0 0;padding-left:1.15rem;color:var(--text-secondary);font-size:0.92rem;">
        ${bullets}
      </ul>
    </article>
  `;
}

function resInfoBuildTrackButtons(matchedTracks) {
  return matchedTracks
    .map(
      (t) => `
      <button type="button" class="btn btn-secondary" data-info-open-track="${escapeHtml(t.id)}">
        <span>${escapeHtml(t.title)}</span>
        <span aria-hidden="true">&#8594;</span>
      </button>
    `
    )
    .join('');
}

function resInfoBuildTogglesSection(togglesSummary) {
  if (!togglesSummary) return '';
  const renderRows = (items, isRisk) =>
    (items || [])
      .map(
        (item) => `
        <div class="info-toggle-item">
          <div class="solo-card-meta" style="margin-bottom:0.35rem;">
            <strong style="font-family:var(--font-display);font-size:1rem;color:${isRisk ? '#fda4af' : '#6ee7b7'};">
              ${escapeHtml(item.setting)}
            </strong>
            <code class="control-id-badge">${escapeHtml(item.state)}</code>
          </div>
          <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--accent-cyan);margin:0 0 0.35rem;word-break:break-word;">
            ${escapeHtml(item.path)}
          </p>
          <p style="margin:0;color:var(--text-secondary);font-size:0.91rem;">
            ${escapeHtml(item.detail)}
          </p>
        </div>
      `
      )
      .join('');

  const untouchedRows = (togglesSummary.untouched || [])
    .map(
      (u) => `
      <div class="info-toggle-item">
        <strong style="display:block;font-family:var(--font-display);font-size:0.98rem;color:var(--text-primary);margin-bottom:0.25rem;">
          ${escapeHtml(u.setting)}
        </strong>
        <p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">
          ${escapeHtml(u.detail)}
        </p>
      </div>
    `
    )
    .join('');

  return `
    <div class="section-head" style="margin-bottom:1.25rem;">
      <span class="eyebrow">${escapeHtml(togglesSummary.eyebrow || 'System State Changes')}</span>
      <h2 class="section-title" style="font-size:clamp(1.35rem,2.4vw,1.9rem);">
        ${escapeHtml(togglesSummary.heading || 'Exact Toggles Turned On, Bypassed & Left Untouched')}
      </h2>
    </div>

    <div class="grid-2" style="margin-bottom:1.35rem;">
      <article class="posture-card glass-panel hud-frame is-safe">
        <span class="tag-chip is-safe">${escapeHtml(togglesSummary.onChip || 'Turned On / Enforced')}</span>
        <h3 style="font-size:1.18rem;margin:0.65rem 0 0.85rem;color:#6ee7b7;">
          ${escapeHtml(togglesSummary.onHeading || 'Active Protections Applied by This Artifact')}
        </h3>
        <div class="info-toggle-list">
          ${renderRows(togglesSummary.turnedOn, false)}
        </div>
      </article>

      <article class="posture-card glass-panel hud-frame is-risk">
        <span class="tag-chip is-risk">${escapeHtml(togglesSummary.offChip || 'Turned Off / Blocked')}</span>
        <h3 style="font-size:1.18rem;margin:0.65rem 0 0.85rem;color:#fda4af;">
          ${escapeHtml(togglesSummary.offHeading || 'Weak Defaults Disabled & Unsafe Flags Restricted')}
        </h3>
        <div class="info-toggle-list">
          ${renderRows(togglesSummary.turnedOff, true)}
        </div>
      </article>
    </div>

    ${
      untouchedRows
        ? `
      <article class="card-pad glass-panel hud-frame" style="margin-bottom:2.25rem;">
        <span class="tag-chip">${escapeHtml(togglesSummary.untouchedChip || 'Explicitly Untouched • Zero Invasive Access')}</span>
        <h3 style="font-size:1.15rem;margin:0.7rem 0 0.9rem;color:var(--text-primary);">
          ${escapeHtml(togglesSummary.untouchedHeading || 'What This Artifact Never Modifies on Your Personal Device')}
        </h3>
        <div class="grid-2">
          ${untouchedRows}
        </div>
      </article>
    `
        : ''
    }
  `;
}

function resInfoBuildElementCards(elements, resource) {
  if (!Array.isArray(elements) || !elements.length) return '';
  const eyebrow = (resource && resource.elementsSectionEyebrow) || 'Main-Point-by-Main-Point Script & Config Anatomy';
  const title = (resource && resource.elementsSectionTitle) || 'Every Directive & Module Inside the Artifact Explained';
  const cards = elements
    .map((el) => {
      const elementLinks = Array.isArray(el.deepLinks)
        ? el.deepLinks
        : el.deepLinkHref
          ? [{ href: el.deepLinkHref, label: el.deepLinkLabel || 'Open Deep-Dive Brief' }]
          : [];
      const linksHtml = elementLinks.length
        ? `
          <div class="info-element-link-row">
            ${elementLinks
              .map(
                (dl) => `
              <a href="${escapeHtml(dl.href)}" class="btn-info-pill">
                <span>${escapeHtml(dl.label || 'Open Deep-Dive Brief')}</span>
                <span aria-hidden="true">&#8594;</span>
              </a>
            `
              )
              .join('')}
          </div>
        `
        : '';
      return `
      <article class="info-stage-card glass-panel hud-frame">
        <div class="solo-card-meta" style="margin-bottom:0.4rem;">
          <span class="tag-chip">Element ${escapeHtml(el.number)} &bull; ${escapeHtml(el.xmlKey)}</span>
          <code class="control-id-badge">${escapeHtml(el.controlIds)}</code>
        </div>
        <h3 style="font-size:1.28rem;margin:0.4rem 0 0.65rem;color:var(--accent-ion);">
          ${escapeHtml(el.title)}
        </h3>
        ${
          el.snippet
            ? `<pre class="info-code-block"><code>${escapeHtml(el.snippet)}</code></pre>`
            : ''
        }
        <p style="margin:0 0 0.55rem;color:var(--text-secondary);font-size:0.94rem;">
          <strong style="color:var(--accent-cyan);">What This Element Does:</strong> ${escapeHtml(el.whatItDoes)}
        </p>
        <p style="margin:0;color:var(--text-muted);font-size:0.91rem;">
          <strong style="color:#6ee7b7;">Hardening Focus:</strong> ${escapeHtml(el.hardeningFocus)}
        </p>
        ${linksHtml}
      </article>
    `;
    })
    .join('');

  return `
    <div class="section-head" style="margin-bottom:1.25rem;">
      <span class="eyebrow">${escapeHtml(eyebrow)}</span>
      <h2 class="section-title" style="font-size:clamp(1.35rem,2.4vw,1.9rem);">
        ${escapeHtml(title)}
      </h2>
    </div>
    <div class="solo-pairs-stack" style="margin-bottom:2.25rem;">
      ${cards}
    </div>
  `;
}

function resInfoBuildOtherResources(allResources, currentSlug, fromTrackId) {
  const others = (allResources || []).filter((r) => r.slug !== currentSlug);
  if (!others.length) return '';
  const suffix = fromTrackId ? `?from=${encodeURIComponent(fromTrackId)}` : '';
  return others
    .map(
      (r) => `
      <a href="#/info/${escapeHtml(r.slug)}${suffix}" class="btn btn-secondary">
        <span>&#9432; Info: ${escapeHtml(r.shortLabel)}</span>
        <span aria-hidden="true">&#8594;</span>
      </a>
    `
    )
    .join('');
}

export function renderResourceInfoPage(containerEl, resource, options) {
  if (!containerEl || !resource) return;

  const opts = options || {};
  const allTracks = Array.isArray(opts.allTracks) ? opts.allTracks : [];
  const allResources = Array.isArray(opts.allResources) ? opts.allResources : [];
  const fromTrack = opts.fromTrack
    ? allTracks.find((t) => t.id === opts.fromTrack)
    : null;
  const matchedTracks = (resource.relatedTrackIds || [])
    .map((tid) => allTracks.find((t) => t.id === tid))
    .filter(Boolean);

  const prob = resource.problemStatement || {};
  const probParagraphs = (prob.paragraphs || [])
    .map(
      (p) =>
        `<p style="color:var(--text-secondary);font-size:0.98rem;max-width:78ch;margin:0 0 0.85rem;">${escapeHtml(p)}</p>`
    )
    .join('');

  containerEl.innerHTML = `
    <section class="solo-page-section">
      <div class="container">
        <div class="solo-topbar">
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
            ${
              fromTrack
                ? `
              <button type="button" class="btn btn-secondary" data-info-back-track="${escapeHtml(fromTrack.id)}">
                <span aria-hidden="true">&#8592;</span>
                <span>Back to ${escapeHtml(fromTrack.title)}</span>
              </button>
            `
                : ''
            }
            <button type="button" class="btn btn-secondary" data-info-back-tracks>
              ${fromTrack ? 'All Device Tracks' : '&#8592; Back to Device Tracks'}
            </button>
          </div>
          <span class="solo-breadcrumb">
            Guardian Hygiene / Resource Info / ${escapeHtml(resource.filename)}
          </span>
        </div>

        <article class="posture-shell glass-strong hud-frame" style="margin-bottom:2rem;">
          <div class="solo-card-meta" style="margin-bottom:0.55rem;">
            <span class="eyebrow" style="margin:0;">${escapeHtml(resource.eyebrow)}</span>
            <span class="tag-chip">${escapeHtml(resource.badge)}</span>
          </div>
          <h1 class="section-title grad-text" style="margin-bottom:0.5rem;">
            ${escapeHtml(resource.title)}
          </h1>
          <p style="font-size:1.08rem;color:var(--text-primary);max-width:72ch;margin:0 0 0.75rem;font-weight:500;">
            ${escapeHtml(resource.subtitle)}
          </p>
          <p style="font-family:var(--font-mono);font-size:0.79rem;color:var(--accent-cyan);margin:0 0 1.15rem;">
            ${escapeHtml(resource.metrics)} &nbsp;&bull;&nbsp; Path: ${escapeHtml(resource.repoPath)}
          </p>
          <p style="color:var(--text-secondary);font-size:0.98rem;max-width:78ch;margin:0 0 1.4rem;">
            ${escapeHtml(resource.summary)}
          </p>

          <div style="display:flex;flex-wrap:wrap;gap:0.85rem;align-items:center;">
            <button type="button" class="btn btn-primary" data-resource-download="${escapeHtml(resource.downloadId)}">
              Download ${escapeHtml(resource.filename)}
            </button>
            ${
              resource.relatedPostureSlug
                ? `
              <button type="button" class="btn btn-secondary" data-resource-open-posture="${escapeHtml(resource.relatedPostureSlug)}">
                <span>${escapeHtml(resource.relatedPostureLabel || 'Inspect Mobile Baseband Posture Brief')}</span>
                <span aria-hidden="true">&#8594;</span>
              </button>
            `
                : ''
            }
          </div>
          ${renderHashWidgetHtml({ id: resource.downloadId, filename: resource.filename }, { idPrefix: 'info-hero', standalone: true })}
          <div style="margin-top:0.55rem;">
            <a href="#/feedback?asset=${encodeURIComponent(resource.downloadId)}" class="feedback-link">Report an issue or give feedback on this download</a>
          </div>
          <div id="resource-download-status" class="download-status" role="status" aria-live="polite"></div>
        </article>

        <div class="section-head" style="margin-bottom:1.35rem;">
          <span class="eyebrow">${escapeHtml(prob.eyebrow || 'Problem Statement & Threat Model')}</span>
          <h2 class="section-title" style="font-size:clamp(1.4rem,2.5vw,2rem);">
            ${escapeHtml(prob.headline || '')}
          </h2>
          <p class="section-sub" style="margin-bottom:1rem;">
            ${escapeHtml(prob.lead || '')}
          </p>
          ${probParagraphs}
        </div>

        <div class="grid-2" style="margin-bottom:2.25rem;">
          ${resInfoBuildThreatCards(prob.threatVectors)}
        </div>

        ${resInfoBuildTogglesSection(resource.togglesSummary)}
        ${resInfoBuildElementCards(resource.elementBreakdown, resource)}

        <div class="section-head" style="margin-bottom:1.25rem;">
          <span class="eyebrow">Purpose &amp; Operational Design</span>
          <h2 class="section-title" style="font-size:clamp(1.35rem,2.4vw,1.9rem);">
            Why This Resource Is Structured This Way
          </h2>
        </div>

        <div class="grid-2" style="margin-bottom:2.25rem;">
          ${resInfoBuildDesignCards(resource.purposeAndDesign)}
        </div>

        <div class="section-head" style="margin-bottom:1.25rem;">
          <span class="eyebrow">${escapeHtml(resource.stagesSectionEyebrow || 'Annotated 3-Stage Walkthrough')}</span>
          <h2 class="section-title" style="font-size:clamp(1.35rem,2.4vw,1.9rem);">
            ${escapeHtml(resource.stagesSectionTitle || 'Pre-Departure, In-Transit & Post-Return Actions Explained')}
          </h2>
        </div>

        <div class="solo-pairs-stack" style="margin-bottom:2.25rem;">
          ${resInfoBuildStageCards(resource.stages)}
        </div>

        ${
          resource.platformNotes
            ? `
          <div class="section-head" style="margin-bottom:1.25rem;">
            <span class="eyebrow">Platform-Specific Field Notes</span>
            <h2 class="section-title" style="font-size:clamp(1.3rem,2.2vw,1.8rem);">
              iOS &amp; Android Sequencing Differences
            </h2>
          </div>
          <div class="grid-2" style="margin-bottom:2rem;">
            ${resInfoBuildPlatformCard(resource.platformNotes.ios, '')}
            ${resInfoBuildPlatformCard(resource.platformNotes.android, 'is-safe')}
          </div>
        `
            : ''
        }

        <div class="boundary-callout glass-panel" style="margin-top:0;margin-bottom:2rem;">
          <strong style="display:block;font-family:var(--font-display);margin-bottom:0.35rem;color:#6ee7b7;">
            ${escapeHtml(resource.safetyTitle || 'Lightweight Stability, Full Reversibility & Strict Personal/BYOD Guarantee')}
          </strong>
          <span style="color:var(--text-secondary);font-size:0.95rem;">
            ${escapeHtml(resource.safetyAndRollback)}
          </span>
        </div>

        <article class="card-pad glass-panel hud-frame">
          <span class="eyebrow" style="margin-bottom:0.4rem;">Ready to Apply or Share With Your Unit</span>
          <h3 style="margin-bottom:0.85rem;font-size:1.2rem;">
            ${escapeHtml(resource.ctaTitle || 'Download Resource or Open Companion OS Playbooks')}
          </h3>
          <div style="display:flex;flex-wrap:wrap;gap:0.8rem;">
            <button type="button" class="btn btn-primary" data-resource-download="${escapeHtml(resource.downloadId)}">
              Download ${escapeHtml(resource.filename)}
            </button>
            ${resInfoBuildTrackButtons(matchedTracks)}
            ${resInfoBuildOtherResources(allResources, resource.slug, opts.fromTrack)}
          </div>
          ${renderHashWidgetHtml({ id: resource.downloadId, filename: resource.filename }, { idPrefix: 'info-cta', standalone: true })}
          <div style="margin-top:0.65rem;">
            <a href="#/feedback?asset=${encodeURIComponent(resource.downloadId)}" class="feedback-link">Report an issue or give feedback on this download</a>
          </div>
          ${
            resource.companionDownload
              ? `
          <div style="margin-top:1.15rem;padding-top:1.1rem;border-top:1px solid rgba(148,163,184,0.2);">
            <span class="eyebrow" style="margin-bottom:0.35rem;">Companion Pre-TDY Automation Script</span>
            <p style="color:var(--text-secondary);font-size:0.9rem;margin:0 0 0.7rem;max-width:74ch;">
              ${escapeHtml(resource.companionDownload.note || '')}
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:0.8rem;align-items:center;">
              <button type="button" class="btn btn-secondary" data-resource-download="${escapeHtml(resource.companionDownload.id)}" data-resource-filename="${escapeHtml(resource.companionDownload.filename)}">
                ${escapeHtml(resource.companionDownload.label || 'Download ' + resource.companionDownload.filename)}
              </button>
              <a href="#/feedback?asset=${encodeURIComponent(resource.companionDownload.id)}" class="feedback-link">Feedback on this script</a>
            </div>
            ${renderHashWidgetHtml({ id: resource.companionDownload.id, filename: resource.companionDownload.filename }, { idPrefix: 'info-companion', standalone: true })}
            <div id="companion-download-status" class="download-status" role="status" aria-live="polite"></div>
          </div>
          `
              : ''
          }
        </article>

        <nav class="solo-bottom-nav glass-panel" aria-label="Bottom page navigation">
          <div class="solo-bottom-nav-group">
            <button type="button" class="btn btn-primary" data-info-back-home>
              <span aria-hidden="true">&#8592;</span>
              <span>Back to Home</span>
            </button>
            <a href="#/feedback?page=${encodeURIComponent('/info/' + resource.slug)}" class="feedback-link">Feedback</a>
            ${
              fromTrack
                ? `
              <button type="button" class="btn btn-secondary" data-info-back-track="${escapeHtml(fromTrack.id)}">
                <span>Back to ${escapeHtml(fromTrack.title)}</span>
              </button>
            `
                : ''
            }
            <button type="button" class="btn btn-secondary" data-info-back-tracks>
              All Device Tracks
            </button>
          </div>
          <button type="button" class="btn btn-secondary" data-scroll-top>
            <span aria-hidden="true">&#8593;</span>
            <span>Back to Top</span>
          </button>
        </nav>
      </div>
    </section>
  `;

  containerEl.querySelectorAll('[data-info-back-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tid = btn.getAttribute('data-info-back-track');
      if (typeof opts.onBackToTrack === 'function') opts.onBackToTrack(tid);
    });
  });

  containerEl.querySelectorAll('[data-info-back-tracks]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (typeof opts.onBackToTracks === 'function') opts.onBackToTracks();
    });
  });

  containerEl.querySelectorAll('[data-info-back-home]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (typeof opts.onBackToHome === 'function') opts.onBackToHome();
    });
  });

  containerEl.querySelectorAll('[data-scroll-top]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  const postureBtn = containerEl.querySelector('[data-resource-open-posture]');
  if (postureBtn) {
    postureBtn.addEventListener('click', () => {
      const slug = postureBtn.getAttribute('data-resource-open-posture');
      if (typeof opts.onOpenPosture === 'function') opts.onOpenPosture(slug);
    });
  }

  containerEl.querySelectorAll('[data-info-open-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tid = btn.getAttribute('data-info-open-track');
      if (typeof opts.onOpenRelatedTrack === 'function') opts.onOpenRelatedTrack(tid);
    });
  });

  const dlStatusEl = containerEl.querySelector('#resource-download-status');
  const companionStatusEl = containerEl.querySelector('#companion-download-status');
  containerEl.querySelectorAll('[data-resource-download]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-resource-download') || resource.downloadId;
      const targetFilename = btn.getAttribute('data-resource-filename') || resource.filename;
      const targetStatusEl = targetId === resource.downloadId ? dlStatusEl : (companionStatusEl || dlStatusEl);
      downloadGuardianAsset(
        { id: targetId, filename: targetFilename },
        targetStatusEl
      );
    });
  });

  wireHashWidgets(containerEl);
}
