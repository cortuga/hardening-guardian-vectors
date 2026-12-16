// Shared browser download client for AES-256-GCM decrypted memory (#guardian-embedded-downloads)
// with fallback to the local unlocked preview server (/api/downloads/<id> and /api/downloads-manifest).

let resDlMetaCache = null;
let resDlMetaPromise = null;

function resDlReadEmbeddedMeta() {
  if (typeof document === 'undefined' || typeof document.getElementById !== 'function') {
    return null;
  }
  try {
    const embeddedNode = document.getElementById('guardian-embedded-downloads');
    if (!embeddedNode || !embeddedNode.textContent) return null;
    const rawRegistry = JSON.parse(embeddedNode.textContent);
    const metaMap = {};
    for (const key of Object.keys(rawRegistry)) {
      const entry = rawRegistry[key];
      if (entry && typeof entry.sha256 === 'string') {
        metaMap[key] = {
          filename: entry.filename,
          size: entry.size,
          sha256: entry.sha256,
        };
      }
    }
    resDlMetaCache = metaMap;
    return metaMap;
  } catch {
    return null;
  }
}

export function getGuardianDownloadMetaSync(assetId) {
  const map = resDlMetaCache || resDlReadEmbeddedMeta();
  if (!map || !assetId) return null;
  return map[assetId] || null;
}

export async function loadGuardianDownloadMeta() {
  const existing = resDlMetaCache || resDlReadEmbeddedMeta();
  if (existing) return existing;

  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return {};
  }
  if (resDlMetaPromise) return resDlMetaPromise;

  resDlMetaPromise = fetch('./api/downloads-manifest')
    .then((resp) => {
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      return resp.json();
    })
    .then((json) => {
      if (json && typeof json === 'object') {
        resDlMetaCache = json;
        return json;
      }
      return {};
    })
    .catch(() => ({}));

  return resDlMetaPromise;
}

export function formatGuardianAssetSize(byteCount) {
  return resDlFormatSize(byteCount);
}

export async function copyTextToClipboard(text) {
  if (!text) return false;
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to hidden textarea selection below.
  }
  if (typeof document === 'undefined' || !document.body || typeof document.createElement !== 'function') {
    return false;
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.pointerEvents = 'none';
    document.body.appendChild(ta);
    ta.select();
    const ok = typeof document.execCommand === 'function' ? Boolean(document.execCommand('copy')) : false;
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

function resDlFormatSize(byteCount) {
  if (!Number.isFinite(byteCount) || byteCount <= 0) return '';
  if (byteCount < 1024) return `${byteCount} B`;
  return `${(byteCount / 1024).toFixed(1)} KB`;
}

function resDlTriggerBrowserSave(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Trigger an authenticated/verified download for an allowlisted deliverable asset.
 * Prefers embedded Base64 blobs unlocked inside the AES-256-GCM bundle and falls back
 * to the local preview server API during local development.
 */
export async function downloadGuardianAsset(dlItem, statusEl) {
  if (!dlItem) return;
  if (statusEl) {
    statusEl.textContent = `Preparing ${dlItem.filename}...`;
    statusEl.className = 'download-status';
  }

  try {
    const embeddedNode = document.getElementById('guardian-embedded-downloads');
    if (embeddedNode && embeddedNode.textContent) {
      const registry = JSON.parse(embeddedNode.textContent);
      const asset = registry[dlItem.id];
      if (asset && asset.base64) {
        const bin = atob(asset.base64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        const blob = new Blob([bytes], { type: asset.mime || 'application/octet-stream' });
        resDlTriggerBrowserSave(blob, asset.filename || dlItem.filename);
        if (statusEl) {
          const shaShort = asset.sha256 ? ` • SHA-256 ${asset.sha256.slice(0, 12)}...` : '';
          statusEl.textContent = `Downloaded ${asset.filename || dlItem.filename} (${resDlFormatSize(bytes.length)}${shaShort})`;
          statusEl.className = 'download-status is-ok';
        }
        return;
      }
    }

    const resp = await fetch(`./api/downloads/${encodeURIComponent(dlItem.id)}`);
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status}`);
    }
    const blob = await resp.blob();
    const fallbackMeta = await loadGuardianDownloadMeta();
    const shaHdr = resp.headers.get('X-Asset-Sha256') || fallbackMeta?.[dlItem.id]?.sha256 || '';
    resDlTriggerBrowserSave(blob, dlItem.filename);
    if (statusEl) {
      const shaShort = shaHdr ? ` • SHA-256 ${shaHdr.slice(0, 12)}...` : '';
      statusEl.textContent = `Downloaded ${dlItem.filename} (${resDlFormatSize(blob.size)}${shaShort})`;
      statusEl.className = 'download-status is-ok';
    }
  } catch (_err) {
    if (statusEl) {
      statusEl.textContent =
        'Direct downloads require Start-WebsitePreview.ps1 (local) or the AES-256-GCM encrypted GitHub Pages build.';
      statusEl.className = 'download-status is-error';
    }
  }
}
