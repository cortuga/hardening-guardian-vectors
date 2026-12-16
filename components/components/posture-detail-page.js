// Full-page solo deep-dive breakdown renderers for segments (#/posture/<slug>)
// and individual issue-mitigation pairs (#/posture/<slug>/<item-id>).
import { escapeHtml } from '../js/dom-utils.js';

function buildRelatedTrackButtons(matchedTracks) {
  return matchedTracks
    .map(
      (t) => `
      <button type="button" class="btn btn-secondary" data-solo-open-track="${escapeHtml(t.id)}">
        <span>${escapeHtml(t.title)}</span>
        <span aria-hidden="true">&#8594;</span>
      </button>
    `
    )
    .join('');
}

function soloBuildBottomHomeNav(homeAttr, secondaryButtonsHtml, pagePath) {
  const feedbackHref = `#/feedback?page=${encodeURIComponent(pagePath || 'posture')}`;
  return `
    <nav class="solo-bottom-nav glass-panel" aria-label="Bottom page navigation">
      <div class="solo-bottom-nav-group">
        <button type="button" class="btn btn-primary" ${homeAttr}>
          <span aria-hidden="true">&#8592;</span>
          <span>Back to Home</span>
        </button>
        ${secondaryButtonsHtml || ''}
        <a href="${feedbackHref}" class="feedback-link">Feedback</a>
      </div>
      <button type="button" class="btn btn-secondary" data-scroll-top>
        <span aria-hidden="true">&#8593;</span>
        <span>Back to Top</span>
      </button>
    </nav>
  `;
}

export function renderPostureDetailPage(containerEl, detail, options) {
  if (!containerEl || !detail) return;

  const opts = options || {};
  const mode = opts.mode === 'exposed' ? 'exposed' : 'hardened';
  const isHardened = mode === 'hardened';
  const allDetails = Array.isArray(opts.allDetails) ? opts.allDetails : [detail];
  const allTracks = Array.isArray(opts.allTracks) ? opts.allTracks : [];

  const idx = allDetails.findIndex((d) => d.slug === detail.slug);
  const prevSeg = allDetails[(idx - 1 + allDetails.length) % allDetails.length];
  const nextSeg = allDetails[(idx + 1) % allDetails.length];

  const activeHeadline = isHardened ? detail.hardenedState : detail.exposedState;

  // Render every paired Stock Issue and Guardian Mitigation with a prominent visible, clickable <h3> heading.
  const pairsHtml = (detail.pairs || [])
    .map((pair, i) => {
      const issueHref = `#/posture/${escapeHtml(detail.slug)}/${escapeHtml(pair.id)}?mode=exposed`;
      const fixHref = `#/posture/${escapeHtml(detail.slug)}/${escapeHtml(pair.id)}?mode=hardened`;
      return `
      <div class="solo-pair-row">
        <article class="posture-card glass-panel hud-frame is-risk ${isHardened ? 'is-dimmed-col' : 'is-focused-col'}">
          <div class="solo-card-meta">
            <span class="tag-chip is-risk">Stock Issue #${i + 1}</span>
            <code class="control-id-badge">${escapeHtml(pair.controlIds)}</code>
          </div>
          <h3 class="posture-card-heading">
            <a href="${issueHref}" class="posture-heading-link is-risk" data-pair-id="${escapeHtml(pair.id)}">
              <span>${escapeHtml(pair.issueTitle)}</span>
              <span class="posture-heading-arrow" aria-hidden="true">&#8594;</span>
            </a>
          </h3>
          <p style="margin:0;color:var(--text-secondary);font-size:0.94rem;">${escapeHtml(pair.issueSummary)}</p>
          <a href="${issueHref}" class="posture-cue-link">Open solo issue &amp; fix brief &#8594;</a>
        </article>

        <article class="posture-card glass-panel hud-frame is-safe ${isHardened ? 'is-focused-col' : 'is-dimmed-col'}">
          <div class="solo-card-meta">
            <span class="tag-chip is-safe">Guardian Mitigation #${i + 1}</span>
            <code class="control-id-badge">${escapeHtml(pair.controlIds)}</code>
          </div>
          <h3 class="posture-card-heading">
            <a href="${fixHref}" class="posture-heading-link is-safe" data-pair-id="${escapeHtml(pair.id)}">
              <span>${escapeHtml(pair.mitigationTitle)}</span>
              <span class="posture-heading-arrow" aria-hidden="true">&#8594;</span>
            </a>
          </h3>
          <p style="margin:0;color:var(--text-secondary);font-size:0.94rem;">${escapeHtml(pair.mitigationSummary)}</p>
          <a href="${fixHref}" class="posture-cue-link">Inspect implementation &amp; rollback &#8594;</a>
        </article>
      </div>
    `;
    })
    .join('');

  const controlsHtml = (detail.controls || [])
    .map(
      (c) => `
      <div class="posture-card glass-panel">
        <div class="solo-card-meta">
          <strong style="font-family:var(--font-display);font-size:1.05rem;color:var(--text-primary);">${escapeHtml(c.platform)}</strong>
          <code class="control-id-badge">${escapeHtml(c.ids)}</code>
        </div>
        <p style="margin:0.45rem 0 0;color:var(--text-secondary);font-size:0.93rem;">${escapeHtml(c.detail)}</p>
      </div>
    `
    )
    .join('');

  const matchedTracks = (detail.relatedTrackIds || [])
    .map((tid) => allTracks.find((t) => t.id === tid))
    .filter(Boolean);

  containerEl.innerHTML = `
    <section class="solo-page-section">
      <div class="container">
        <div class="solo-topbar">
          <button type="button" class="btn btn-secondary" data-solo-back>
            <span aria-hidden="true">&#8592;</span>
            <span>Back to Posture Comparison</span>
          </button>
          <span class="solo-breadcrumb">
            Guardian Hygiene / Posture Breakdown / ${escapeHtml(detail.area)}
          </span>
        </div>

        <article class="posture-shell glass-strong hud-frame" style="margin-bottom:1.85rem;">
          <div class="posture-top" style="margin-bottom:1.25rem;">
            <div>
              <div class="solo-card-meta" style="margin-bottom:0.45rem;">
                <span class="eyebrow" style="margin:0;">${escapeHtml(detail.area)} (1 of ${allDetails.length} Categories)</span>
                <a href="#posture" class="posture-cue-link" style="margin:0;">&#8592; View All ${allDetails.length} Posture Cards</a>
              </div>
              <h1 class="section-title" style="margin-bottom:0.35rem;color:${isHardened ? '#6ee7b7' : '#fda4af'};">
                ${escapeHtml(activeHeadline)}
              </h1>
              <p style="font-family:var(--font-mono);font-size:0.78rem;color:var(--text-muted);margin:0;">
                Stock Exposure: ${escapeHtml(detail.exposedState)} &nbsp;&bull;&nbsp; Hardened Solution: ${escapeHtml(detail.hardenedState)}
              </p>
            </div>

            <div class="mode-switch" role="group" aria-label="Switch Breakdown Focus">
              <button type="button" class="mode-btn is-exposed" data-solo-mode="exposed" aria-pressed="${!isHardened}">
                Stock Default Issue
              </button>
              <button type="button" class="mode-btn is-hardened" data-solo-mode="hardened" aria-pressed="${isHardened}">
                Guardian Solution
              </button>
            </div>
          </div>

          <p style="font-size:1.05rem;color:var(--text-secondary);max-width:74ch;margin:0 0 1.25rem;">
            ${escapeHtml(detail.lead)}
          </p>

          <div class="boundary-callout glass-panel" style="margin-top:0;">
            <strong style="display:block;font-family:var(--font-display);margin-bottom:0.25rem;color:var(--accent-cyan);">
              Time-Horizon &amp; Dwell-Time Impact
            </strong>
            <span style="color:var(--text-secondary);font-size:0.95rem;">
              ${escapeHtml(detail.dwellImpact)}
            </span>
          </div>
        </article>

        <div class="section-head" style="margin-bottom:1.35rem;">
          <span class="eyebrow">Paired Vulnerability-to-Mitigation Mapping</span>
          <h2 class="section-title" style="font-size:clamp(1.35rem,2.4vw,1.9rem);">
            Click Any Issue or Mitigation Heading for Its Dedicated Technical Brief
          </h2>
        </div>

        <div class="solo-pairs-stack" style="margin-bottom:2rem;">
          ${pairsHtml}
        </div>

        <div class="section-head" style="margin-bottom:1.15rem;">
          <span class="eyebrow">Implemented Safeguards Across Operating Systems</span>
          <h2 class="section-title" style="font-size:clamp(1.3rem,2.2vw,1.75rem);">
            Verified Control Matrix Mapping
          </h2>
        </div>

        <div class="grid-2" style="margin-bottom:1.75rem;">
          ${controlsHtml}
        </div>

        <div class="grid-2" style="margin-bottom:2rem;">
          <article class="card-pad glass-panel">
            <span class="tag-chip">Performance &amp; Daily Usability</span>
            <p style="margin:0.85rem 0 0;color:var(--text-secondary);font-size:0.95rem;">
              ${escapeHtml(detail.usabilityNote)}
            </p>
          </article>
          <article class="card-pad glass-panel">
            <span class="tag-chip is-safe">Lightweight Stability &amp; Full Reversibility</span>
            <p style="margin:0.85rem 0 0;color:var(--text-secondary);font-size:0.95rem;">
              ${escapeHtml(detail.rollbackNote)}
            </p>
          </article>
        </div>

        ${
          matchedTracks.length
            ? `
          <article class="card-pad glass-panel hud-frame" style="margin-bottom:2rem;">
            <span class="eyebrow" style="margin-bottom:0.4rem;">Deploy or Download Relevant Tracks</span>
            <h3 style="margin-bottom:0.85rem;font-size:1.2rem;">Open Matching Script Bundles &amp; Playbooks</h3>
            <div style="display:flex;flex-wrap:wrap;gap:0.8rem;">
              ${buildRelatedTrackButtons(matchedTracks)}
            </div>
          </article>
        `
            : ''
        }

        <div class="solo-nav-row glass-panel">
          <button type="button" class="btn btn-secondary" data-solo-nav="${escapeHtml(prevSeg.slug)}">
            <span aria-hidden="true">&#8592;</span>
            <span>Previous: ${escapeHtml(prevSeg.area)}</span>
          </button>
          <button type="button" class="btn btn-primary" data-solo-nav="${escapeHtml(nextSeg.slug)}">
            <span>Next: ${escapeHtml(nextSeg.area)}</span>
            <span aria-hidden="true">&#8594;</span>
          </button>
        </div>

        ${soloBuildBottomHomeNav(
          'data-solo-back-home',
          '<button type="button" class="btn btn-secondary" data-solo-back>Back to Posture Comparison</button>',
          `/posture/${detail.slug}`
        )}
      </div>
    </section>
  `;

  containerEl.querySelectorAll('[data-solo-back]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (typeof opts.onBackToOverview === 'function') opts.onBackToOverview();
    });
  });

  containerEl.querySelectorAll('[data-solo-back-home]').forEach((btn) => {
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

  containerEl.querySelectorAll('[data-solo-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextMode = btn.getAttribute('data-solo-mode');
      if (typeof opts.onSwitchMode === 'function') opts.onSwitchMode(detail.slug, nextMode);
    });
  });

  containerEl.querySelectorAll('[data-solo-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetSlug = btn.getAttribute('data-solo-nav');
      if (typeof opts.onNavigateSegment === 'function') opts.onNavigateSegment(targetSlug, mode);
    });
  });

  containerEl.querySelectorAll('[data-solo-open-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tid = btn.getAttribute('data-solo-open-track');
      if (typeof opts.onOpenRelatedTrack === 'function') opts.onOpenRelatedTrack(tid);
    });
  });
}

// Dedicated solo page helpers for optional deep-dive technical & Guardian training blocks.
function soloBuildExtendedProblemSection(ext) {
  if (!ext) return '';
  const paragraphsHtml = (ext.paragraphs || [])
    .map(
      (p) => `<p style="color:var(--text-secondary);font-size:0.97rem;max-width:78ch;margin:0 0 0.85rem;">${escapeHtml(p)}</p>`
    )
    .join('');
  const cardsHtml = (ext.gapCards || [])
    .map(
      (g) => `
      <article class="posture-card glass-panel hud-frame is-risk">
        <div class="solo-card-meta">
          <span class="tag-chip is-risk">${escapeHtml(g.tag)}</span>
          <code class="control-id-badge">${escapeHtml(g.controlIds)}</code>
        </div>
        <h3 style="font-size:1.12rem;margin:0.5rem 0 0.45rem;color:#fda4af;">
          ${escapeHtml(g.title)}
        </h3>
        <p style="margin:0;color:var(--text-secondary);font-size:0.93rem;">
          ${escapeHtml(g.body)}
        </p>
      </article>
    `
    )
    .join('');

  return `
    <div class="section-head" style="margin-bottom:1.25rem;">
      <span class="eyebrow">${escapeHtml(ext.eyebrow || 'Expanded Problem Statement')}</span>
      <h2 class="section-title" style="font-size:clamp(1.35rem,2.4vw,1.9rem);">
        ${escapeHtml(ext.headline || '')}
      </h2>
      <p class="section-sub" style="margin-bottom:1rem;">
        ${escapeHtml(ext.lead || '')}
      </p>
      ${paragraphsHtml}
    </div>
    <div class="grid-2" style="margin-bottom:2rem;">
      ${cardsHtml}
    </div>
  `;
}

function soloBuildArchivingPipelineSection(pipe) {
  if (!pipe) return '';
  const stepsHtml = (pipe.steps || [])
    .map(
      (s) => `
      <article class="card-pad glass-panel hud-frame">
        <div class="solo-card-meta" style="margin-bottom:0.45rem;">
          <span class="tag-chip">Step ${escapeHtml(s.number)} &bull; ${escapeHtml(s.tag)}</span>
          <code class="control-id-badge">${escapeHtml(s.controlIds)}</code>
        </div>
        <h3 style="font-size:1.14rem;margin:0.5rem 0 0.45rem;color:var(--accent-ion);">
          ${escapeHtml(s.title)}
        </h3>
        <p style="margin:0;color:var(--text-secondary);font-size:0.93rem;">
          ${escapeHtml(s.detail)}
        </p>
      </article>
    `
    )
    .join('');

  return `
    <div class="section-head" style="margin-bottom:1.25rem;">
      <span class="eyebrow">${escapeHtml(pipe.eyebrow || '12-Month Archiving Architecture')}</span>
      <h2 class="section-title" style="font-size:clamp(1.35rem,2.4vw,1.9rem);">
        ${escapeHtml(pipe.headline || '')}
      </h2>
      <p class="section-sub">
        ${escapeHtml(pipe.lead || '')}
      </p>
    </div>
    <div class="grid-2" style="margin-bottom:2rem;">
      ${stepsHtml}
    </div>
  `;
}

function soloBuildGuardianTrainingSection(training) {
  if (!training) return '';
  const paragraphsHtml = (training.paragraphs || [])
    .map(
      (p) => `<p style="color:var(--text-secondary);font-size:0.97rem;max-width:78ch;margin:0 0 0.85rem;">${escapeHtml(p)}</p>`
    )
    .join('');
  const cardsHtml = (training.skillCards || [])
    .map(
      (sc) => `
      <article class="posture-card glass-panel hud-frame is-safe">
        <div class="solo-card-meta">
          <span class="tag-chip is-safe">${escapeHtml(sc.badge)}</span>
          <code class="control-id-badge">${escapeHtml(sc.controlIds)}</code>
        </div>
        <h3 style="font-size:1.12rem;margin:0.5rem 0 0.45rem;color:#6ee7b7;">
          ${escapeHtml(sc.title)}
        </h3>
        <p style="margin:0;color:var(--text-secondary);font-size:0.93rem;">
          ${escapeHtml(sc.body)}
        </p>
      </article>
    `
    )
    .join('');

  return `
    <div class="section-head" style="margin-bottom:1.25rem;">
      <span class="eyebrow">${escapeHtml(training.eyebrow || 'Cyber Guardian Readiness')}</span>
      <h2 class="section-title" style="font-size:clamp(1.35rem,2.4vw,1.9rem);">
        ${escapeHtml(training.headline || '')}
      </h2>
      <p class="section-sub" style="margin-bottom:1rem;">
        ${escapeHtml(training.lead || '')}
      </p>
      ${paragraphsHtml}
    </div>
    <div class="grid-2" style="margin-bottom:2rem;">
      ${cardsHtml}
    </div>
  `;
}

// Dedicated solo page for one paired Stock Issue <-> Guardian Mitigation (#/posture/<slug>/<item-id>).
export function renderPostureItemPage(containerEl, detail, pair, options) {
  if (!containerEl || !detail || !pair) return;

  const opts = options || {};
  const mode = opts.mode === 'exposed' ? 'exposed' : 'hardened';
  const isHardened = mode === 'hardened';
  const pairs = Array.isArray(detail.pairs) ? detail.pairs : [pair];
  const allTracks = Array.isArray(opts.allTracks) ? opts.allTracks : [];

  const idx = pairs.findIndex((p) => p.id === pair.id);
  const prevPair = pairs[(idx - 1 + pairs.length) % pairs.length];
  const nextPair = pairs[(idx + 1) % pairs.length];

  const activeHeadline = isHardened ? pair.mitigationTitle : pair.issueTitle;
  const matchedTracks = (detail.relatedTrackIds || [])
    .map((tid) => allTracks.find((t) => t.id === tid))
    .filter(Boolean);

  containerEl.innerHTML = `
    <section class="solo-page-section">
      <div class="container">
        <div class="solo-topbar">
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
            <button type="button" class="btn btn-secondary" data-item-back-segment>
              <span aria-hidden="true">&#8592;</span>
              <span>Back to ${escapeHtml(detail.area)}</span>
            </button>
            <button type="button" class="btn btn-secondary" data-item-back-overview>
              Overview
            </button>
          </div>
          <span class="solo-breadcrumb">
            Guardian Hygiene / ${escapeHtml(detail.area)} / ${escapeHtml(activeHeadline)}
          </span>
        </div>

        <article class="posture-shell glass-strong hud-frame" style="margin-bottom:1.85rem;">
          <div class="posture-top" style="margin-bottom:1.25rem;">
            <div>
              <div class="solo-card-meta" style="margin-bottom:0.55rem;">
                <span class="eyebrow" style="margin:0;">${escapeHtml(detail.area)} &bull; Pair ${idx + 1} of ${pairs.length}</span>
                <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.6rem;">
                  <code class="control-id-badge">${escapeHtml(pair.controlIds)}</code>
                  <a href="#posture" class="posture-cue-link" style="margin:0;">&#8592; All 5 Posture Cards</a>
                </div>
              </div>
              <h1 class="section-title" style="margin-bottom:0.35rem;color:${isHardened ? '#6ee7b7' : '#fda4af'};">
                ${escapeHtml(activeHeadline)}
              </h1>
              <p style="font-family:var(--font-mono);font-size:0.78rem;color:var(--text-muted);margin:0;">
                Stock Issue: ${escapeHtml(pair.issueTitle)} &nbsp;&bull;&nbsp; Guardian Mitigation: ${escapeHtml(pair.mitigationTitle)}
              </p>
            </div>

            <div class="mode-switch" role="group" aria-label="Switch Item Focus">
              <button type="button" class="mode-btn is-exposed" data-item-mode="exposed" aria-pressed="${!isHardened}">
                Stock Issue Focus
              </button>
              <button type="button" class="mode-btn is-hardened" data-item-mode="hardened" aria-pressed="${isHardened}">
                Guardian Solution Focus
              </button>
            </div>
          </div>

          <div class="solo-pair-row">
            <div class="posture-card glass-panel hud-frame is-risk ${isHardened ? 'is-dimmed-col' : 'is-focused-col'}">
              <span class="tag-chip is-risk">Stock Default Vulnerability</span>
              <h2 style="font-size:1.2rem;margin:0.65rem 0 0.45rem;color:#fda4af;">${escapeHtml(pair.issueTitle)}</h2>
              <p style="margin:0 0 0.85rem;color:var(--text-secondary);font-size:0.95rem;">${escapeHtml(pair.issueSummary)}</p>
              <div style="padding-top:0.75rem;border-top:1px solid var(--border-glass);">
                <span style="display:block;font-family:var(--font-mono);font-size:0.7rem;color:var(--status-risk);text-transform:uppercase;margin-bottom:0.3rem;">
                  How Adversaries Exploit This Default
                </span>
                <p style="margin:0;color:var(--text-secondary);font-size:0.92rem;">${escapeHtml(pair.adversaryPlaybook)}</p>
              </div>
            </div>

            <div class="posture-card glass-panel hud-frame is-safe ${isHardened ? 'is-focused-col' : 'is-dimmed-col'}">
              <span class="tag-chip is-safe">Paired Guardian Defense</span>
              <h2 style="font-size:1.2rem;margin:0.65rem 0 0.45rem;color:#6ee7b7;">${escapeHtml(pair.mitigationTitle)}</h2>
              <p style="margin:0 0 0.85rem;color:var(--text-secondary);font-size:0.95rem;">${escapeHtml(pair.mitigationSummary)}</p>
              <div style="padding-top:0.75rem;border-top:1px solid var(--border-glass);">
                <span style="display:block;font-family:var(--font-mono);font-size:0.7rem;color:var(--status-safe);text-transform:uppercase;margin-bottom:0.3rem;">
                  Exact Technical Implementation
                </span>
                <p style="margin:0;color:var(--text-secondary);font-size:0.92rem;">${escapeHtml(pair.technicalImplementation)}</p>
              </div>
            </div>
          </div>
        </article>

        ${soloBuildExtendedProblemSection(pair.extendedProblemStatement)}
        ${soloBuildArchivingPipelineSection(pair.archivingPipeline)}
        ${soloBuildGuardianTrainingSection(pair.guardianTraining)}

        <div class="grid-2" style="margin-bottom:2rem;">
          <article class="card-pad glass-panel hud-frame">
            <span class="tag-chip">Read-Only Verification Command / Path</span>
            <div style="background:rgba(3,7,18,0.82);border:1px solid var(--border-glass);border-radius:var(--radius-sm);padding:0.9rem 1rem;margin:0.9rem 0;">
              <code style="font-family:var(--font-mono);font-size:0.83rem;color:var(--accent-ion);word-break:break-all;">
                ${escapeHtml(pair.verificationCommand)}
              </code>
            </div>
            <button type="button" class="btn btn-secondary" data-copy-verify-cmd style="padding:0.55rem 1rem;font-size:0.85rem;">
              Copy Verification Command
            </button>
          </article>

          <article class="card-pad glass-panel hud-frame">
            <span class="tag-chip is-safe">Simple Granular Rollback &amp; Clean Restoration</span>
            <p style="margin:0.9rem 0 0;color:var(--text-secondary);font-size:0.95rem;">
              ${escapeHtml(pair.rollbackAction)}
            </p>
          </article>
        </div>

        ${
          matchedTracks.length
            ? `
          <article class="card-pad glass-panel hud-frame" style="margin-bottom:2rem;">
            <span class="eyebrow" style="margin-bottom:0.4rem;">Download Relevant Scripts &amp; Playbooks</span>
            <h3 style="margin-bottom:0.85rem;font-size:1.2rem;">Deploy This Mitigation Directly on Your Personal Device</h3>
            <div style="display:flex;flex-wrap:wrap;gap:0.8rem;">
              ${buildRelatedTrackButtons(matchedTracks)}
            </div>
          </article>
        `
            : ''
        }

        <div class="solo-nav-row glass-panel">
          <button type="button" class="btn btn-secondary" data-item-nav="${escapeHtml(prevPair.id)}">
            <span aria-hidden="true">&#8592;</span>
            <span>Previous: ${escapeHtml(prevPair.issueTitle)}</span>
          </button>
          <button type="button" class="btn btn-primary" data-item-nav="${escapeHtml(nextPair.id)}">
            <span>Next: ${escapeHtml(nextPair.mitigationTitle)}</span>
            <span aria-hidden="true">&#8594;</span>
          </button>
        </div>

        ${soloBuildBottomHomeNav(
          'data-item-back-home',
          `<button type="button" class="btn btn-secondary" data-item-back-segment>Back to ${escapeHtml(detail.area)}</button>
           <button type="button" class="btn btn-secondary" data-item-back-overview>All 5 Posture Cards</button>`,
          `/posture/${detail.slug}/${pair.id}`
        )}
      </div>
    </section>
  `;

  containerEl.querySelectorAll('[data-item-back-segment]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (typeof opts.onBackToSegment === 'function') opts.onBackToSegment(detail.slug, mode);
    });
  });

  containerEl.querySelectorAll('[data-item-back-overview]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (typeof opts.onBackToOverview === 'function') opts.onBackToOverview();
    });
  });

  containerEl.querySelectorAll('[data-item-back-home]').forEach((btn) => {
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

  containerEl.querySelectorAll('[data-item-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextMode = btn.getAttribute('data-item-mode');
      if (typeof opts.onSwitchMode === 'function') opts.onSwitchMode(detail.slug, pair.id, nextMode);
    });
  });

  containerEl.querySelectorAll('[data-item-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextPairId = btn.getAttribute('data-item-nav');
      if (typeof opts.onNavigatePair === 'function') opts.onNavigatePair(detail.slug, nextPairId, mode);
    });
  });

  containerEl.querySelectorAll('[data-solo-open-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tid = btn.getAttribute('data-solo-open-track');
      if (typeof opts.onOpenRelatedTrack === 'function') opts.onOpenRelatedTrack(tid);
    });
  });

  const copyVerifyBtn = containerEl.querySelector('[data-copy-verify-cmd]');
  if (copyVerifyBtn) {
    copyVerifyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(pair.verificationCommand);
          copyVerifyBtn.textContent = 'Copied to Clipboard';
        }
      } catch {
        copyVerifyBtn.textContent = 'Copy Unavailable';
      }
    });
  }
}
