import { FEEDBACK_CONFIG } from '../content/site-content.js';
import { escapeHtml } from '../js/dom-utils.js';

function getRecipientEmail() {
  try {
    return atob(FEEDBACK_CONFIG.recipientEmailB64 || '');
  } catch {
    return '';
  }
}

export function renderFeedbackPage(params = {}) {
  const sourceAsset = params.asset ? String(params.asset).trim() : '';
  const sourcePage = params.page ? String(params.page).trim() : '';
  const sourceContext = sourceAsset
    ? `Download Asset: ${sourceAsset}`
    : sourcePage
      ? `Page: ${sourcePage}`
      : 'General Website Feedback';

  const categoryOptions = FEEDBACK_CONFIG.categories
    .map((cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`)
    .join('');

  const platformOptions = FEEDBACK_CONFIG.platforms
    .map((plat) => `<option value="${escapeHtml(plat)}">${escapeHtml(plat)}</option>`)
    .join('');

  return `
    <section class="section solo-page-section" aria-labelledby="feedback-page-title">
      <div class="container">
        <div class="glass-panel solo-hero-card">
          <div class="eyebrow">Guardian Feedback &amp; Error Reporting</div>
          <h1 id="feedback-page-title" class="solo-title">Submit Feedback or Report an Issue</h1>
          <p class="solo-lead">
            Submissions are drafted locally in your email client—zero third-party servers, zero tracking, and zero usage limits.
            If you are on a guest or unconfigured computer, use the 1-click copy buttons below to send manually.
          </p>
        </div>

        <form id="guardian-feedback-form" class="glass-panel feedback-form-card" novalidate>
          <div class="feedback-grid">
            <div class="feedback-field feedback-field-full">
              <label for="fb-context">Source Context (Auto-Populated)</label>
              <input id="fb-context" name="context" type="text" readonly value="${escapeHtml(sourceContext)}" class="feedback-input feedback-readonly" />
            </div>

            <div class="feedback-field">
              <label for="fb-category">Feedback Category</label>
              <select id="fb-category" name="category" class="feedback-input">
                ${categoryOptions}
              </select>
            </div>

            <div class="feedback-field">
              <label for="fb-platform">Target OS / Platform (Optional)</label>
              <select id="fb-platform" name="platform" class="feedback-input">
                ${platformOptions}
              </select>
            </div>

            <div class="feedback-field">
              <label for="fb-name">Name</label>
              <input id="fb-name" name="name" type="text" placeholder="Your name or callsign" class="feedback-input" />
            </div>

            <div class="feedback-field">
              <label for="fb-email">Email</label>
              <input id="fb-email" name="email" type="email" placeholder="you@example.com" class="feedback-input" />
            </div>

            <div class="feedback-field feedback-field-full">
              <label class="feedback-checkbox-label">
                <input id="fb-reply" name="reply" type="checkbox" class="feedback-checkbox" />
                <span>Do you want to receive a response about your feedback?</span>
              </label>
            </div>

            <div class="feedback-field feedback-field-full">
              <div class="feedback-opsec-note" role="note">
                ${escapeHtml(FEEDBACK_CONFIG.opsecReminder)}
              </div>
              <label for="fb-message">Message (Error Details or Website Feedback)</label>
              <textarea id="fb-message" name="message" rows="6" required placeholder="Describe any error encountered, steps to reproduce, or suggestions for the website..." class="feedback-input feedback-textarea"></textarea>
            </div>
          </div>

          <div class="feedback-actions">
            <button type="submit" id="fb-submit-btn" class="btn btn-primary">Submit Feedback</button>
            <button type="button" id="fb-copy-address" class="btn btn-secondary">Copy Feedback Email Address</button>
            <button type="button" id="fb-copy-message" class="btn btn-secondary">Copy Formatted Message</button>
          </div>
          <p style="margin:0.55rem 0 0;font-size:0.84rem;color:var(--text-muted);">
            Clicking <strong>Submit Feedback</strong> opens your default email app with everything pre-filled. On a guest computer without email set up? Use the Copy buttons above.
          </p>
          <p id="fb-status" class="feedback-status" aria-live="polite"></p>
        </form>

        <nav class="solo-bottom-nav glass-panel" aria-label="Bottom page navigation">
          <div class="solo-bottom-nav-group">
            <a href="#home" class="btn btn-secondary" data-feedback-home>← Back to Home</a>
          </div>
          <div class="solo-bottom-nav-group">
            <button type="button" class="btn btn-secondary" data-scroll-top>↑ Back to Top</button>
          </div>
        </nav>
      </div>
    </section>
  `;
}

function buildFeedbackPayload(form) {
  const context = form.querySelector('#fb-context')?.value || 'General Website Feedback';
  const category = form.querySelector('#fb-category')?.value || 'General Suggestion';
  const platform = form.querySelector('#fb-platform')?.value || 'Not Applicable / General';
  const name = form.querySelector('#fb-name')?.value?.trim() || 'Not provided';
  const email = form.querySelector('#fb-email')?.value?.trim() || 'Not provided';
  const wantsReply = form.querySelector('#fb-reply')?.checked ? 'Yes' : 'No';
  const message = form.querySelector('#fb-message')?.value?.trim() || '';

  const subject = `[Guardian Feedback] ${category} — ${context}`;
  const body = [
    `Source Context: ${context}`,
    `Category: ${category}`,
    `Target OS / Platform: ${platform}`,
    `Name: ${name}`,
    `Contact Email: ${email}`,
    `Wants Response: ${wantsReply}`,
    '',
    'Message:',
    message,
  ].join('\n');

  return { subject, body, message };
}

export function wireFeedbackPage(onNavigateHome) {
  const form = document.getElementById('guardian-feedback-form');
  const statusEl = document.getElementById('fb-status');
  const copyAddrBtn = document.getElementById('fb-copy-address');
  const copyMsgBtn = document.getElementById('fb-copy-message');

  const setStatus = (text) => {
    if (statusEl) statusEl.textContent = text;
  };

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const { subject, body, message } = buildFeedbackPayload(form);
      if (!message) {
        setStatus('Please enter a message before submitting.');
        form.querySelector('#fb-message')?.focus();
        return;
      }
      const recipient = getRecipientEmail();
      const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      setStatus('Opening your default email client. On a guest computer? Use the Copy buttons.');
    });
  }

  if (copyAddrBtn) {
    copyAddrBtn.addEventListener('click', async () => {
      const recipient = getRecipientEmail();
      try {
        await navigator.clipboard.writeText(recipient);
        setStatus(`Copied ${recipient} to clipboard.`);
      } catch {
        setStatus(`Copy failed — manual address: ${recipient}`);
      }
    });
  }

  if (copyMsgBtn && form) {
    copyMsgBtn.addEventListener('click', async () => {
      const { subject, body, message } = buildFeedbackPayload(form);
      if (!message) {
        setStatus('Please enter a message first so it can be copied.');
        form.querySelector('#fb-message')?.focus();
        return;
      }
      const recipient = getRecipientEmail();
      const fullText = `To: ${recipient}\nSubject: ${subject}\n\n${body}`;
      try {
        await navigator.clipboard.writeText(fullText);
        setStatus('Copied formatted feedback message to clipboard.');
      } catch {
        setStatus('Clipboard access blocked. Please select and copy your message manually.');
      }
    });
  }

  document.querySelectorAll('[data-feedback-home]').forEach((el) => {
    el.addEventListener('click', (event) => {
      event.preventDefault();
      if (typeof onNavigateHome === 'function') onNavigateHome();
    });
  });

  document.querySelectorAll('[data-scroll-top]').forEach((el) => {
    el.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}
