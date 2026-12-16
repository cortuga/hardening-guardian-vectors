// Modular website entry orchestrator wiring orbital visuals, content model, hash solo-page routing, and UI components.
import { SITE_CONTENT } from '../content/site-content.js';
import { POSTURE_DETAILS } from '../content/posture-details.js';
import { RESOURCE_INFO_PAGES, findResourceInfo } from '../content/resource-info.js';
import { initOrbitalEngine } from '../visuals/orbital-engine.js';
import { renderNavbar } from '../components/navbar.js';
import { renderHero } from '../components/hero.js';
import { renderAdvocacySections } from '../components/advocacy-sections.js';
import { renderThreatComparison } from '../components/threat-comparison.js';
import { renderOsTracks } from '../components/os-tracks.js';
import { renderPostureDetailPage, renderPostureItemPage } from '../components/posture-detail-page.js';
import { renderResourceInfoPage } from '../components/resource-info-page.js';
import { renderFeedbackPage, wireFeedbackPage } from '../components/feedback-page.js';
import { createDetailModal } from '../components/detail-modal.js';
import { escapeHtml } from './dom-utils.js';

function parsePostureRoute(hashStr) {
  const match = (hashStr || '').match(/^#\/posture\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?(?:\?mode=(exposed|hardened))?$/i);
  if (!match) return null;
  return {
    slug: match[1].toLowerCase(),
    itemId: match[2] ? match[2].toLowerCase() : null,
    mode: match[3] ? match[3].toLowerCase() : null,
  };
}

function parseInfoRoute(hashStr) {
  const match = (hashStr || '').match(/^#\/info\/([a-z0-9-]+)(?:\?from=([a-z0-9-]+))?$/i);
  if (!match) return null;
  return {
    slug: match[1].toLowerCase(),
    fromTrack: match[2] ? match[2].toLowerCase() : null,
  };
}

function bootGuardianSite() {
  initOrbitalEngine(document.getElementById('orbital-canvas'));

  renderNavbar(document.getElementById('nav-mount'), SITE_CONTENT.brand);
  renderHero(document.getElementById('hero-mount'), SITE_CONTENT.hero);
  renderAdvocacySections(
    document.getElementById('threat-mount'),
    document.getElementById('solution-mount'),
    SITE_CONTENT.problemStatement,
    SITE_CONTENT.missionSolution
  );

  const postureController = renderThreatComparison(
    document.getElementById('posture-mount'),
    SITE_CONTENT.postureComparison,
    'hardened'
  );

  const modal = createDetailModal(document.getElementById('modal-mount'));
  renderOsTracks(
    document.getElementById('tracks-mount'),
    SITE_CONTENT.osTracks,
    SITE_CONTENT.footer,
    (selectedTrack) => modal.open(selectedTrack)
  );

  const footerMount = document.getElementById('footer-mount');
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;">
          <span>${escapeHtml(SITE_CONTENT.brand.reviewerNote)}</span>
          <a href="#/feedback" class="feedback-link">Send Feedback / Report Issue</a>
          <span style="font-family:var(--font-mono);font-size:0.78rem;">${escapeHtml(SITE_CONTENT.footer.meta)}</span>
        </div>
      </footer>
    `;
  }

  const overviewMain = document.getElementById('overview-main');
  const soloMount = document.getElementById('solo-page-mount');
  let pendingTrackModalId = null;

  function handleRoute() {
    const infoParsed = parseInfoRoute(window.location.hash);
    if (infoParsed && overviewMain && soloMount) {
      const resource = findResourceInfo(infoParsed.slug);
      if (resource) {
        modal.close();
        overviewMain.setAttribute('hidden', '');
        soloMount.removeAttribute('hidden');
        renderResourceInfoPage(soloMount, resource, {
          fromTrack: infoParsed.fromTrack,
          allTracks: SITE_CONTENT.osTracks,
          allResources: RESOURCE_INFO_PAGES,
          onBackToTrack(trackId) {
            pendingTrackModalId = trackId;
            window.location.hash = '#tracks';
          },
          onBackToTracks() {
            window.location.hash = '#tracks';
          },
          onBackToHome() {
            window.location.hash = '#home';
          },
          onOpenRelatedTrack(trackId) {
            const track = SITE_CONTENT.osTracks.find((t) => t.id === trackId);
            if (track) modal.open(track);
          },
          onOpenPosture(slug) {
            window.location.hash = `#/posture/${slug}?mode=hardened`;
          },
        });
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
    }

    const parsed = parsePostureRoute(window.location.hash);
    if (parsed && overviewMain && soloMount) {
      const seg = POSTURE_DETAILS.find((d) => d.slug === parsed.slug);
      if (seg) {
        const activeMode = parsed.mode || postureController.getMode();
        if (parsed.mode) postureController.setMode(parsed.mode);

        modal.close();
        overviewMain.setAttribute('hidden', '');
        soloMount.removeAttribute('hidden');

        if (parsed.itemId) {
          const pair = (seg.pairs || []).find((p) => p.id === parsed.itemId);
          if (pair) {
            renderPostureItemPage(soloMount, seg, pair, {
              mode: activeMode,
              allTracks: SITE_CONTENT.osTracks,
              onBackToSegment(slug, mode) {
                window.location.hash = `#/posture/${slug}?mode=${mode}`;
              },
              onBackToOverview() {
                window.location.hash = '#posture';
              },
              onBackToHome() {
                window.location.hash = '#home';
              },
              onSwitchMode(slug, itemId, nextMode) {
                postureController.setMode(nextMode);
                window.location.hash = `#/posture/${slug}/${itemId}?mode=${nextMode}`;
              },
              onNavigatePair(slug, itemId, mode) {
                window.location.hash = `#/posture/${slug}/${itemId}?mode=${mode}`;
              },
              onOpenRelatedTrack(trackId) {
                const track = SITE_CONTENT.osTracks.find((t) => t.id === trackId);
                if (track) modal.open(track);
              },
            });
            window.scrollTo({ top: 0, behavior: 'auto' });
            return;
          }
        }

        renderPostureDetailPage(soloMount, seg, {
          mode: activeMode,
          allDetails: POSTURE_DETAILS,
          allTracks: SITE_CONTENT.osTracks,
          onSwitchMode(slug, nextMode) {
            postureController.setMode(nextMode);
            window.location.hash = `#/posture/${slug}?mode=${nextMode}`;
          },
          onNavigateSegment(slug, mode) {
            window.location.hash = `#/posture/${slug}?mode=${mode}`;
          },
          onBackToOverview() {
            window.location.hash = '#posture';
          },
          onBackToHome() {
            window.location.hash = '#home';
          },
          onOpenRelatedTrack(trackId) {
            const track = SITE_CONTENT.osTracks.find((t) => t.id === trackId);
            if (track) modal.open(track);
          },
        });
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
    }

    const currentHash = window.location.hash || '';
    if (currentHash.startsWith('#/feedback') && overviewMain && soloMount) {
      modal.close();
      const queryPart = currentHash.includes('?') ? currentHash.split('?')[1] : '';
      const searchParams = new URLSearchParams(queryPart);
      const feedbackParams = {
        asset: searchParams.get('asset') || '',
        page: searchParams.get('page') || '',
      };
      overviewMain.setAttribute('hidden', '');
      soloMount.removeAttribute('hidden');
      soloMount.innerHTML = renderFeedbackPage(feedbackParams);
      wireFeedbackPage(() => {
        window.location.hash = '#home';
      });
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (overviewMain && soloMount) {
      overviewMain.removeAttribute('hidden');
      soloMount.setAttribute('hidden', '');
      soloMount.innerHTML = '';

      const anchorId = (window.location.hash || '').replace(/^#/, '');
      if (anchorId && anchorId !== 'home' && anchorId !== 'top') {
        const target = document.getElementById(anchorId);
        if (target) {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      if (pendingTrackModalId) {
        const reopenTrack = SITE_CONTENT.osTracks.find((t) => t.id === pendingTrackModalId);
        pendingTrackModalId = null;
        if (reopenTrack) modal.open(reopenTrack);
      }
    }
  }

  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}

if (document.getElementById('hero-mount')) {
  bootGuardianSite();
} else {
  document.addEventListener('DOMContentLoaded', bootGuardianSite);
}
