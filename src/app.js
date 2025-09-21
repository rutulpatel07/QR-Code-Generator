// QR Code Generator logic using api.qrserver.com
// API Docs: https://goqr.me/api/

const form = document.getElementById('qrForm');
const dataEl = document.getElementById('data');
const sizeEl = document.getElementById('size');
const eccEl = document.getElementById('ecc');
const marginEl = document.getElementById('margin');
const darkColorEl = document.getElementById('darkColor');
const lightColorEl = document.getElementById('lightColor');
const formatEl = document.getElementById('format');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const resetBtn = document.getElementById('resetBtn');
const img = document.getElementById('qrImage');
const placeholder = document.getElementById('placeholder');
const loading = document.getElementById('loading');
// apiUrlDisplay is optional (debug section may be removed)
const apiUrlDisplay = document.getElementById('apiUrlDisplay');
const errorBox = document.getElementById('errorBox');

let currentObjectUrl = null;
let lastApiUrl = '';

function sanitizeText(value) {
  return value.trim();
}

function buildApiUrl() {
  const data = sanitizeText(dataEl.value);
  const size = clamp(parseInt(sizeEl.value, 10) || 300, 100, 1000);
  const margin = clamp(parseInt(marginEl.value, 10) || 0, 0, 50);
  const ecc = eccEl.value || 'M';
  const darkColor = darkColorEl.value.replace('#', '');
  const lightColor = lightColorEl.value.replace('#', '');
  const format = formatEl.value === 'jpg' ? 'jpg' : 'png';
  // API expects hex without # for color
  // size format: {width}x{height}
  const params = new URLSearchParams({
    data,
    size: `${size}x${size}`,
    margin: String(margin),
    ecc,
    color: darkColor,
    bgcolor: lightColor,
    format
  });
  return `https://api.qrserver.com/v1/create-qr-code/?${params.toString()}`;
}

function clamp(v, min, max) { return Math.min(Math.max(v, min), max); }

function setLoading(isLoading) {
  loading.hidden = !isLoading;
  generateBtn.disabled = isLoading;
  downloadBtn.disabled = isLoading || !img.src || img.hidden;
}

function showError(msg) {
  errorBox.hidden = false;
  errorBox.textContent = msg;
}
function clearError() { errorBox.hidden = true; errorBox.textContent = ''; }

function revokeObjectUrl() {
  if (currentObjectUrl) {
    URL.revokeObjectURL(currentObjectUrl);
    currentObjectUrl = null;
  }
}

async function generateQR(ev) {
  ev.preventDefault();
  clearError();
  const data = sanitizeText(dataEl.value);
  if (!data) {
    showFieldError('data', 'Please enter some content.');
    return;
  }
  showFieldError('data', '');
  const apiUrl = buildApiUrl();
  lastApiUrl = apiUrl;
  if (apiUrlDisplay) apiUrlDisplay.textContent = apiUrl;

  setLoading(true);
  placeholder.hidden = true;
  img.hidden = true;
  revokeObjectUrl();

  try {
    // Use native image loading to avoid CORS issues for display
    await loadImage(apiUrl);
    img.src = apiUrl;
    img.hidden = false;
    downloadBtn.disabled = false;
  } catch (err) {
    showError('Failed to generate QR code.');
    placeholder.hidden = false;
  } finally {
    setLoading(false);
  }
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = reject;
    i.crossOrigin = 'anonymous'; // try to allow canvas extraction if needed later
    i.src = src;
  });
}

function showFieldError(fieldId, message) {
  const el = document.querySelector(`[data-error-for="${fieldId}"]`);
  if (el) el.textContent = message || '';
}

async function downloadQR() {
  if (!lastApiUrl) return;
  setLoading(true);
  try {
    const response = await fetch(lastApiUrl);
    if (!response.ok) throw new Error('Bad response');
    const blob = await response.blob();
    const format = formatEl.value;
    revokeObjectUrl();
    currentObjectUrl = URL.createObjectURL(blob);
    triggerDownload(currentObjectUrl, `qr-code.${format}`);
  } catch (e) {
    showError('Download failed.');
  } finally {
    setLoading(false);
  }
}

function triggerDownload(href, filename) {
  const a = document.createElement('a');
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function resetForm() {
  form.reset();
  clearError();
  showFieldError('data', '');
  placeholder.hidden = false;
  img.hidden = true;
  img.removeAttribute('src');
  if (apiUrlDisplay) apiUrlDisplay.textContent = '';
  downloadBtn.disabled = true;
  revokeObjectUrl();
}

form.addEventListener('submit', generateQR);
downloadBtn.addEventListener('click', downloadQR);
resetBtn.addEventListener('click', resetForm);

// Improve UX: update API URL live (throttled)
if (apiUrlDisplay) {
  ['input', 'change'].forEach(evt => form.addEventListener(evt, () => {
    const data = sanitizeText(dataEl.value);
    if (!data) { apiUrlDisplay.textContent = ''; return; }
    apiUrlDisplay.textContent = buildApiUrl();
  }));
}

// Accessibility: allow Ctrl+Enter to submit in textarea
 dataEl.addEventListener('keydown', e => {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
    form.requestSubmit();
  }
});

// Expose for debugging
window.__QR_DEBUG__ = { buildApiUrl };
