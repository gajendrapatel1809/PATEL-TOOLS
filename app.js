/* ============================================
   Patel Tools - App
   ============================================ */

// Configure PDF.js worker
if (window['pdfjsLib']) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = window.PT_LOCAL_LIBS
    ? 'lib/pdf.worker.min.js'
    : 'https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
}

/* ---------- Tool Catalog ---------- */
const TOOLS = [
  // IMAGE TOOLS
  { id: 'compress-image', name: 'Compress Image (KB)', category: 'image', icon: 'CMP', tag: 'Popular',
    desc: 'Image ka size KB me kam karein. Dimensions same rakh sakte hain (no resize).',
    accept: 'image/*', multiple: false },
  { id: 'bulk-image-compress', name: 'Bulk Image Compress', category: 'image', icon: 'BULK', tag: 'Popular',
    desc: 'Multiple images ko ek sath target KB me compress karein aur ZIP download karein.',
    accept: 'image/*', multiple: true },
  { id: 'resize-image', name: 'Resize Image (px/cm/mm)', category: 'image', icon: 'RSZ', tag: 'Popular',
    desc: 'Image resize karein px, cm, mm, inch ya percentage me. DPI option bhi available.',
    accept: 'image/*', multiple: false },
  { id: 'crop-image', name: 'Crop Image', category: 'image', icon: 'CRP', tag: 'Popular',
    desc: 'Mouse se custom crop karein. Free crop ya fixed ratio presets.',
    accept: 'image/*', multiple: false },
  { id: 'rotate-image', name: 'Rotate / Flip Image', category: 'image', icon: 'ROT', tag: 'Image',
    desc: 'Image rotate ya flip karein (left/right/mirror).',
    accept: 'image/*', multiple: false },
  { id: 'jpg-to-png', name: 'JPG to PNG', category: 'image', icon: 'JPG', tag: 'Image',
    desc: 'JPG/WebP image ko PNG format me convert karein.',
    accept: 'image/jpeg,image/webp', multiple: false },
  { id: 'png-to-jpg', name: 'PNG to JPG', category: 'image', icon: 'PNG', tag: 'Image',
    desc: 'PNG image ko JPG me convert karein. Background color choose kar sakte hain.',
    accept: 'image/png,image/webp', multiple: false },
  { id: 'heic-to-jpg', name: 'WEBP/HEIC to JPG', category: 'image', icon: 'WEBP', tag: 'Image',
    desc: 'WEBP/compatible image ko JPG me convert karein.',
    accept: 'image/*', multiple: false },
  { id: 'image-watermark', name: 'Image Watermark', category: 'image', icon: 'WM', tag: 'Image',
    desc: 'Image par text watermark lagayein. Position, size aur opacity control karein.',
    accept: 'image/*', multiple: false },
  { id: 'image-to-pdf', name: 'Image to PDF', category: 'image', icon: 'IMG', tag: 'Image',
    desc: 'Images ko PDF document me convert karein (A4/Letter/Fit, margin option).',
    accept: 'image/*', multiple: true },
  { id: 'image-to-base64', name: 'Image to Base64', category: 'image', icon: 'B64', tag: 'Utility',
    desc: 'Image ko Base64 text me convert karein (HTML/code use ke liye).',
    accept: 'image/*', multiple: false },

  // PHOTO & ID
  { id: 'bg-remover', name: 'Background Remover (Auto + Custom)', category: 'photo', icon: 'BG', tag: 'Popular',
    desc: 'Photo ka background auto remove karein ya brush se custom erase/restore karein.',
    accept: 'image/*', multiple: false },
  { id: 'passport-photo', name: 'Passport Photo Maker', category: 'photo', icon: 'ID', tag: 'Popular',
    desc: 'Passport size photo banayein (35x45, 2x2 etc.) with background & zoom control.',
    accept: 'image/*', multiple: false },
  { id: 'photo-sheet', name: 'Photo Print Sheet (A4/Letter)', category: 'photo', icon: 'SHT', tag: 'Popular',
    desc: 'A4/Letter/4x6 paper par selected number of photo copies set karein aur print sheet download karein.',
    accept: 'image/*', multiple: false },
  { id: 'photo-name-date', name: 'Add Name & Date on Photo', category: 'photo', icon: 'N/D', tag: 'Popular',
    desc: 'Passport/photo par name aur date add karein (form/exam photo ke liye useful).',
    accept: 'image/*', multiple: false },
  { id: 'signature-maker', name: 'Signature Maker', category: 'photo', icon: 'SIG', tag: 'Image',
    desc: 'Mouse/touch se digital signature banayein aur transparent PNG download karein.',
    accept: null, multiple: false },

  // PDF TOOLS
  { id: 'merge-pdf', name: 'Merge PDF', category: 'pdf', icon: 'MRG', tag: 'Popular',
    desc: 'Multiple PDF files ko ek single PDF me jod dein.',
    accept: '.pdf', multiple: true },
  { id: 'split-pdf', name: 'Split / Extract PDF Pages', category: 'pdf', icon: 'SPL', tag: 'PDF',
    desc: 'PDF se selected pages extract karein (e.g. 1-3, 5, 8-10).',
    accept: '.pdf', multiple: false },
  { id: 'organize-pdf', name: 'Reorder / Remove PDF Pages', category: 'pdf', icon: 'ORG', tag: 'PDF',
    desc: 'PDF pages ka order change karein, duplicate ya remove karein.',
    accept: '.pdf', multiple: false },
  { id: 'page-numbers', name: 'Add Page Numbers', category: 'pdf', icon: '#', tag: 'Popular',
    desc: 'PDF me page numbers add karein. Position, size aur format choose karein.',
    accept: '.pdf', multiple: false },
  { id: 'compress-pdf', name: 'Compress PDF', category: 'pdf', icon: 'ZIP', tag: 'Popular',
    desc: 'PDF file size kam karein (upload limits ke liye useful).',
    accept: '.pdf', multiple: false },
  { id: 'pdf-to-images', name: 'PDF to JPG/Images', category: 'pdf', icon: 'P2I', tag: 'PDF',
    desc: 'PDF pages ko JPG/PNG images me convert karein (ZIP download).',
    accept: '.pdf', multiple: false },
  { id: 'jpg-to-pdf', name: 'JPG/Images to PDF', category: 'pdf', icon: 'P2P', tag: 'Popular',
    desc: 'Multiple images ko ek PDF me convert karein.',
    accept: 'image/*', multiple: true },
  { id: 'rotate-pdf', name: 'Rotate PDF', category: 'pdf', icon: 'RTR', tag: 'PDF',
    desc: 'PDF pages ko 90/180 degree rotate karein.',
    accept: '.pdf', multiple: false },
  { id: 'watermark-pdf', name: 'Watermark PDF', category: 'pdf', icon: 'WM', tag: 'PDF',
    desc: 'PDF pages par text watermark lagayein.',
    accept: '.pdf', multiple: false },
  { id: 'protect-pdf', name: 'Protect PDF (Password)', category: 'pdf', icon: 'LCK', tag: 'PDF',
    desc: 'PDF ko password se protect karein (browser support based).',
    accept: '.pdf', multiple: false },
  { id: 'unlock-pdf', name: 'Unlock PDF', category: 'pdf', icon: 'OPN', tag: 'PDF',
    desc: 'Password-protected PDF ko unlock copy me convert karein (password required).',
    accept: '.pdf', multiple: false },
  { id: 'pdf-metadata', name: 'Edit PDF Info', category: 'pdf', icon: 'INF', tag: 'PDF',
    desc: 'PDF title, author, subject aur keywords edit karein.',
    accept: '.pdf', multiple: false },
  { id: 'pdf-to-text', name: 'PDF to Text', category: 'pdf', icon: 'TXT', tag: 'PDF',
    desc: 'PDF se selectable text extract karein.',
    accept: '.pdf', multiple: false },
  { id: 'sign-pdf', name: 'Sign PDF (Draw Signature)', category: 'pdf', icon: 'SGN', tag: 'Popular',
    desc: 'PDF par apna signature draw karke place karein aur download karein.',
    accept: '.pdf', multiple: false },

  // TEXT / UTILS
  { id: 'word-counter', name: 'Word & Character Counter', category: 'text', icon: '123', tag: 'Text',
    desc: 'Words, characters, sentences, lines aur reading time count karein.',
    accept: null, multiple: false },
  { id: 'case-converter', name: 'Text Case Converter', category: 'text', icon: 'Aa', tag: 'Text',
    desc: 'Text ko UPPERCASE, lowercase, Title Case, sentence case me convert karein.',
    accept: null, multiple: false },
  { id: 'text-to-pdf', name: 'Text to PDF', category: 'text', icon: 'T2P', tag: 'Text',
    desc: 'Text paste/type karke clean PDF download karein.',
    accept: null, multiple: false },
  { id: 'qr-generator', name: 'QR Code Generator', category: 'text', icon: 'QR', tag: 'Utility',
    desc: 'Text/link se QR code banayein aur PNG download karein.',
    accept: null, multiple: false },
  { id: 'password-generator', name: 'Password Generator', category: 'text', icon: 'PWD', tag: 'Utility',
    desc: 'Strong random password generate karein (length/options ke sath).',
    accept: null, multiple: false },
];

const CATEGORY_LABELS = {
  all: 'All Tools',
  image: 'Image Tools',
  photo: 'Photo & ID Tools',
  pdf: 'PDF Tools',
  text: 'Text & Utilities'
};
const CATEGORY_TAG = { pdf: 'PDF', image: 'Image', photo: 'Photo & ID', text: 'Utility' };
const CATEGORY_ORDER = ['image', 'photo', 'pdf', 'text'];

/* ---------- State ---------- */
let activeCategory = 'all';
let searchQuery = '';
let currentTool = null;
let currentFiles = [];
let objectUrls = [];

/* ---------- Elements ---------- */
const toolsGrid = document.getElementById('toolsGrid');
const toolCount = document.getElementById('toolCount');
const sectionTitle = document.getElementById('sectionTitle');
const sectionSub = document.getElementById('sectionSub');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('toolSearch');
const categoryPills = document.getElementById('categoryPills');
const modalOverlay = document.getElementById('modalOverlay');
let modalBody = document.getElementById('modalBody');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalIcon = document.getElementById('modalIcon');
const modalCategory = document.getElementById('modalCategory');

/* ---------- Utilities ---------- */
function esc(str) {
  return String(str).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
}
function uid() { return 'id-' + Math.random().toString(36).slice(2, 10); }
function fmtBytes(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024, sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(i ? 2 : 0)) + ' ' + sizes[i];
}
function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }
function getExt(name) { const m = name.toLowerCase().match(/\.([a-z0-9]+)$/); return m ? m[1] : ''; }
function baseName(name) { return name.replace(/\.[^.]+$/, ''); }
function isNativeApp() {
  try { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); }
  catch (e) { return false; }
}
function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => { const t = String(r.result || ''); resolve(t.slice(t.indexOf(',') + 1)); };
    r.onerror = () => reject(r.error || new Error('File read failed'));
    r.readAsDataURL(blob);
  });
}
function showToast(msg, ms) {
  let t = document.getElementById('ptToast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'ptToast';
    t.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);max-width:90%;background:#12332d;color:#fff;padding:12px 18px;border-radius:12px;font-size:14px;z-index:99999;box-shadow:0 8px 24px rgba(0,0,0,.25);text-align:center;';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.display = 'block';
  clearTimeout(t._h);
  t._h = setTimeout(() => { t.style.display = 'none'; }, ms || 4500);
}
async function nativeSave(blob, filename) {
  const plugins = (window.Capacitor && window.Capacitor.Plugins) || {};
  const FS = plugins.Filesystem;
  const Share = plugins.Share;
  const safe = String(filename || 'file').replace(/[\\/:*?"<>|]+/g, '_');
  if (!FS) { showToast('Save plugin nahi mila. App dobara install karein.'); return; }
  try {
    const data = await blobToBase64(blob);
    // 1) Phone ke Documents/PatelTools folder mein save karne ki koshish
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        await FS.writeFile({ path: 'PatelTools/' + safe, data: data, directory: 'DOCUMENTS', recursive: true });
        showToast('Saved: Documents/PatelTools/' + safe, 6000);
        return;
      } catch (e1) {
        if (attempt === 0 && FS.requestPermissions) {
          try { await FS.requestPermissions(); } catch (e2) { break; }
        }
      }
    }
    // 2) Nahi hua to share sheet (WhatsApp, Drive, Files, Gallery waghera)
    const w = await FS.writeFile({ path: safe, data: data, directory: 'CACHE' });
    if (Share) {
      await Share.share({ title: safe, url: w.uri, dialogTitle: 'Save / Share' });
    } else {
      showToast('File ban gayi par save nahi ho saki.');
    }
  } catch (err) {
    const m = String((err && err.message) || err || '');
    if (/cancel/i.test(m)) return;
    showToast('Save nahi hua: ' + m, 7000);
  }
}
function downloadBlob(blob, filename) {
  if (isNativeApp()) { nativeSave(blob, filename); return; }
  saveAs(blob, filename);
}
function revokeObjectUrls() {
  objectUrls.forEach(u => { try { URL.revokeObjectURL(u); } catch(e){} });
  objectUrls = [];
}
function makeObjectUrl(blob) {
  const u = URL.createObjectURL(blob);
  objectUrls.push(u);
  return u;
}
function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
}
function readFileAsArrayBuffer(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(r.error);
    r.readAsArrayBuffer(file);
  });
}
function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(r.error);
    r.readAsText(file);
  });
}
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not load image'));
    img.src = src;
  });
}
function canvasToBlob(canvas, type, quality) {
  return new Promise(resolve => canvas.toBlob(b => resolve(b), type, quality));
}
function isImageFile(file) { return file && file.type && file.type.startsWith('image/'); }
function isPdfFile(file) { return file && (file.type === 'application/pdf' || getExt(file.name) === 'pdf'); }
/* ---------- Theme ---------- */
function applyTheme(theme) {
  const t = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', t);
  document.body.setAttribute('data-theme', t);
  try { localStorage.setItem('patel-tools-theme', t); } catch(e) {}
  const icon = document.getElementById('themeToggleIcon');
  const text = document.getElementById('themeToggleText');
  if (icon) icon.innerHTML = t === 'dark'
    ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 14.5A8.5 8.5 0 0 1 9.5 3a7 7 0 1 0 11.5 11.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>'
    : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.55 1.55M17.55 17.55l1.55 1.55M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.55-1.55M17.55 6.45l1.55-1.55" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  if (text) text.textContent = t === 'dark' ? 'Dark' : 'Light';
}
function initTheme() {
  let t = 'light';
  try {
    const saved = localStorage.getItem('patel-tools-theme');
    if (saved === 'dark' || saved === 'light') t = saved;
    else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) t = 'dark';
  } catch(e) {}
  applyTheme(t);
  const btn = document.getElementById('themeToggle');
  if (btn) btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

/* ---------- Render tool grid ---------- */
function getFilteredTools() {
  const q = searchQuery.trim().toLowerCase();
  return TOOLS.filter(t => {
    const matchCat = activeCategory === 'all' || t.category === activeCategory;
    const matchQ = !q || t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q) || t.category.includes(q) || (t.tag && t.tag.toLowerCase().includes(q));
    return matchCat && matchQ;
  });
}

function toolIconClass(cat) {
  if (cat === 'pdf') return 'tool-icon--pdf';
  if (cat === 'image') return 'tool-icon--image';
  if (cat === 'photo') return 'tool-icon--photo';
  return 'tool-icon--text';
}

function renderToolCard(t) {
  const iconClass = toolIconClass(t.category);
  const tagClass = t.tag === 'Popular' ? 'tool-tag tool-tag--hot' : 'tool-tag';
  return `
    <button class="tool-card" data-tool="${esc(t.id)}" aria-label="Open ${esc(t.name)}">
      <div class="tool-icon ${iconClass}">${t.icon}</div>
      <div class="tool-name">${esc(t.name)}</div>
      <div class="tool-desc">${esc(t.desc)}</div>
      <span class="${tagClass}">${esc(t.tag || CATEGORY_TAG[t.category] || 'Tool')}</span>
    </button>`;
}

function renderTools() {
  const list = getFilteredTools();
  sectionTitle.textContent = CATEGORY_LABELS[activeCategory] || 'Tools';
  sectionSub.textContent = activeCategory === 'all'
    ? 'All tools are organized by category for quick access.'
    : `Showing ${CATEGORY_LABELS[activeCategory].toLowerCase()}`;
  toolCount.textContent = list.length + (list.length === 1 ? ' tool' : ' tools');

  const mount = document.getElementById('toolsMount');
  if (!mount) return;

  if (list.length === 0) {
    mount.innerHTML = '<div class="tools-grid" id="toolsGrid"></div>';
    emptyState.style.display = 'block';
    return;
  }
  emptyState.style.display = 'none';

  // Grouped view on "All" when not searching
  if (activeCategory === 'all' && !searchQuery.trim()) {
    const groups = CATEGORY_ORDER.map(cat => ({
      cat,
      label: CATEGORY_LABELS[cat],
      items: list.filter(t => t.category === cat)
    })).filter(g => g.items.length);
    mount.innerHTML = groups.map(g => `
      <div class="tool-group">
        <div class="tool-group-head">
          <h3 class="tool-group-title">${esc(g.label)}</h3>
          <span class="tool-group-count">${g.items.length}</span>
        </div>
        <div class="tools-grid">${g.items.map(renderToolCard).join('')}</div>
      </div>`).join('');
    return;
  }

  // Flat view for category filter or search
  mount.innerHTML = `<div class="tools-grid">${list.map(renderToolCard).join('')}</div>`;
}

/* ---------- Category & search ---------- */
categoryPills.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill');
  if (!btn) return;
  activeCategory = btn.dataset.category || 'all';
  categoryPills.querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p === btn));
  renderTools();
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderTools();
});

// Keyboard shortcut "/" to focus search
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT' && !document.activeElement.isContentEditable) {
      e.preventDefault();
      searchInput.focus();
    }
  }
  if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
    closeModal();
  }
});

/* ---------- Modal ---------- */
function openTool(toolId) {
  const tool = TOOLS.find(t => t.id === toolId);
  if (!tool) return;
  currentTool = tool;
  currentFiles = [];
  revokeObjectUrls();
  // reset modal body to clear old listeners
  const fresh = modalBody.cloneNode(false);
  modalBody.parentNode.replaceChild(fresh, modalBody);
  modalBody = fresh;
  modalTitle.textContent = tool.name;
  modalDesc.textContent = tool.desc;
  modalCategory.textContent = CATEGORY_LABELS[tool.category] || 'Tool';
  const iconClass = tool.category === 'pdf' ? 'tool-icon--pdf' : tool.category === 'image' ? 'tool-icon--image' : 'tool-icon--text';
  modalIcon.className = 'modal-tool-icon ' + iconClass;
  modalIcon.textContent = tool.icon;
  renderToolWorkspace(tool);
  modalOverlay.classList.add('open');
  modalOverlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  // focus close for accessibility
  setTimeout(() => document.getElementById('modalClose').focus({preventScroll:true}), 50);
}

function closeModal() {
  modalOverlay.classList.remove('open');
  modalOverlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  currentTool = null;
  currentFiles = [];
  modalBody.innerHTML = '';
  revokeObjectUrls();
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalBack').addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

document.addEventListener('click', (e) => {
  const card = e.target.closest('.tool-card[data-tool]');
  if (!card) return;
  openTool(card.dataset.tool);
});

// brand home
document.getElementById('brandHome').addEventListener('click', () => {
  closeModal();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.getElementById('brandHome').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.currentTarget.click(); }
});

// quick tag jumps
document.querySelectorAll('[data-tool-jump]').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-tool-jump');
    if (id) openTool(id);
  });
});

/* ---------- Workspace renderer ---------- */
function renderToolWorkspace(tool) {
  revokeObjectUrls();
  const renderers = {
    'merge-pdf': renderMergePdf,
    'split-pdf': renderSplitPdf,
    'page-numbers': renderPageNumbers,
    'compress-pdf': renderCompressPdf,
    'rotate-pdf': renderRotatePdf,
    'jpg-to-pdf': renderJpgToPdf,
    'pdf-to-images': renderPdfToImages,
    'watermark-pdf': renderWatermarkPdf,
    'protect-pdf': renderProtectPdf,
    'unlock-pdf': renderUnlockPdf,
    'organize-pdf': renderOrganizePdf,
    'pdf-metadata': renderPdfMetadata,
    'pdf-to-text': renderPdfToText,
    'sign-pdf': renderSignPdf,
    'compress-image': renderCompressImage,
    'resize-image': renderResizeImage,
    'crop-image': renderCropImage,
    'passport-photo': renderPassportPhoto,
    'photo-sheet': renderPassportPhoto,
    'bg-remover': renderBgRemover,
    'photo-name-date': renderPhotoNameDate,
    'image-to-pdf': renderJpgToPdf, // reuse
    'jpg-to-png': renderJpgToPng,
    'png-to-jpg': renderPngToJpg,
    'image-to-base64': renderImageToBase64,
    'rotate-image': renderRotateImage,
    'image-watermark': renderImageWatermark,
    'bulk-image-compress': renderBulkImageCompress,
    'heic-to-jpg': renderHeicToJpg,
    'signature-maker': renderSignatureMaker,
    'word-counter': renderWordCounter,
    'case-converter': renderCaseConverter,
    'password-generator': renderPasswordGenerator,
    'qr-generator': renderQrGenerator,
    'text-to-pdf': renderTextToPdf,
  };
  const fn = renderers[tool.id];
  if (fn) fn(tool);
  else modalBody.innerHTML = `<div class="note-box">This tool is coming soon.</div>`;
}

/* ---------- Shared UI builders ---------- */
function dropZoneHTML(id, accept, multiple, label, hint) {
  const multipleAttr = multiple ? 'multiple' : '';
  const acceptAttr = accept ? `accept="${esc(accept)}"` : '';
  return `
    <div class="drop-zone" id="${id}">
      <input type="file" id="${id}-input" ${acceptAttr} ${multipleAttr} aria-label="Choose files">
      <div class="drop-icon">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 16V4m0 0 4 4m-4-4-4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 18v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
      </div>
      <h4>${esc(label || 'Drop your files here')}</h4>
      <p>or <span class="browse-link">browse files</span></p>
      <p class="drop-hint">${esc(hint || (accept ? 'Accepted: ' + accept : 'Choose a file to begin'))}</p>
    </div>
    <div class="file-list" id="${id}-list"></div>`;
}

// Chuni hui files ko turant memory mein copy kar leta hai.
// Android par baad mein file dobara padhne par "NotReadableError" aa sakta hai.
async function snapshotFiles(files) {
  const out = [];
  let failed = 0;
  for (const f of files) {
    try {
      const buf = await f.arrayBuffer();
      out.push(new File([buf], f.name, { type: f.type, lastModified: f.lastModified }));
    } catch (e) {
      failed++;
    }
  }
  if (failed) {
    showToast('File padh nahi paye (' + failed + '). Photo ko phone ke Gallery/Files se chuno, Google Photos ya cloud se nahi.', 7000);
  }
  return out;
}

function wireDropZone(zoneId, {accept, multiple, onFiles}) {
  const zone = document.getElementById(zoneId);
  const input = document.getElementById(zoneId + '-input');
  if (!zone || !input) return;
  input.addEventListener('change', async () => {
    let files = Array.from(input.files || []);
    if (files.length) {
      files = await snapshotFiles(multiple ? files : [files[0]]);
      if (files.length) onFiles(multiple ? files : [files[0]]);
    }
    input.value = '';
  });
  zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('dragover'); });
  zone.addEventListener('dragleave', () => zone.classList.remove('dragover'));
  zone.addEventListener('drop', async (e) => {
    e.preventDefault();
    zone.classList.remove('dragover');
    let files = Array.from(e.dataTransfer.files || []);
    if (accept) files = files.filter(f => matchesAccept(f, accept));
    if (!files.length) return;
    files = await snapshotFiles(multiple ? files : [files[0]]);
    if (!files.length) return;
    onFiles(multiple ? files : [files[0]]);
  });
}

function matchesAccept(file, accept) {
  const parts = accept.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
  const name = file.name.toLowerCase();
  const type = (file.type || '').toLowerCase();
  return parts.some(p => {
    if (p.endsWith('/*')) return type.startsWith(p.slice(0, -1));
    if (p.startsWith('.')) return name.endsWith(p);
    return type === p;
  });
}

function renderFileList(listId, files, {sortable, onRemove, onMove}) {
  const el = document.getElementById(listId);
  if (!el) return;
  if (!files.length) { el.innerHTML = ''; return; }
  el.innerHTML = files.map((f, i) => {
    const thumb = isImageFile(f)
      ? `<div class="file-thumb"><img src="${esc(makeObjectUrl(f))}" alt=""></div>`
      : `<div class="file-thumb">${esc(getExt(f.name).toUpperCase() || 'FILE')}</div>`;
    const upDown = sortable ? `
      <button class="icon-btn" data-move="up" data-idx="${i}" title="Move up" aria-label="Move up" ${i===0?'disabled':''}>↑</button>
      <button class="icon-btn" data-move="down" data-idx="${i}" title="Move down" aria-label="Move down" ${i===files.length-1?'disabled':''}>↓</button>` : '';
    return `
      <div class="file-item">
        ${thumb}
        <div class="file-info">
          <span class="file-name" title="${esc(f.name)}">${esc(f.name)}</span>
          <span class="file-meta">${fmtBytes(f.size)}</span>
        </div>
        <div class="file-actions">
          ${upDown}
          <button class="icon-btn danger" data-remove="${i}" title="Remove" aria-label="Remove file">✕</button>
        </div>
      </div>`;
  }).join('');

  el.querySelectorAll('[data-remove]').forEach(btn => {
    btn.addEventListener('click', () => onRemove(parseInt(btn.dataset.remove, 10)));
  });
  if (sortable) {
    el.querySelectorAll('[data-move]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx, 10);
        const dir = btn.dataset.move === 'up' ? -1 : 1;
        onMove(idx, idx + dir);
      });
    });
  }
}

function setStatus(id, msg, type) {
  const el = document.getElementById(id);
  if (!el) return;
  el.className = 'status-msg show ' + (type || 'info');
  el.textContent = msg;
}
function clearStatus(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.className = 'status-msg';
  el.textContent = '';
}

function showResult(id, html) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('show');
  el.innerHTML = html;
}
function hideResult(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('show');
  el.innerHTML = '';
}

function parsePageRanges(input, maxPage) {
  // accepts "1-3, 5, 8-10" (1-based)
  const parts = String(input).split(/[\s,]+/).filter(Boolean);
  const pages = [];
  const seen = new Set();
  for (const part of parts) {
    if (/^\d+$/.test(part)) {
      const n = parseInt(part, 10);
      if (n >= 1 && n <= maxPage && !seen.has(n)) { seen.add(n); pages.push(n); }
    } else if (/^\d+-\d+$/.test(part)) {
      let [a,b] = part.split('-').map(x => parseInt(x, 10));
      if (a > b) [a,b] = [b,a];
      for (let n = a; n <= b; n++) {
        if (n >= 1 && n <= maxPage && !seen.has(n)) { seen.add(n); pages.push(n); }
      }
    } else {
      return { error: `Invalid page token: "${part}"` };
    }
  }
  if (!pages.length) return { error: 'No valid pages found in the range.' };
  return { pages };
}
/* ---------- PDF: Merge ---------- */
function renderMergePdf(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Add PDF files</div>
          ${dropZoneHTML('dz', '.pdf,application/pdf', true, 'Drop PDF files here', 'You can add multiple PDFs. Drag to reorder after adding.')}
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title"><span class="step">2</span> Merge & download</div>
          <p class="muted small">Files will be merged in the order shown. Use the arrows to reorder.</p>
          <div class="action-row">
            <button class="btn btn-primary" id="mergeBtn" disabled>Merge PDFs</button>
            <button class="btn btn-ghost" id="clearBtn">Clear all</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="result-block" id="result"></div>
          <div class="privacy-note">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" stroke="currentColor" stroke-width="1.5"/><path d="m9 12 2 2 4-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span>Your files stay on your device. Merging happens locally in your browser.</span>
          </div>
        </div>
      </div>
    </div>`;

  const sync = () => {
    renderFileList('dz-list', currentFiles, {
      sortable: true,
      onRemove: (i) => { currentFiles.splice(i,1); sync(); },
      onMove: (a,b) => {
        if (b < 0 || b >= currentFiles.length) return;
        const [item] = currentFiles.splice(a,1);
        currentFiles.splice(b,0,item);
        sync();
      }
    });
    document.getElementById('mergeBtn').disabled = currentFiles.length < 2;
  };

  wireDropZone('dz', { accept: '.pdf', multiple: true, onFiles: (files) => {
    const pdfs = files.filter(isPdfFile);
    if (!pdfs.length) { setStatus('status', 'Please select valid PDF files.', 'error'); return; }
    currentFiles.push(...pdfs);
    clearStatus('status');
    sync();
  }});

  document.getElementById('clearBtn').addEventListener('click', () => { currentFiles = []; sync(); clearStatus('status'); hideResult('result'); });
  document.getElementById('mergeBtn').addEventListener('click', async () => {
    if (currentFiles.length < 2) return;
    const btn = document.getElementById('mergeBtn');
    btn.disabled = true;
    setStatus('status', 'Merging PDFs...', 'info');
    hideResult('result');
    try {
      const merged = await PDFLib.PDFDocument.create();
      for (const file of currentFiles) {
        const bytes = await readFileAsArrayBuffer(file);
        const src = await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: false });
        const pages = await merged.copyPages(src, src.getPageIndices());
        pages.forEach(p => merged.addPage(p));
      }
      const out = await merged.save();
      const blob = new Blob([out], { type: 'application/pdf' });
      const name = 'merged.pdf';
      showResult('result', `<h4>Merge complete</h4><p>${currentFiles.length} files merged into one PDF (${fmtBytes(blob.size)}).</p><button class="btn btn-primary" id="dlMerged">Download merged PDF</button>`);
      document.getElementById('dlMerged').addEventListener('click', () => downloadBlob(blob, name));
      setStatus('status', 'Done! Your merged PDF is ready.', 'success');
      // auto download
      downloadBlob(blob, name);
    } catch (err) {
      console.error(err);
      setStatus('status', 'Could not merge: ' + (err.message || 'Unknown error') + '. If a PDF is password-protected, unlock it first.', 'error');
    } finally {
      btn.disabled = currentFiles.length < 2;
    }
  });
}

/* ---------- PDF: Split / Extract ---------- */
function renderSplitPdf(tool) {
  currentFiles = [];
  let totalPages = 0;
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select a PDF</div>
          ${dropZoneHTML('dz', '.pdf', false, 'Drop a PDF here', 'Select one PDF file to extract pages from.')}
        </div>
        <div class="panel" id="rangePanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Choose pages</div>
          <div class="field">
            <label for="pageRange">Page range</label>
            <input type="text" class="input" id="pageRange" placeholder="e.g. 1-3, 5, 8-10">
            <span class="hint" id="pageHint">Enter page numbers or ranges. Example: 1-3, 5</span>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="splitBtn">Extract pages</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="result-block" id="result"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">How it works</div>
          <div class="note-box">
            <ul>
              <li><strong>1-3</strong> extracts pages 1, 2, 3</li>
              <li><strong>1, 4, 7</strong> extracts specific pages</li>
              <li><strong>2-5, 8</strong> mixes ranges and single pages</li>
            </ul>
          </div>
          <div class="privacy-note">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" stroke="currentColor" stroke-width="1.5"/><path d="m9 12 2 2 4-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span>Processed locally in your browser.</span>
          </div>
        </div>
      </div>
    </div>`;

  wireDropZone('dz', { accept: '.pdf', multiple: false, onFiles: async (files) => {
    const file = files[0];
    if (!isPdfFile(file)) { setStatus('status', 'Please select a PDF file.', 'error'); return; }
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable: false, onRemove: () => { currentFiles=[]; renderFileList('dz-list',[],{}); document.getElementById('rangePanel').style.display='none'; } });
    try {
      const bytes = await readFileAsArrayBuffer(file);
      const doc = await PDFLib.PDFDocument.load(bytes);
      totalPages = doc.getPageCount();
      document.getElementById('rangePanel').style.display = 'block';
      document.getElementById('pageHint').textContent = `This PDF has ${totalPages} page(s). Example: 1-${Math.min(3,totalPages)}`;
      document.getElementById('pageRange').value = `1-${totalPages}`;
      clearStatus('status');
    } catch (err) {
      setStatus('status', 'Could not read this PDF. It may be encrypted.', 'error');
    }
  }});

  modalBody.addEventListener('click', async (e) => {
    if (e.target.id !== 'splitBtn') return;
    if (!currentFiles[0]) return;
    const rangeStr = document.getElementById('pageRange').value.trim();
    const parsed = parsePageRanges(rangeStr, totalPages);
    if (parsed.error) { setStatus('status', parsed.error, 'error'); return; }
    const btn = document.getElementById('splitBtn');
    btn.disabled = true;
    setStatus('status', 'Extracting pages...', 'info');
    hideResult('result');
    try {
      const bytes = await readFileAsArrayBuffer(currentFiles[0]);
      const src = await PDFLib.PDFDocument.load(bytes);
      const outDoc = await PDFLib.PDFDocument.create();
      const indices = parsed.pages.map(n => n - 1);
      const copied = await outDoc.copyPages(src, indices);
      copied.forEach(p => outDoc.addPage(p));
      const out = await outDoc.save();
      const blob = new Blob([out], { type: 'application/pdf' });
      const name = baseName(currentFiles[0].name) + '-extracted.pdf';
      showResult('result', `<h4>Pages extracted</h4><p>Extracted ${parsed.pages.length} page(s): ${esc(parsed.pages.join(', '))}.</p><button class="btn btn-primary" id="dlSplit">Download PDF</button>`);
      document.getElementById('dlSplit').addEventListener('click', () => downloadBlob(blob, name));
      downloadBlob(blob, name);
      setStatus('status', 'Done! Your new PDF is ready.', 'success');
    } catch (err) {
      console.error(err);
      setStatus('status', 'Failed to extract pages: ' + (err.message || 'Unknown error'), 'error');
    } finally {
      btn.disabled = false;
    }
  }, { once: false });
}

/* ---------- PDF: Page Numbers ---------- */
function renderPageNumbers(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select a PDF</div>
          ${dropZoneHTML('dz', '.pdf', false, 'Drop a PDF here', 'Choose the PDF you want to number.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Page number settings</div>
          <div class="field-row">
            <div class="field">
              <label for="pnPosition">Position</label>
              <select class="select" id="pnPosition">
                <option value="bottom-center" selected>Bottom center</option>
                <option value="bottom-right">Bottom right</option>
                <option value="bottom-left">Bottom left</option>
                <option value="top-center">Top center</option>
                <option value="top-right">Top right</option>
                <option value="top-left">Top left</option>
              </select>
            </div>
            <div class="field">
              <label for="pnFormat">Format</label>
              <select class="select" id="pnFormat">
                <option value="n" selected>1, 2, 3...</option>
                <option value="page-n">Page 1, Page 2...</option>
                <option value="n-of-total">1 of N</option>
                <option value="dash-n-dash">- 1 -</option>
              </select>
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="pnStart">Start from number</label>
              <input type="number" class="input" id="pnStart" value="1" min="0">
            </div>
            <div class="field">
              <label for="pnSize">Font size</label>
              <input type="number" class="input" id="pnSize" value="12" min="6" max="72">
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="pnFrom">From page</label>
              <input type="number" class="input" id="pnFrom" value="1" min="1">
            </div>
            <div class="field">
              <label for="pnTo">To page (0 = last)</label>
              <input type="number" class="input" id="pnTo" value="0" min="0">
            </div>
          </div>
          <div class="field">
            <label for="pnMargin">Margin from edge (points)</label>
            <input type="number" class="input" id="pnMargin" value="28" min="0" max="200">
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="pnApply">Add page numbers</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="result-block" id="result"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Tip</div>
          <div class="note-box">
            <p>Want to skip the cover page? Set <strong>From page</strong> to <strong>2</strong> so numbering starts on the second page.</p>
          </div>
          <div class="privacy-note">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" stroke="currentColor" stroke-width="1.5"/><path d="m9 12 2 2 4-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span>Processed locally in your browser.</span>
          </div>
        </div>
      </div>
    </div>`;

  wireDropZone('dz', { accept: '.pdf', multiple: false, onFiles: async (files) => {
    const file = files[0];
    if (!isPdfFile(file)) { setStatus('status', 'Please select a PDF file.', 'error'); return; }
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable: false, onRemove: () => { currentFiles=[]; renderFileList('dz-list',[],{}); document.getElementById('optsPanel').style.display='none'; }});
    try {
      const bytes = await readFileAsArrayBuffer(file);
      const doc = await PDFLib.PDFDocument.load(bytes);
      const count = doc.getPageCount();
      document.getElementById('optsPanel').style.display = 'block';
      document.getElementById('pnTo').value = 0;
      document.getElementById('pnTo').placeholder = String(count);
      setStatus('status', `Loaded ${count} page(s).`, 'info');
    } catch (err) {
      setStatus('status', 'Could not read this PDF. It may be encrypted.', 'error');
    }
  }});

  modalBody.addEventListener('click', async (e) => {
    if (e.target.id !== 'pnApply') return;
    if (!currentFiles[0]) return;
    const btn = document.getElementById('pnApply');
    btn.disabled = true;
    setStatus('status', 'Adding page numbers...', 'info');
    hideResult('result');
    try {
      const bytes = await readFileAsArrayBuffer(currentFiles[0]);
      const doc = await PDFLib.PDFDocument.load(bytes);
      const font = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
      const total = doc.getPageCount();
      const pos = document.getElementById('pnPosition').value;
      const format = document.getElementById('pnFormat').value;
      const startAt = parseInt(document.getElementById('pnStart').value || '1', 10);
      const size = clamp(parseFloat(document.getElementById('pnSize').value || '12'), 6, 72);
      const from = clamp(parseInt(document.getElementById('pnFrom').value || '1', 10), 1, total);
      let to = parseInt(document.getElementById('pnTo').value || '0', 10);
      if (to <= 0 || to > total) to = total;
      const margin = clamp(parseFloat(document.getElementById('pnMargin').value || '28'), 0, 200);

      const pages = doc.getPages();
      for (let i = from - 1; i <= to - 1; i++) {
        const page = pages[i];
        const { width, height } = page.getSize();
        const num = startAt + (i - (from - 1));
        const totalDisplay = startAt + (to - from);
        let text = String(num);
        if (format === 'page-n') text = `Page ${num}`;
        else if (format === 'n-of-total') text = `${num} of ${totalDisplay}`;
        else if (format === 'dash-n-dash') text = `- ${num} -`;
        const textWidth = font.widthOfTextAtSize(text, size);
        let x = (width - textWidth) / 2;
        if (pos.endsWith('left')) x = margin;
        if (pos.endsWith('right')) x = width - margin - textWidth;
        let y = margin;
        if (pos.startsWith('top')) y = height - margin - size;
        page.drawText(text, { x, y, size, font, color: PDFLib.rgb(0.2, 0.2, 0.2) });
      }

      const out = await doc.save();
      const blob = new Blob([out], { type: 'application/pdf' });
      const name = baseName(currentFiles[0].name) + '-numbered.pdf';
      showResult('result', `<h4>Page numbers added</h4><p>Numbered pages ${from} to ${to}.</p><button class="btn btn-primary" id="dlPn">Download PDF</button>`);
      document.getElementById('dlPn').addEventListener('click', () => downloadBlob(blob, name));
      downloadBlob(blob, name);
      setStatus('status', 'Done! Your numbered PDF is ready.', 'success');
    } catch (err) {
      console.error(err);
      setStatus('status', 'Failed: ' + (err.message || 'Unknown error'), 'error');
    } finally {
      btn.disabled = false;
    }
  });
}
/* ---------- PDF: Compress (rasterize approach) ---------- */
function renderCompressPdf(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select a PDF</div>
          ${dropZoneHTML('dz', '.pdf', false, 'Drop a PDF to compress', 'Larger PDFs benefit the most.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Compression level</div>
          <div class="field">
            <label for="cpQuality">Quality</label>
            <select class="select" id="cpQuality">
              <option value="0.45">Smaller size (lower quality)</option>
              <option value="0.62" selected>Balanced (recommended)</option>
              <option value="0.78">Better quality (larger file)</option>
            </select>
          </div>
          <div class="field">
            <label for="cpScale">Resolution scale</label>
            <select class="select" id="cpScale">
              <option value="1.0">Low (smaller)</option>
              <option value="1.5" selected>Medium (recommended)</option>
              <option value="2.0">High (sharper)</option>
            </select>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="cpBtn">Compress PDF</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="result-block" id="result"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">About this tool</div>
          <div class="note-box">
            <p>This tool reduces size by re-rendering pages as optimized images inside a new PDF. It works well for scanned PDFs and uploads with size limits.</p>
            <ul>
              <li>Text in the output may no longer be selectable.</li>
              <li>For best results, use the <strong>Balanced</strong> setting.</li>
            </ul>
          </div>
          <div class="privacy-note">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" stroke="currentColor" stroke-width="1.5"/><path d="m9 12 2 2 4-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span>Processed locally in your browser.</span>
          </div>
        </div>
      </div>
    </div>`;

  wireDropZone('dz', { accept: '.pdf', multiple: false, onFiles: (files) => {
    const file = files[0];
    if (!isPdfFile(file)) { setStatus('status', 'Please select a PDF file.', 'error'); return; }
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable: false, onRemove: () => { currentFiles=[]; renderFileList('dz-list',[],{}); document.getElementById('optsPanel').style.display='none'; }});
    document.getElementById('optsPanel').style.display = 'block';
    setStatus('status', `Original size: ${fmtBytes(file.size)}.`, 'info');
  }});

  modalBody.addEventListener('click', async (e) => {
    if (e.target.id !== 'cpBtn') return;
    if (!currentFiles[0]) return;
    const btn = document.getElementById('cpBtn');
    btn.disabled = true;
    hideResult('result');
    try {
      const quality = parseFloat(document.getElementById('cpQuality').value);
      const scale = parseFloat(document.getElementById('cpScale').value);
      const bytes = await readFileAsArrayBuffer(currentFiles[0]);
      const loadingTask = pdfjsLib.getDocument({ data: bytes.slice(0) });
      const pdf = await loadingTask.promise;
      const outDoc = await PDFLib.PDFDocument.create();
      for (let i = 1; i <= pdf.numPages; i++) {
        setStatus('status', `Compressing page ${i} of ${pdf.numPages}...`, 'info');
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0,0,canvas.width,canvas.height);
        await page.render({ canvasContext: ctx, viewport }).promise;
        const blob = await canvasToBlob(canvas, 'image/jpeg', quality);
        const jpgBytes = await blob.arrayBuffer();
        const img = await outDoc.embedJpg(jpgBytes);
        // original page size in points
        const origViewport = page.getViewport({ scale: 1 });
        const p = outDoc.addPage([origViewport.width, origViewport.height]);
        p.drawImage(img, { x: 0, y: 0, width: origViewport.width, height: origViewport.height });
      }
      const out = await outDoc.save();
      const blob = new Blob([out], { type: 'application/pdf' });
      const name = baseName(currentFiles[0].name) + '-compressed.pdf';
      const before = currentFiles[0].size;
      const after = blob.size;
      const pct = before > 0 ? Math.round((1 - after / before) * 100) : 0;
      const note = after < before
        ? `Reduced by ${pct}% (${fmtBytes(before)} → ${fmtBytes(after)}).`
        : `Output is ${fmtBytes(after)}. This file was already well-optimized; try a lower quality setting for a smaller size.`;
      showResult('result', `<h4>Compression complete</h4><p>${note}</p><button class="btn btn-primary" id="dlCp">Download compressed PDF</button>`);
      document.getElementById('dlCp').addEventListener('click', () => downloadBlob(blob, name));
      downloadBlob(blob, name);
      setStatus('status', 'Done! Compressed PDF is ready.', 'success');
    } catch (err) {
      console.error(err);
      setStatus('status', 'Compression failed: ' + (err.message || 'Unknown error'), 'error');
    } finally {
      btn.disabled = false;
    }
  });
}

/* ---------- PDF: Rotate ---------- */
function renderRotatePdf(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select a PDF</div>
          ${dropZoneHTML('dz', '.pdf', false, 'Drop a PDF here', 'Choose a PDF to rotate.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Rotation</div>
          <div class="field">
            <label for="rotAngle">Rotate by</label>
            <select class="select" id="rotAngle">
              <option value="90" selected>90° clockwise</option>
              <option value="180">180°</option>
              <option value="270">90° counter-clockwise</option>
            </select>
          </div>
          <div class="field">
            <label for="rotPages">Pages to rotate</label>
            <input type="text" class="input" id="rotPages" placeholder="e.g. 1-3, 5 (leave empty for all pages)">
            <span class="hint">Leave empty to rotate all pages.</span>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="rotBtn">Rotate PDF</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="result-block" id="result"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Tip</div>
          <div class="note-box"><p>You can rotate only specific pages. For example, enter <strong>2,4</strong> to rotate just pages 2 and 4.</p></div>
        </div>
      </div>
    </div>`;

  wireDropZone('dz', { accept: '.pdf', multiple: false, onFiles: async (files) => {
    const file = files[0];
    if (!isPdfFile(file)) return;
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable: false, onRemove: () => { currentFiles=[]; renderFileList('dz-list',[],{}); document.getElementById('optsPanel').style.display='none'; }});
    document.getElementById('optsPanel').style.display = 'block';
    clearStatus('status');
  }});

  modalBody.addEventListener('click', async (e) => {
    if (e.target.id !== 'rotBtn') return;
    if (!currentFiles[0]) return;
    const btn = document.getElementById('rotBtn');
    btn.disabled = true;
    setStatus('status', 'Rotating...', 'info');
    hideResult('result');
    try {
      const bytes = await readFileAsArrayBuffer(currentFiles[0]);
      const doc = await PDFLib.PDFDocument.load(bytes);
      const total = doc.getPageCount();
      const angle = parseInt(document.getElementById('rotAngle').value, 10);
      const rangeStr = document.getElementById('rotPages').value.trim();
      let indices = [];
      if (!rangeStr) {
        indices = Array.from({length: total}, (_,i)=>i);
      } else {
        const parsed = parsePageRanges(rangeStr, total);
        if (parsed.error) { setStatus('status', parsed.error, 'error'); btn.disabled = false; return; }
        indices = parsed.pages.map(n => n-1);
      }
      const pages = doc.getPages();
      indices.forEach(i => {
        const p = pages[i];
        const current = p.getRotation().angle || 0;
        p.setRotation(PDFLib.degrees(current + angle));
      });
      const out = await doc.save();
      const blob = new Blob([out], { type: 'application/pdf' });
      const name = baseName(currentFiles[0].name) + '-rotated.pdf';
      showResult('result', `<h4>Rotation applied</h4><p>Rotated ${indices.length} page(s) by ${angle}°.</p><button class="btn btn-primary" id="dlRot">Download PDF</button>`);
      document.getElementById('dlRot').addEventListener('click', () => downloadBlob(blob, name));
      downloadBlob(blob, name);
      setStatus('status', 'Done! Rotated PDF is ready.', 'success');
    } catch (err) {
      console.error(err);
      setStatus('status', 'Failed: ' + (err.message || 'Unknown error'), 'error');
    } finally {
      btn.disabled = false;
    }
  });
}
/* ---------- PDF: JPG/Images to PDF ---------- */
function renderJpgToPdf(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Add images</div>
          ${dropZoneHTML('dz', 'image/*', true, 'Drop images here', 'JPG, PNG, WebP supported. Add multiple images.')}
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title"><span class="step">2</span> PDF settings</div>
          <div class="field">
            <label for="imgPdfSize">Page size</label>
            <select class="select" id="imgPdfSize">
              <option value="a4" selected>A4</option>
              <option value="letter">Letter</option>
              <option value="fit">Fit to image</option>
            </select>
          </div>
          <div class="field">
            <label for="imgPdfOrient">Orientation</label>
            <select class="select" id="imgPdfOrient">
              <option value="auto" selected>Auto (by image)</option>
              <option value="portrait">Portrait</option>
              <option value="landscape">Landscape</option>
            </select>
          </div>
          <div class="field">
            <label for="imgPdfMargin">Margin (mm)</label>
            <input type="number" class="input" id="imgPdfMargin" value="10" min="0" max="50">
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="imgPdfBtn" disabled>Create PDF</button>
            <button class="btn btn-ghost" id="imgPdfClear">Clear</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="result-block" id="result"></div>
        </div>
      </div>
    </div>`;

  const sync = () => {
    renderFileList('dz-list', currentFiles, {
      sortable: true,
      onRemove: (i) => { currentFiles.splice(i,1); sync(); },
      onMove: (a,b) => { if (b<0||b>=currentFiles.length) return; const [it]=currentFiles.splice(a,1); currentFiles.splice(b,0,it); sync(); }
    });
    document.getElementById('imgPdfBtn').disabled = currentFiles.length === 0;
  };

  wireDropZone('dz', { accept: 'image/*', multiple: true, onFiles: (files) => {
    const imgs = files.filter(isImageFile);
    if (!imgs.length) { setStatus('status', 'Please select image files.', 'error'); return; }
    currentFiles.push(...imgs);
    clearStatus('status');
    sync();
  }});
  document.getElementById('imgPdfClear').addEventListener('click', () => { currentFiles=[]; sync(); clearStatus('status'); hideResult('result'); });

  document.getElementById('imgPdfBtn').addEventListener('click', async () => {
    if (!currentFiles.length) return;
    const btn = document.getElementById('imgPdfBtn');
    btn.disabled = true;
    setStatus('status', 'Creating PDF...', 'info');
    hideResult('result');
    try {
      const pageSize = document.getElementById('imgPdfSize').value;
      const orient = document.getElementById('imgPdfOrient').value;
      const marginMm = parseFloat(document.getElementById('imgPdfMargin').value || '0');
      const marginPt = marginMm * 2.83465;
      const doc = await PDFLib.PDFDocument.create();

      for (let idx = 0; idx < currentFiles.length; idx++) {
        setStatus('status', `Processing image ${idx+1} of ${currentFiles.length}...`, 'info');
        const file = currentFiles[idx];
        const dataUrl = await readFileAsDataURL(file);
        const img = await loadImage(dataUrl);
        // draw to canvas to normalize (handles webp/png/jpg)
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.drawImage(img,0,0);
        const jpgBlob = await canvasToBlob(canvas, 'image/jpeg', 0.92);
        const jpgBytes = await jpgBlob.arrayBuffer();
        const embedded = await doc.embedJpg(jpgBytes);

        let pageW, pageH;
        if (pageSize === 'fit') {
          pageW = img.naturalWidth * 0.75; // px to pt approx
          pageH = img.naturalHeight * 0.75;
        } else {
          // A4: 595.28 x 841.89, Letter: 612 x 792
          const sizes = { a4: [595.28, 841.89], letter: [612, 792] };
          let [w,h] = sizes[pageSize] || sizes.a4;
          let usePortrait = h >= w;
          if (orient === 'portrait') usePortrait = true;
          else if (orient === 'landscape') usePortrait = false;
          else if (orient === 'auto') usePortrait = img.naturalHeight >= img.naturalWidth;
          pageW = usePortrait ? Math.min(w,h) : Math.max(w,h);
          pageH = usePortrait ? Math.max(w,h) : Math.min(w,h);
        }

        const page = doc.addPage([pageW, pageH]);
        const availW = Math.max(10, pageW - marginPt * 2);
        const availH = Math.max(10, pageH - marginPt * 2);
        const scale = Math.min(availW / embedded.width, availH / embedded.height);
        const drawW = embedded.width * scale;
        const drawH = embedded.height * scale;
        const x = (pageW - drawW) / 2;
        const y = (pageH - drawH) / 2;
        page.drawImage(embedded, { x, y, width: drawW, height: drawH });
      }

      const out = await doc.save();
      const blob = new Blob([out], { type: 'application/pdf' });
      const name = (currentFiles.length === 1 ? baseName(currentFiles[0].name) : 'images') + '.pdf';
      showResult('result', `<h4>PDF created</h4><p>${currentFiles.length} image(s) converted to a PDF (${fmtBytes(blob.size)}).</p><button class="btn btn-primary" id="dlImgPdf">Download PDF</button>`);
      document.getElementById('dlImgPdf').addEventListener('click', () => downloadBlob(blob, name));
      downloadBlob(blob, name);
      setStatus('status', 'Done! Your PDF is ready.', 'success');
    } catch (err) {
      console.error(err);
      setStatus('status', 'Failed: ' + (err.message || 'Unknown error'), 'error');
    } finally {
      btn.disabled = currentFiles.length === 0;
    }
  });
}

/* ---------- PDF: PDF to Images ---------- */
function renderPdfToImages(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select a PDF</div>
          ${dropZoneHTML('dz', '.pdf', false, 'Drop a PDF here', 'Each page will be converted to an image.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Output settings</div>
          <div class="field-row">
            <div class="field">
              <label for="p2iFormat">Format</label>
              <select class="select" id="p2iFormat">
                <option value="image/jpeg" selected>JPG</option>
                <option value="image/png">PNG</option>
              </select>
            </div>
            <div class="field">
              <label for="p2iScale">Quality / scale</label>
              <select class="select" id="p2iScale">
                <option value="1">1x (standard)</option>
                <option value="1.5">1.5x</option>
                <option value="2" selected>2x (sharp)</option>
              </select>
            </div>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="p2iBtn">Convert to images</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="result-block" id="result"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Note</div>
          <div class="note-box"><p>Images will be downloaded as a ZIP file when there are multiple pages. For a single-page PDF, you'll get one image.</p></div>
        </div>
      </div>
    </div>`;

  wireDropZone('dz', { accept: '.pdf', multiple: false, onFiles: (files) => {
    const file = files[0];
    if (!isPdfFile(file)) return;
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable: false, onRemove: () => { currentFiles=[]; renderFileList('dz-list',[],{}); document.getElementById('optsPanel').style.display='none'; }});
    document.getElementById('optsPanel').style.display = 'block';
    clearStatus('status');
  }});

  modalBody.addEventListener('click', async (e) => {
    if (e.target.id !== 'p2iBtn') return;
    if (!currentFiles[0]) return;
    const btn = document.getElementById('p2iBtn');
    btn.disabled = true;
    hideResult('result');
    try {
      const format = document.getElementById('p2iFormat').value;
      const scale = parseFloat(document.getElementById('p2iScale').value);
      const ext = format === 'image/png' ? 'png' : 'jpg';
      const bytes = await readFileAsArrayBuffer(currentFiles[0]);
      const pdf = await pdfjsLib.getDocument({ data: bytes.slice(0) }).promise;
      const zip = new JSZip();
      const base = baseName(currentFiles[0].name);
      for (let i = 1; i <= pdf.numPages; i++) {
        setStatus('status', `Rendering page ${i} of ${pdf.numPages}...`, 'info');
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0,0,canvas.width,canvas.height);
        await page.render({ canvasContext: ctx, viewport }).promise;
        const blob = await canvasToBlob(canvas, format, 0.92);
        const arr = await blob.arrayBuffer();
        const name = `${base}-page-${String(i).padStart(2,'0')}.${ext}`;
        if (pdf.numPages === 1) {
          downloadBlob(blob, name);
          showResult('result', `<h4>Image ready</h4><p>1 page converted to ${ext.toUpperCase()}.</p>`);
          setStatus('status', 'Done!', 'success');
          btn.disabled = false;
          return;
        }
        zip.file(name, arr);
      }
      setStatus('status', 'Packing ZIP...', 'info');
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      downloadBlob(zipBlob, base + '-images.zip');
      showResult('result', `<h4>Images ready</h4><p>${pdf.numPages} pages converted and downloaded as a ZIP.</p>`);
      setStatus('status', 'Done!', 'success');
    } catch (err) {
      console.error(err);
      setStatus('status', 'Failed: ' + (err.message || 'Unknown error'), 'error');
    } finally {
      btn.disabled = false;
    }
  });
}
/* ---------- PDF: Watermark ---------- */
function renderWatermarkPdf(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select a PDF</div>
          ${dropZoneHTML('dz', '.pdf', false, 'Drop a PDF here', 'Add a text watermark to every page.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Watermark settings</div>
          <div class="field">
            <label for="wmText">Watermark text</label>
            <input type="text" class="input" id="wmText" value="CONFIDENTIAL" placeholder="Enter watermark text">
          </div>
          <div class="field-row">
            <div class="field">
              <label for="wmSize">Font size</label>
              <input type="number" class="input" id="wmSize" value="48" min="10" max="200">
            </div>
            <div class="field">
              <label for="wmOpacity">Opacity (0-1)</label>
              <input type="number" class="input" id="wmOpacity" value="0.18" min="0.05" max="1" step="0.05">
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="wmRotation">Rotation (degrees)</label>
              <input type="number" class="input" id="wmRotation" value="-35" min="-90" max="90">
            </div>
            <div class="field">
              <label for="wmColor">Color</label>
              <select class="select" id="wmColor">
                <option value="gray" selected>Gray</option>
                <option value="red">Red</option>
                <option value="blue">Blue</option>
                <option value="teal">Teal</option>
              </select>
            </div>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="wmBtn">Apply watermark</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="result-block" id="result"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Tip</div>
          <div class="note-box"><p>Use a light opacity like <strong>0.15 - 0.25</strong> so the watermark is visible but doesn't block the content.</p></div>
        </div>
      </div>
    </div>`;

  wireDropZone('dz', { accept: '.pdf', multiple: false, onFiles: (files) => {
    const file = files[0];
    if (!isPdfFile(file)) return;
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable: false, onRemove: () => { currentFiles=[]; renderFileList('dz-list',[],{}); document.getElementById('optsPanel').style.display='none'; }});
    document.getElementById('optsPanel').style.display = 'block';
    clearStatus('status');
  }});

  modalBody.addEventListener('click', async (e) => {
    if (e.target.id !== 'wmBtn') return;
    if (!currentFiles[0]) return;
    const btn = document.getElementById('wmBtn');
    btn.disabled = true;
    setStatus('status', 'Applying watermark...', 'info');
    hideResult('result');
    try {
      const text = document.getElementById('wmText').value.trim() || 'CONFIDENTIAL';
      const size = clamp(parseFloat(document.getElementById('wmSize').value || '48'), 10, 200);
      const opacity = clamp(parseFloat(document.getElementById('wmOpacity').value || '0.18'), 0.01, 1);
      const rotation = parseFloat(document.getElementById('wmRotation').value || '0');
      const colorKey = document.getElementById('wmColor').value;
      const colors = {
        gray: PDFLib.rgb(0.35, 0.35, 0.35),
        red: PDFLib.rgb(0.75, 0.2, 0.2),
        blue: PDFLib.rgb(0.2, 0.35, 0.75),
        teal: PDFLib.rgb(0.12, 0.54, 0.48)
      };
      const color = colors[colorKey] || colors.gray;

      const bytes = await readFileAsArrayBuffer(currentFiles[0]);
      const doc = await PDFLib.PDFDocument.load(bytes);
      const font = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
      const pages = doc.getPages();
      for (const page of pages) {
        const { width, height } = page.getSize();
        const textWidth = font.widthOfTextAtSize(text, size);
        // center
        page.drawText(text, {
          x: (width - textWidth) / 2,
          y: (height - size) / 2,
          size, font, color, opacity,
          rotate: PDFLib.degrees(rotation),
        });
      }
      const out = await doc.save();
      const blob = new Blob([out], { type: 'application/pdf' });
      const name = baseName(currentFiles[0].name) + '-watermarked.pdf';
      showResult('result', `<h4>Watermark applied</h4><p>Added "${esc(text)}" to ${pages.length} page(s).</p><button class="btn btn-primary" id="dlWm">Download PDF</button>`);
      document.getElementById('dlWm').addEventListener('click', () => downloadBlob(blob, name));
      downloadBlob(blob, name);
      setStatus('status', 'Done!', 'success');
    } catch (err) {
      console.error(err);
      setStatus('status', 'Failed: ' + (err.message || 'Unknown error'), 'error');
    } finally {
      btn.disabled = false;
    }
  });
}

/* ---------- PDF: Protect ---------- */
function renderProtectPdf(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select a PDF</div>
          ${dropZoneHTML('dz', '.pdf', false, 'Drop a PDF here', 'Add a password to protect it.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Set password</div>
          <div class="field">
            <label for="ppPass">Password</label>
            <input type="password" class="input" id="ppPass" placeholder="Enter a password">
          </div>
          <div class="field">
            <label for="ppPass2">Confirm password</label>
            <input type="password" class="input" id="ppPass2" placeholder="Re-enter password">
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="ppBtn">Protect PDF</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="result-block" id="result"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Note</div>
          <div class="note-box">
            <p>This feature uses browser-based PDF encryption. If your browser build doesn't support encryption, you'll see a clear message.</p>
            <p class="mt-8"><strong>Tip:</strong> Keep your password safe. We cannot recover it.</p>
          </div>
        </div>
      </div>
    </div>`;

  wireDropZone('dz', { accept: '.pdf', multiple: false, onFiles: (files) => {
    const file = files[0];
    if (!isPdfFile(file)) return;
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable: false, onRemove: () => { currentFiles=[]; renderFileList('dz-list',[],{}); document.getElementById('optsPanel').style.display='none'; }});
    document.getElementById('optsPanel').style.display = 'block';
    clearStatus('status');
  }});

  modalBody.addEventListener('click', async (e) => {
    if (e.target.id !== 'ppBtn') return;
    if (!currentFiles[0]) return;
    const pass = document.getElementById('ppPass').value;
    const pass2 = document.getElementById('ppPass2').value;
    if (!pass) { setStatus('status', 'Please enter a password.', 'error'); return; }
    if (pass !== pass2) { setStatus('status', 'Passwords do not match.', 'error'); return; }
    const btn = document.getElementById('ppBtn');
    btn.disabled = true;
    setStatus('status', 'Encrypting PDF...', 'info');
    hideResult('result');
    try {
      const bytes = await readFileAsArrayBuffer(currentFiles[0]);
      const doc = await PDFLib.PDFDocument.load(bytes);
      if (typeof doc.encrypt !== 'function') {
        setStatus('status', 'PDF encryption is not supported by the current PDF library version in this page. As an alternative, use "Compress PDF" or another local tool that supports encryption.', 'warn');
        btn.disabled = false;
        return;
      }
      doc.encrypt({ userPassword: pass, ownerPassword: pass, permissions: { printing: 'highResolution', modifying: false, copying: false } });
      const out = await doc.save();
      const blob = new Blob([out], { type: 'application/pdf' });
      const name = baseName(currentFiles[0].name) + '-protected.pdf';
      showResult('result', `<h4>PDF protected</h4><p>Your PDF is now password-protected.</p><button class="btn btn-primary" id="dlPp">Download protected PDF</button>`);
      document.getElementById('dlPp').addEventListener('click', () => downloadBlob(blob, name));
      downloadBlob(blob, name);
      setStatus('status', 'Done!', 'success');
    } catch (err) {
      console.error(err);
      setStatus('status', 'Could not protect this PDF: ' + (err.message || 'Encryption may not be supported in this browser build.'), 'error');
    } finally {
      btn.disabled = false;
    }
  });
}

/* ---------- PDF: Unlock ---------- */
function renderUnlockPdf(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select a protected PDF</div>
          ${dropZoneHTML('dz', '.pdf', false, 'Drop a protected PDF here', 'You must know the password.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Enter password</div>
          <div class="field">
            <label for="ulPass">PDF password</label>
            <input type="password" class="input" id="ulPass" placeholder="Enter the PDF password">
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="ulBtn">Unlock PDF</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="result-block" id="result"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Note</div>
          <div class="note-box"><p>This removes password protection by opening the file with your password and saving a new unlocked copy. It only works for PDFs you are authorized to access.</p></div>
        </div>
      </div>
    </div>`;

  wireDropZone('dz', { accept: '.pdf', multiple: false, onFiles: (files) => {
    const file = files[0];
    if (!isPdfFile(file)) return;
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable: false, onRemove: () => { currentFiles=[]; renderFileList('dz-list',[],{}); document.getElementById('optsPanel').style.display='none'; }});
    document.getElementById('optsPanel').style.display = 'block';
    clearStatus('status');
  }});

  modalBody.addEventListener('click', async (e) => {
    if (e.target.id !== 'ulBtn') return;
    if (!currentFiles[0]) return;
    const password = document.getElementById('ulPass').value;
    if (!password) { setStatus('status', 'Please enter the password.', 'error'); return; }
    const btn = document.getElementById('ulBtn');
    btn.disabled = true;
    setStatus('status', 'Unlocking...', 'info');
    hideResult('result');
    try {
      const bytes = await readFileAsArrayBuffer(currentFiles[0]);
      // pdf-lib supports password option in load
      const doc = await PDFLib.PDFDocument.load(bytes, { password });
      const out = await doc.save();
      const blob = new Blob([out], { type: 'application/pdf' });
      const name = baseName(currentFiles[0].name) + '-unlocked.pdf';
      showResult('result', `<h4>PDF unlocked</h4><p>A new unlocked copy is ready.</p><button class="btn btn-primary" id="dlUl">Download unlocked PDF</button>`);
      document.getElementById('dlUl').addEventListener('click', () => downloadBlob(blob, name));
      downloadBlob(blob, name);
      setStatus('status', 'Done!', 'success');
    } catch (err) {
      console.error(err);
      setStatus('status', 'Could not unlock this PDF. Check the password and try again.', 'error');
    } finally {
      btn.disabled = false;
    }
  });
}
/* ---------- PDF: Organize / Reorder pages ---------- */
function renderOrganizePdf(tool) {
  currentFiles = [];
  let totalPages = 0;
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select a PDF</div>
          ${dropZoneHTML('dz', '.pdf', false, 'Drop a PDF here', 'Reorder, duplicate, or remove pages.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> New page order</div>
          <div class="field">
            <label for="ordOrder">Page order</label>
            <input type="text" class="input" id="ordOrder" placeholder="e.g. 3,1,2,4">
            <span class="hint" id="ordHint">Enter the page numbers in the order you want. You can repeat or skip pages.</span>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="ordBtn">Create new PDF</button>
            <button class="btn btn-ghost" id="ordReverse">Reverse order</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="result-block" id="result"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Examples</div>
          <div class="note-box">
            <ul>
              <li><strong>2,1,3</strong> swaps first two pages</li>
              <li><strong>1,1,2</strong> duplicates page 1</li>
              <li><strong>1,3</strong> removes page 2</li>
            </ul>
          </div>
        </div>
      </div>
    </div>`;

  wireDropZone('dz', { accept: '.pdf', multiple: false, onFiles: async (files) => {
    const file = files[0];
    if (!isPdfFile(file)) return;
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable: false, onRemove: () => { currentFiles=[]; renderFileList('dz-list',[],{}); document.getElementById('optsPanel').style.display='none'; }});
    try {
      const bytes = await readFileAsArrayBuffer(file);
      const doc = await PDFLib.PDFDocument.load(bytes);
      totalPages = doc.getPageCount();
      document.getElementById('optsPanel').style.display = 'block';
      document.getElementById('ordOrder').value = Array.from({length: totalPages}, (_,i)=>i+1).join(',');
      document.getElementById('ordHint').textContent = `This PDF has ${totalPages} page(s). Enter the new order using numbers 1-${totalPages}.`;
      clearStatus('status');
    } catch (err) {
      setStatus('status', 'Could not read PDF.', 'error');
    }
  }});

  modalBody.addEventListener('click', async (e) => {
    if (e.target.id === 'ordReverse') {
      const inp = document.getElementById('ordOrder');
      if (inp) inp.value = inp.value.split(/[\s,]+/).filter(Boolean).reverse().join(',');
      return;
    }
    if (e.target.id !== 'ordBtn') return;
    if (!currentFiles[0]) return;
    const raw = document.getElementById('ordOrder').value.trim();
    const parts = raw.split(/[\s,]+/).filter(Boolean);
    if (!parts.length) { setStatus('status', 'Please enter a page order.', 'error'); return; }
    const order = [];
    for (const p of parts) {
      if (!/^\d+$/.test(p)) { setStatus('status', `Invalid page number: "${p}"`, 'error'); return; }
      const n = parseInt(p, 10);
      if (n < 1 || n > totalPages) { setStatus('status', `Page ${n} is out of range (1-${totalPages}).`, 'error'); return; }
      order.push(n-1);
    }
    const btn = document.getElementById('ordBtn');
    btn.disabled = true;
    setStatus('status', 'Building new PDF...', 'info');
    hideResult('result');
    try {
      const bytes = await readFileAsArrayBuffer(currentFiles[0]);
      const src = await PDFLib.PDFDocument.load(bytes);
      const outDoc = await PDFLib.PDFDocument.create();
      const copied = await outDoc.copyPages(src, order);
      copied.forEach(p => outDoc.addPage(p));
      const out = await outDoc.save();
      const blob = new Blob([out], { type: 'application/pdf' });
      const name = baseName(currentFiles[0].name) + '-reordered.pdf';
      showResult('result', `<h4>PDF created</h4><p>New PDF has ${order.length} page(s).</p><button class="btn btn-primary" id="dlOrd">Download PDF</button>`);
      document.getElementById('dlOrd').addEventListener('click', () => downloadBlob(blob, name));
      downloadBlob(blob, name);
      setStatus('status', 'Done!', 'success');
    } catch (err) {
      console.error(err);
      setStatus('status', 'Failed: ' + (err.message || 'Unknown error'), 'error');
    } finally {
      btn.disabled = false;
    }
  });
}

/* ---------- PDF: Metadata ---------- */
function renderPdfMetadata(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select a PDF</div>
          ${dropZoneHTML('dz', '.pdf', false, 'Drop a PDF here', 'View and edit PDF information.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> PDF information</div>
          <div class="field"><label for="metaTitle">Title</label><input type="text" class="input" id="metaTitle"></div>
          <div class="field"><label for="metaAuthor">Author</label><input type="text" class="input" id="metaAuthor"></div>
          <div class="field"><label for="metaSubject">Subject</label><input type="text" class="input" id="metaSubject"></div>
          <div class="field"><label for="metaKeywords">Keywords (comma separated)</label><input type="text" class="input" id="metaKeywords"></div>
          <div class="action-row">
            <button class="btn btn-primary" id="metaBtn">Save PDF</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="result-block" id="result"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">About</div>
          <div class="note-box"><p>Metadata helps identify a document (title, author, etc.). This updates the PDF info fields and downloads a new copy.</p></div>
        </div>
      </div>
    </div>`;

  wireDropZone('dz', { accept: '.pdf', multiple: false, onFiles: async (files) => {
    const file = files[0];
    if (!isPdfFile(file)) return;
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable: false, onRemove: () => { currentFiles=[]; renderFileList('dz-list',[],{}); document.getElementById('optsPanel').style.display='none'; }});
    try {
      const bytes = await readFileAsArrayBuffer(file);
      const doc = await PDFLib.PDFDocument.load(bytes);
      document.getElementById('optsPanel').style.display = 'block';
      document.getElementById('metaTitle').value = doc.getTitle() || '';
      document.getElementById('metaAuthor').value = doc.getAuthor() || '';
      document.getElementById('metaSubject').value = doc.getSubject() || '';
      const kw = doc.getKeywords();
      document.getElementById('metaKeywords').value = kw || '';
      clearStatus('status');
    } catch (err) {
      setStatus('status', 'Could not read PDF.', 'error');
    }
  }});

  modalBody.addEventListener('click', async (e) => {
    if (e.target.id !== 'metaBtn') return;
    if (!currentFiles[0]) return;
    const btn = document.getElementById('metaBtn');
    btn.disabled = true;
    try {
      const bytes = await readFileAsArrayBuffer(currentFiles[0]);
      const doc = await PDFLib.PDFDocument.load(bytes);
      doc.setTitle(document.getElementById('metaTitle').value.trim());
      doc.setAuthor(document.getElementById('metaAuthor').value.trim());
      doc.setSubject(document.getElementById('metaSubject').value.trim());
      const kw = document.getElementById('metaKeywords').value.split(',').map(s=>s.trim()).filter(Boolean);
      doc.setKeywords(kw);
      doc.setProducer('Patel Tools');
      doc.setModificationDate(new Date());
      const out = await doc.save();
      const blob = new Blob([out], { type: 'application/pdf' });
      const name = baseName(currentFiles[0].name) + '-updated.pdf';
      showResult('result', `<h4>Metadata updated</h4><p>Saved with new PDF info.</p><button class="btn btn-primary" id="dlMeta">Download PDF</button>`);
      document.getElementById('dlMeta').addEventListener('click', () => downloadBlob(blob, name));
      downloadBlob(blob, name);
      setStatus('status', 'Done!', 'success');
    } catch (err) {
      console.error(err);
      setStatus('status', 'Failed: ' + (err.message || 'Unknown error'), 'error');
    } finally { btn.disabled = false; }
  });
}

/* ---------- PDF: PDF to Text ---------- */
function renderPdfToText(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select a PDF</div>
          ${dropZoneHTML('dz', '.pdf', false, 'Drop a PDF here', 'Extract selectable text from the PDF.')}
          <div class="action-row" id="p2tActions" style="display:none;">
            <button class="btn btn-primary" id="p2tBtn">Extract text</button>
          </div>
          <div class="status-msg" id="status"></div>
        </div>
      </div>
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">2</span> Extracted text</div>
          <div class="field">
            <textarea class="input" id="p2tOut" placeholder="Extracted text will appear here..." style="min-height:320px;"></textarea>
          </div>
          <div class="action-row">
            <button class="btn btn-secondary" id="p2tCopy">Copy text</button>
            <button class="btn btn-ghost" id="p2tDownload">Download .txt</button>
          </div>
        </div>
      </div>
    </div>`;

  wireDropZone('dz', { accept: '.pdf', multiple: false, onFiles: (files) => {
    const file = files[0];
    if (!isPdfFile(file)) return;
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable: false, onRemove: () => { currentFiles=[]; renderFileList('dz-list',[],{}); document.getElementById('p2tActions').style.display='none'; }});
    document.getElementById('p2tActions').style.display = 'flex';
    clearStatus('status');
  }});

  modalBody.addEventListener('click', async (e) => {
    if (e.target.id === 'p2tBtn') {
      if (!currentFiles[0]) return;
      const btn = document.getElementById('p2tBtn');
      btn.disabled = true;
      setStatus('status', 'Extracting text...', 'info');
      try {
        const bytes = await readFileAsArrayBuffer(currentFiles[0]);
        const pdf = await pdfjsLib.getDocument({ data: bytes.slice(0) }).promise;
        let out = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          setStatus('status', `Reading page ${i} of ${pdf.numPages}...`, 'info');
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          const strings = content.items.map(it => it.str);
          out += strings.join(' ') + '\n\n';
        }
        out = out.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
        document.getElementById('p2tOut').value = out || '[No selectable text found. This PDF may be scanned/image-based.]';
        setStatus('status', `Done! Extracted text from ${pdf.numPages} page(s).`, 'success');
      } catch (err) {
        console.error(err);
        setStatus('status', 'Failed: ' + (err.message || 'Unknown error'), 'error');
      } finally { btn.disabled = false; }
    }
    if (e.target.id === 'p2tCopy') {
      const text = document.getElementById('p2tOut').value;
      try { await navigator.clipboard.writeText(text); setStatus('status', 'Copied to clipboard.', 'success'); }
      catch { setStatus('status', 'Could not copy automatically. Please copy manually.', 'warn'); }
    }
    if (e.target.id === 'p2tDownload') {
      const text = document.getElementById('p2tOut').value || '';
      const name = (currentFiles[0] ? baseName(currentFiles[0].name) : 'extracted') + '.txt';
      downloadBlob(new Blob([text], {type: 'text/plain;charset=utf-8'}), name);
    }
  });
}


/* ---------- Image: Compress (reduce KB) ---------- */
function renderCompressImage(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select an image</div>
          ${dropZoneHTML('dz', 'image/*', false, 'Drop an image here', 'JPG, PNG, WebP supported.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Compression settings</div>
          <div class="field">
            <label for="ciTarget">Target size (KB)</label>
            <input type="number" class="input" id="ciTarget" value="200" min="10" max="50000">
            <span class="hint">Target size set karein (jaise 100 KB, 200 KB). Original width/height same rahegi.</span>
          </div>
          <div class="field">
            <label for="ciFormat">Output format</label>
            <select class="select" id="ciFormat">
              <option value="image/jpeg" selected>JPG (best for small KB)</option>
              <option value="image/webp">WebP (small & good quality)</option>
              <option value="keep">Keep original format</option>
            </select>
          </div>
          <div class="field">
            <label>Quality: <span id="ciQualityVal">0.92</span></label>
            <div class="range-wrap">
              <input type="range" id="ciQuality" min="0.4" max="1" step="0.01" value="0.92">
              <span class="range-val" id="ciQualityVal2">92%</span>
            </div>
            <span class="hint">Sirf file size (KB) kam hoga. Image ki width/height change nahi hogi (no resize).</span>
          </div>
          <div class="field">
            <label style="display:flex;align-items:center;gap:8px;font-weight:500;">
              <input type="checkbox" id="ciKeepDim" checked>
              Keep original dimensions (recommended)
            </label>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="ciBtn">Compress image</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="result-block" id="result"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Preview</div>
          <div class="preview-box" id="ciPreview"><div class="preview-placeholder"><div class="ph-icon"><svg width="34" height="34" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.6"/><circle cx="8.5" cy="9" r="1.3" fill="currentColor"/><path d="m21 15-4.5-4.5L7 20" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div><p>Image preview will appear here</p></div></div>
          <p class="small muted mt-8" id="ciMeta"></p>
          <div class="note-box mt-16">
            <strong>Note:</strong> Ye tool sirf size (KB) kam karta hai. Dimensions same rehti hain, isliye photo crop/resize nahi hogi.
          </div>
        </div>
      </div>
    </div>`;

  modalBody.addEventListener('input', (e) => {
    if (e.target.id === 'ciQuality') {
      document.getElementById('ciQualityVal').textContent = e.target.value;
      document.getElementById('ciQualityVal2').textContent = Math.round(parseFloat(e.target.value)*100) + '%';
    }
  });

  wireDropZone('dz', { accept: 'image/*', multiple: false, onFiles: async (files) => {
    const file = files[0];
    if (!isImageFile(file)) { setStatus('status', 'Please select an image.', 'error'); return; }
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable: false, onRemove: () => { currentFiles=[]; renderFileList('dz-list',[],{}); document.getElementById('optsPanel').style.display='none'; }});
    document.getElementById('optsPanel').style.display = 'block';
    const url = makeObjectUrl(file);
    document.getElementById('ciPreview').innerHTML = `<img src="${url}" alt="Preview">`;
    const img = await loadImage(url);
    document.getElementById('ciMeta').textContent = `Original: ${img.naturalWidth} x ${img.naturalHeight}px | ${fmtBytes(file.size)}`;
    const kb = Math.round(file.size/1024);
    const target = kb > 500 ? 200 : kb > 200 ? 100 : Math.max(20, Math.round(kb * 0.7));
    document.getElementById('ciTarget').value = target;
    clearStatus('status');
  }});

  modalBody.addEventListener('click', async (e) => {
    if (e.target.id !== 'ciBtn') return;
    if (!currentFiles[0]) return;
    const btn = document.getElementById('ciBtn');
    btn.disabled = true;
    hideResult('result');
    setStatus('status', 'Compressing...', 'info');
    try {
      const file = currentFiles[0];
      const targetKB = Math.max(5, parseFloat(document.getElementById('ciTarget').value || '200'));
      const targetBytes = targetKB * 1024;
      let format = document.getElementById('ciFormat').value;
      if (format === 'keep') {
        format = (file.type === 'image/png') ? 'image/png' : (file.type === 'image/webp') ? 'image/webp' : 'image/jpeg';
      }
      const keepDim = document.getElementById('ciKeepDim').checked;
      let quality = parseFloat(document.getElementById('ciQuality').value || '0.92');
      const dataUrl = await readFileAsDataURL(file);
      const img = await loadImage(dataUrl);

      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (format === 'image/jpeg') { ctx.fillStyle = '#ffffff'; ctx.fillRect(0,0,canvas.width,canvas.height); }
      ctx.drawImage(img, 0, 0);

      let blob = await canvasToBlob(canvas, format, quality);

      if (format !== 'image/png') {
        let q = quality;
        let attempts = 0;
        // lower quality gradually to reach target size, keeping dimensions same
        while (blob.size > targetBytes && q > 0.35 && attempts < 25) {
          q = Math.max(0.35, q - 0.03);
          blob = await canvasToBlob(canvas, format, q);
          attempts++;
        }
        // only if user unchecked keep dimensions, allow mild resize as last resort
        if (!keepDim && blob.size > targetBytes) {
          let scale = 1;
          while (blob.size > targetBytes && scale > 0.5) {
            scale -= 0.05;
            const c2 = document.createElement('canvas');
            c2.width = Math.max(1, Math.round(img.naturalWidth * scale));
            c2.height = Math.max(1, Math.round(img.naturalHeight * scale));
            const x2 = c2.getContext('2d');
            if (format === 'image/jpeg') { x2.fillStyle = '#ffffff'; x2.fillRect(0,0,c2.width,c2.height); }
            x2.drawImage(img, 0, 0, c2.width, c2.height);
            blob = await canvasToBlob(c2, format, Math.max(0.45, q));
          }
        }
      }

      const ext = format === 'image/png' ? 'png' : format === 'image/webp' ? 'webp' : 'jpg';
      const name = baseName(file.name) + '-compressed.' + ext;
      const before = file.size;
      const after = blob.size;
      const pct = before > 0 ? Math.round((1 - after / before) * 100) : 0;
      const url = makeObjectUrl(blob);
      document.getElementById('ciPreview').innerHTML = `<img src="${url}" alt="Compressed preview">`;
      const hit = after <= targetBytes;
      let msg = `${fmtBytes(before)} ? <strong>${fmtBytes(after)}</strong> (${pct >= 0 ? pct + '% smaller' : 'size changed'}).`;
      msg += ` Dimensions: ${img.naturalWidth} x ${img.naturalHeight}px (same).`;
      if (hit) msg += ` Target ${targetKB} KB ke andar aa gaya.`;
      else msg += ` Target ${targetKB} KB tak bina resize ke nahi pahunch paya. JPG/WebP try karein ya target thoda bada rakhein.`;
      if (format === 'image/png' && !hit) msg += ` PNG lossless hota hai, isliye KB kam karna limited hai. JPG choose karein.`;

      showResult('result', `<h4>${hit ? 'Compressed successfully' : 'Compressed (best effort)'}</h4>
        <p>${msg}</p>
        <button class="btn btn-primary" id="dlCi">Download image</button>`);
      document.getElementById('dlCi').addEventListener('click', () => downloadBlob(blob, name));
      downloadBlob(blob, name);
      setStatus('status', hit ? 'Done! Image compressed (dimensions same).' : 'Done! Best possible size without resizing.', hit ? 'success' : 'warn');
    } catch (err) {
      console.error(err);
      setStatus('status', 'Failed: ' + (err.message || 'Unknown error'), 'error');
    } finally {
      btn.disabled = false;
    }
  });
}

/* ---------- Image: Resize ---------- */
function renderResizeImage(tool) {
  currentFiles = [];
  let img = null, naturalW = 0, naturalH = 0, aspect = 1;
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select an image</div>
          ${dropZoneHTML('dz', 'image/*', false, 'Drop an image here', 'JPG, PNG, WebP supported.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Resize settings</div>
          <div class="field-row">
            <div class="field">
              <label for="rsUnit">Unit</label>
              <select class="select" id="rsUnit">
                <option value="px" selected>Pixels (px)</option>
                <option value="cm">Centimeters (cm)</option>
                <option value="mm">Millimeters (mm)</option>
                <option value="in">Inches (in)</option>
                <option value="percent">Percentage (%)</option>
              </select>
            </div>
            <div class="field">
              <label for="rsDpi">DPI (for cm/mm/in)</label>
              <input type="number" class="input" id="rsDpi" value="300" min="72" max="1200">
            </div>
          </div>
          <div class="field-row">
            <div class="field"><label for="rsW">Width</label><input type="number" class="input" id="rsW" min="0" step="any"></div>
            <div class="field"><label for="rsH">Height</label><input type="number" class="input" id="rsH" min="0" step="any"></div>
          </div>
          <div class="field">
            <label style="display:flex;align-items:center;gap:8px;font-weight:500;"><input type="checkbox" id="rsLock" checked> Keep aspect ratio</label>
          </div>
          <div class="field">
            <label for="rsPct">Quick scale (%)</label>
            <div class="range-wrap">
              <input type="range" id="rsPct" min="1" max="200" value="100">
              <span class="range-val" id="rsPctVal">100%</span>
            </div>
          </div>
          <div class="field">
            <label for="rsFormat">Output format</label>
            <select class="select" id="rsFormat">
              <option value="image/jpeg" selected>JPG</option>
              <option value="image/png">PNG</option>
              <option value="image/webp">WebP</option>
            </select>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="rsBtn">Resize & download</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="result-block" id="result"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Preview</div>
          <div class="preview-box" id="rsPreview"><div class="preview-placeholder"><div class="ph-icon"><svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.6"/><path d="M14 3v4a1 1 0 0 0 1 1h4" stroke="currentColor" stroke-width="1.6"/></svg></div><p>Preview will appear here</p></div></div>
          <p class="small muted mt-8" id="rsMeta"></p>
          <div class="note-box mt-16"><strong>Tip:</strong> px/cm/mm/in select karke exact size de sakte hain. cm/mm/in ke liye DPI use hota hai (print ke liye 300 DPI recommended).</div>
        </div>
      </div>
    </div>`;

  function getDpi(){ return Math.max(72, parseFloat(document.getElementById('rsDpi').value||'300')); }
  function pxToUnit(px, unit){ const dpi=getDpi(); if(unit==='px') return px; if(unit==='in') return px/dpi; if(unit==='cm') return (px/dpi)*2.54; if(unit==='mm') return (px/dpi)*25.4; if(unit==='percent') return (px/naturalW)*100; return px; }
  function unitToPx(val, unit, isHeight){ const dpi=getDpi(); if(unit==='px') return val; if(unit==='in') return val*dpi; if(unit==='cm') return (val/2.54)*dpi; if(unit==='mm') return (val/25.4)*dpi; if(unit==='percent') return ((isHeight?naturalH:naturalW) * val)/100; return val; }
  function roundForUnit(v, unit){ if(unit==='px' || unit==='percent') return Math.round(v*100)/100; return Math.round(v*1000)/1000; }

  function setInputsFromPx(wPx, hPx){
    const unit=document.getElementById('rsUnit').value;
    document.getElementById('rsW').value = roundForUnit(pxToUnit(wPx, unit), unit);
    document.getElementById('rsH').value = roundForUnit(pxToUnit(hPx, unit), unit);
  }
  function readPx(){
    const unit=document.getElementById('rsUnit').value;
    const wVal=parseFloat(document.getElementById('rsW').value||'0');
    const hVal=parseFloat(document.getElementById('rsH').value||'0');
    return { wPx: unitToPx(wVal, unit, false), hPx: unitToPx(hVal, unit, true), unit };
  }

  function syncFromW(){
    if(!document.getElementById('rsLock').checked) return;
    const {wPx, unit} = readPx();
    if(wPx>0){ document.getElementById('rsH').value = roundForUnit(pxToUnit(wPx/aspect, unit), unit); }
  }
  function syncFromH(){
    if(!document.getElementById('rsLock').checked) return;
    const {hPx, unit} = readPx();
    if(hPx>0){ document.getElementById('rsW').value = roundForUnit(pxToUnit(hPx*aspect, unit), unit); }
  }

  modalBody.addEventListener('change', (e) => {
    if(e.target.id === 'rsUnit' || e.target.id === 'rsDpi') {
      if(naturalW) {
        const cur = readPx();
        // when switching unit, keep current pixel size; but readPx uses new unit values - so handle by storing px before change not easy.
        // simpler: reset to current percent/px based on natural? better preserve by recalculating from last px stored.
      }
    }
  });
  // store last px
  let lastWPx = 0, lastHPx = 0;
  function rememberPx(){ const p=readPx(); lastWPx=p.wPx; lastHPx=p.hPx; }
  function refreshFromLastPx(){ if(lastWPx>0) setInputsFromPx(lastWPx,lastHPx); }

  modalBody.addEventListener('change', (e) => {
    if(e.target.id === 'rsUnit') { refreshFromLastPx(); }
    if(e.target.id === 'rsDpi') { /* dpi affects cm/mm/in conversions; keep px */ refreshFromLastPx(); }
  });

  modalBody.addEventListener('input', (e) => {
    if(e.target.id === 'rsW'){ syncFromW(); rememberPx(); }
    if(e.target.id === 'rsH'){ syncFromH(); rememberPx(); }
    if(e.target.id === 'rsPct'){
      const pct=parseFloat(e.target.value||'100');
      document.getElementById('rsPctVal').textContent = Math.round(pct)+'%';
      if(naturalW){ lastWPx = naturalW*pct/100; lastHPx = naturalH*pct/100; refreshFromLastPx(); }
    }
  });

  wireDropZone('dz', { accept: 'image/*', multiple: false, onFiles: async (files) => {
    const file = files[0];
    if (!isImageFile(file)) return;
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable: false, onRemove: () => { currentFiles=[]; img=null; renderFileList('dz-list',[],{}); document.getElementById('optsPanel').style.display='none'; }});
    const url = makeObjectUrl(file);
    img = await loadImage(url);
    naturalW = img.naturalWidth; naturalH = img.naturalHeight; aspect = naturalW / naturalH;
    document.getElementById('rsPreview').innerHTML = `<img src="${url}" alt="Preview">`;
    document.getElementById('rsMeta').textContent = `Original: ${naturalW} x ${naturalH}px | ${fmtBytes(file.size)}`;
    document.getElementById('optsPanel').style.display = 'block';
    lastWPx = naturalW; lastHPx = naturalH;
    setInputsFromPx(naturalW, naturalH);
    clearStatus('status');
  }});

  modalBody.addEventListener('click', async (e) => {
    if (e.target.id !== 'rsBtn') return;
    if (!currentFiles[0] || !img) return;
    rememberPx();
    const w = Math.max(1, Math.round(lastWPx));
    const h = Math.max(1, Math.round(lastHPx));
    const format = document.getElementById('rsFormat').value;
    const btn = document.getElementById('rsBtn'); btn.disabled = true;
    setStatus('status','Resizing...','info');
    try {
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext('2d');
      if(format === 'image/jpeg'){ ctx.fillStyle = '#ffffff'; ctx.fillRect(0,0,w,h); }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, w, h);
      const blob = await canvasToBlob(canvas, format, 0.95);
      const ext = format==='image/png'?'png':format==='image/webp'?'webp':'jpg';
      const name = baseName(currentFiles[0].name) + `-${w}x${h}.${ext}`;
      downloadBlob(blob, name);
      const url = makeObjectUrl(blob);
      document.getElementById('rsPreview').innerHTML = `<img src="${url}" alt="Resized preview">`;
      document.getElementById('rsMeta').textContent = `Resized: ${w} x ${h}px | ${fmtBytes(blob.size)} (Original: ${naturalW}x${naturalH}px)`;
      showResult('result', `<h4>Resize complete</h4><p>New size: ${w} x ${h}px (${fmtBytes(blob.size)}).</p><button class="btn btn-primary" id="dlRs">Download again</button>`);
      document.getElementById('dlRs').addEventListener('click', ()=>downloadBlob(blob,name));
      setStatus('status','Done! Image resized.','success');
    } catch (err) {
      console.error(err);
      setStatus('status', 'Failed: ' + (err.message || 'Unknown error'), 'error');
    } finally { btn.disabled = false; }
  });
}

/* ---------- Image: Crop ---------- */
function renderCropImage(tool) {
  currentFiles = [];
  let img = null, imgUrl = null;
  let crop = { x: 20, y: 20, w: 200, h: 200 };
  let dragging = null;
  let dragStart = null;
  let scale = 1;
  let aspect = null; // null = free

  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select an image</div>
          ${dropZoneHTML('dz', 'image/*', false, 'Drop an image to crop', 'JPG, PNG, WebP supported.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Crop settings</div>
          <div class="field">
            <label for="crAspect">Crop ratio</label>
            <select class="select" id="crAspect">
              <option value="free" selected>Free (custom)</option>
              <option value="1:1">1:1 (Square)</option>
              <option value="4:3">4:3</option>
              <option value="3:4">3:4</option>
              <option value="16:9">16:9</option>
              <option value="3:2">3:2</option>
              <option value="2:3">2:3</option>
              <option value="35:45">Passport 35x45</option>
              <option value="2:2">Passport 2x2</option>
            </select>
            <span class="hint">Mouse se crop box ko move/resize kar sakte hain.</span>
          </div>
          <div class="field-row">
            <div class="field"><label for="crW">Width (px)</label><input type="number" class="input" id="crW" min="1"></div>
            <div class="field"><label for="crH">Height (px)</label><input type="number" class="input" id="crH" min="1"></div>
          </div>
          <div class="field-row">
            <div class="field"><label for="crX">X (px)</label><input type="number" class="input" id="crX" min="0"></div>
            <div class="field"><label for="crY">Y (px)</label><input type="number" class="input" id="crY" min="0"></div>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="crBtn">Crop & download</button>
            <button class="btn btn-ghost" id="crReset">Reset selection</button>
          </div>
          <div class="status-msg" id="status"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Preview (mouse se crop karein)</div>
          <div class="preview-box" id="crPreview" style="min-height:340px; padding:8px;">
            <div class="preview-placeholder"><div class="ph-icon"><svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.6"/><path d="M14 3v4a1 1 0 0 0 1 1h4" stroke="currentColor" stroke-width="1.6"/></svg></div><p>Image will appear here</p></div>
          </div>
          <p class="small muted mt-8" id="crMeta"></p>
        </div>
      </div>
    </div>`;

  function applyAspectFromSelection() {
    if (!aspect || !img) return;
    // adjust height based on width
    let newH = crop.w / aspect;
    if (crop.y + newH > img.naturalHeight) {
      newH = img.naturalHeight - crop.y;
      crop.w = newH * aspect;
    }
    crop.h = newH;
    clampCrop();
  }

  function drawCropper() {
    const box = document.getElementById('crPreview');
    if (!img) return;
    const maxW = Math.max(200, box.clientWidth - 16);
    const maxH = 460;
    scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight, 1);
    const dispW = Math.round(img.naturalWidth * scale);
    const dispH = Math.round(img.naturalHeight * scale);
    box.innerHTML = `
      <div style="position:relative; width:${dispW}px; height:${dispH}px; user-select:none; touch-action:none; margin:0 auto;" id="crStage">
        <img src="${imgUrl}" alt="Crop" style="width:${dispW}px;height:${dispH}px;display:block;border-radius:4px;pointer-events:none;">
        <div id="crBox" style="position:absolute; left:${crop.x*scale}px; top:${crop.y*scale}px; width:${crop.w*scale}px; height:${crop.h*scale}px; border:2px solid #fff; box-shadow:0 0 0 9999px rgba(31,42,46,0.38); cursor:move; box-sizing:border-box;">
          <div data-handle="nw" style="position:absolute;left:-6px;top:-6px;width:12px;height:12px;background:#1E8A7A;border:2px solid #fff;border-radius:2px;cursor:nwse-resize;"></div>
          <div data-handle="ne" style="position:absolute;right:-6px;top:-6px;width:12px;height:12px;background:#1E8A7A;border:2px solid #fff;border-radius:2px;cursor:nesw-resize;"></div>
          <div data-handle="sw" style="position:absolute;left:-6px;bottom:-6px;width:12px;height:12px;background:#1E8A7A;border:2px solid #fff;border-radius:2px;cursor:nesw-resize;"></div>
          <div data-handle="se" style="position:absolute;right:-6px;bottom:-6px;width:12px;height:12px;background:#1E8A7A;border:2px solid #fff;border-radius:2px;cursor:nwse-resize;"></div>
          <div data-handle="n" style="position:absolute;left:50%;top:-5px;transform:translateX(-50%);width:12px;height:10px;background:#fff;border:1px solid #1E8A7A;border-radius:2px;cursor:ns-resize;"></div>
          <div data-handle="s" style="position:absolute;left:50%;bottom:-5px;transform:translateX(-50%);width:12px;height:10px;background:#fff;border:1px solid #1E8A7A;border-radius:2px;cursor:ns-resize;"></div>
          <div data-handle="e" style="position:absolute;right:-5px;top:50%;transform:translateY(-50%);width:10px;height:12px;background:#fff;border:1px solid #1E8A7A;border-radius:2px;cursor:ew-resize;"></div>
          <div data-handle="w" style="position:absolute;left:-5px;top:50%;transform:translateY(-50%);width:10px;height:12px;background:#fff;border:1px solid #1E8A7A;border-radius:2px;cursor:ew-resize;"></div>
        </div>
      </div>`;
    wireCropDrag();
    updateCropFields();
  }

  function updateCropFields() {
    const w = document.getElementById('crW');
    const h = document.getElementById('crH');
    const x = document.getElementById('crX');
    const y = document.getElementById('crY');
    if (w) w.value = Math.round(crop.w);
    if (h) h.value = Math.round(crop.h);
    if (x) x.value = Math.round(crop.x);
    if (y) y.value = Math.round(crop.y);
    const meta = document.getElementById('crMeta');
    if (meta && img) meta.textContent = `Original: ${img.naturalWidth} x ${img.naturalHeight}px | Crop: ${Math.round(crop.w)} x ${Math.round(crop.h)}px`;
  }

  function clampCrop() {
    crop.w = clamp(crop.w, 20, img.naturalWidth);
    crop.h = clamp(crop.h, 20, img.naturalHeight);
    crop.x = clamp(crop.x, 0, Math.max(0, img.naturalWidth - crop.w));
    crop.y = clamp(crop.y, 0, Math.max(0, img.naturalHeight - crop.h));
  }

  function wireCropDrag() {
    const stage = document.getElementById('crStage');
    const box = document.getElementById('crBox');
    if (!stage || !box) return;

    const getPos = (ev) => {
      const r = stage.getBoundingClientRect();
      const p = (ev.touches && ev.touches[0]) ? ev.touches[0] : (ev.changedTouches && ev.changedTouches[0]) ? ev.changedTouches[0] : ev;
      return { x: (p.clientX - r.left) / scale, y: (p.clientY - r.top) / scale };
    };

    const onDown = (ev) => {
      ev.preventDefault();
      const handle = ev.target.dataset ? ev.target.dataset.handle : null;
      dragging = handle || 'move';
      const pos = getPos(ev);
      dragStart = { px: pos.x, py: pos.y, crop: { ...crop } };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
      window.addEventListener('touchmove', onMove, {passive:false});
      window.addEventListener('touchend', onUp);
    };
    const onMove = (ev) => {
      if (!dragging || !dragStart) return;
      if (ev.cancelable) ev.preventDefault();
      const pos = getPos(ev);
      const dx = pos.x - dragStart.px;
      const dy = pos.y - dragStart.py;
      const c = dragStart.crop;
      if (dragging === 'move') {
        crop.x = c.x + dx; crop.y = c.y + dy;
      } else if (dragging === 'se') {
        crop.w = c.w + dx; crop.h = aspect ? (crop.w / aspect) : (c.h + dy);
      } else if (dragging === 'sw') {
        crop.x = c.x + dx; crop.w = c.w - dx; crop.h = aspect ? (crop.w / aspect) : (c.h + dy);
      } else if (dragging === 'ne') {
        crop.y = aspect ? (c.y + (c.h - (c.w + dx) / aspect)) : (c.y + dy);
        crop.w = c.w + dx; crop.h = aspect ? (crop.w / aspect) : (c.h - dy);
        if (aspect) { /* keep top anchored by recalcing y */ crop.y = c.y + (c.h - crop.h); }
      } else if (dragging === 'nw') {
        crop.x = c.x + dx; crop.w = c.w - dx;
        if (aspect) { crop.h = crop.w / aspect; crop.y = c.y + (c.h - crop.h); }
        else { crop.y = c.y + dy; crop.h = c.h - dy; }
      } else if (dragging === 'n') {
        if (!aspect) { crop.y = c.y + dy; crop.h = c.h - dy; }
      } else if (dragging === 's') {
        if (!aspect) { crop.h = c.h + dy; }
      } else if (dragging === 'e') {
        crop.w = c.w + dx; if (aspect) crop.h = crop.w / aspect;
      } else if (dragging === 'w') {
        crop.x = c.x + dx; crop.w = c.w - dx; if (aspect) { crop.h = crop.w / aspect; crop.y = c.y + (c.h - crop.h); }
      }
      if (crop.w < 20) { if (String(dragging).includes('w')) crop.x = crop.x + crop.w - 20; crop.w = 20; if (aspect) crop.h = crop.w / aspect; }
      if (crop.h < 20) { if (String(dragging).includes('n')) crop.y = crop.y + crop.h - 20; crop.h = 20; if (aspect) crop.w = crop.h * aspect; }
      clampCrop();
      const b = document.getElementById('crBox');
      if (b) {
        b.style.left = (crop.x * scale) + 'px';
        b.style.top = (crop.y * scale) + 'px';
        b.style.width = (crop.w * scale) + 'px';
        b.style.height = (crop.h * scale) + 'px';
      }
      updateCropFields();
    };
    const onUp = () => {
      dragging = null; dragStart = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };

    box.addEventListener('mousedown', onDown);
    box.addEventListener('touchstart', onDown, {passive:false});
  }

  wireDropZone('dz', { accept: 'image/*', multiple: false, onFiles: async (files) => {
    const file = files[0];
    if (!isImageFile(file)) return;
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable: false, onRemove: () => { currentFiles=[]; renderFileList('dz-list',[],{}); document.getElementById('optsPanel').style.display='none'; img=null; }});
    imgUrl = makeObjectUrl(file);
    img = await loadImage(imgUrl);
    crop = {
      x: Math.round(img.naturalWidth * 0.1),
      y: Math.round(img.naturalHeight * 0.1),
      w: Math.round(img.naturalWidth * 0.8),
      h: Math.round(img.naturalHeight * 0.8)
    };
    document.getElementById('optsPanel').style.display = 'block';
    drawCropper();
  }});

  modalBody.addEventListener('change', (e) => {
    if (e.target.id === 'crAspect') {
      const v = e.target.value;
      if (v === 'free') { aspect = null; }
      else {
        const [a,b] = v.split(':').map(Number);
        aspect = a / b;
        if (img) {
          // fit aspect inside current crop
          const cx = crop.x + crop.w/2;
          const cy = crop.y + crop.h/2;
          let w = crop.w;
          let h = w / aspect;
          if (h > img.naturalHeight) { h = img.naturalHeight * 0.8; w = h * aspect; }
          if (w > img.naturalWidth) { w = img.naturalWidth * 0.8; h = w / aspect; }
          crop.w = w; crop.h = h;
          crop.x = cx - w/2; crop.y = cy - h/2;
          clampCrop();
          drawCropper();
        }
      }
    }
  });

  modalBody.addEventListener('input', (e) => {
    if (!img) return;
    if (['crW','crH','crX','crY'].includes(e.target.id)) {
      const w = clamp(parseInt(document.getElementById('crW').value||crop.w,10), 20, img.naturalWidth);
      let h = clamp(parseInt(document.getElementById('crH').value||crop.h,10), 20, img.naturalHeight);
      const x = clamp(parseInt(document.getElementById('crX').value||crop.x,10), 0, img.naturalWidth-20);
      const y = clamp(parseInt(document.getElementById('crY').value||crop.y,10), 0, img.naturalHeight-20);
      crop.w = w; crop.h = aspect ? (w / aspect) : h; crop.x = x; crop.y = y;
      clampCrop();
      drawCropper();
    }
  });

  modalBody.addEventListener('click', async (e) => {
    if (e.target.id === 'crReset' && img) {
      crop = { x: Math.round(img.naturalWidth*0.1), y: Math.round(img.naturalHeight*0.1), w: Math.round(img.naturalWidth*0.8), h: Math.round(img.naturalHeight*0.8) };
      if (aspect) { crop.h = crop.w / aspect; clampCrop(); }
      drawCropper();
    }
    if (e.target.id === 'crBtn' && img) {
      const btn = document.getElementById('crBtn'); btn.disabled = true;
      try {
        clampCrop();
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(crop.w);
        canvas.height = Math.round(crop.h);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, Math.round(crop.x), Math.round(crop.y), Math.round(crop.w), Math.round(crop.h), 0, 0, canvas.width, canvas.height);
        const blob = await canvasToBlob(canvas, 'image/jpeg', 0.95);
        downloadBlob(blob, baseName(currentFiles[0].name) + '-cropped.jpg');
        setStatus('status', 'Done! Cropped image downloaded.', 'success');
      } catch (err) {
        setStatus('status', 'Failed: ' + (err.message||'Unknown error'), 'error');
      } finally { btn.disabled = false; }
    }
  });
}

/* ---------- Image: Passport Photo Maker ---------- */
function renderPassportPhoto(tool) {
  currentFiles = [];
  let img = null;
  let imgUrl = null;
  const presets = {
    '35x45': { label: '35 x 45 mm (India/UK/EU)', wMm: 35, hMm: 45 },
    '2x2in': { label: '2 x 2 inch (US/India)', wMm: 50.8, hMm: 50.8 },
    '35x35': { label: '35 x 35 mm', wMm: 35, hMm: 35 },
    '51x51': { label: '51 x 51 mm (2x2 inch)', wMm: 51, hMm: 51 },
    '25x35': { label: '25 x 35 mm', wMm: 25, hMm: 35 },
    '33x48': { label: '33 x 48 mm', wMm: 33, hMm: 48 },
    '40x50': { label: '40 x 50 mm', wMm: 40, hMm: 50 },
    'custom': { label: 'Custom size (mm)', wMm: 35, hMm: 45 },
  };
  const paperPresets = {
    'a4': { label: 'A4 (210 x 297 mm)', wMm: 210, hMm: 297 },
    'letter': { label: 'Letter (216 x 279 mm)', wMm: 215.9, hMm: 279.4 },
    '4x6': { label: '4 x 6 inch', wMm: 101.6, hMm: 152.4 },
    '5x7': { label: '5 x 7 inch', wMm: 127, hMm: 177.8 },
    'a5': { label: 'A5 (148 x 210 mm)', wMm: 148, hMm: 210 },
    'legal': { label: 'Legal (216 x 356 mm)', wMm: 215.9, hMm: 355.6 },
  };

  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Upload your photo</div>
          ${dropZoneHTML('dz', 'image/*', false, 'Drop your photo here', 'Clear front-facing photo use karein.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Passport photo settings</div>
          <div class="field">
            <label for="ppSize">Photo size</label>
            <select class="select" id="ppSize">
              ${Object.entries(presets).map(([k,v]) => `<option value="${k}" ${k==='35x45'?'selected':''}>${v.label}</option>`).join('')}
            </select>
          </div>
          <div class="field-row" id="ppCustomRow" style="display:none;">
            <div class="field"><label for="ppWmm">Width (mm)</label><input type="number" class="input" id="ppWmm" value="35" min="10" max="200"></div>
            <div class="field"><label for="ppHmm">Height (mm)</label><input type="number" class="input" id="ppHmm" value="45" min="10" max="200"></div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="ppBg">Background</label>
              <select class="select" id="ppBg">
                <option value="#ffffff" selected>White</option>
                <option value="#eaf2ff">Light blue</option>
                <option value="#dbeafe">Blue</option>
                <option value="#f5f5f5">Light gray</option>
                <option value="#ff0000">Red</option>
              </select>
            </div>
            <div class="field">
              <label for="ppDpi">Print quality (DPI)</label>
              <select class="select" id="ppDpi">
                <option value="300" selected>300 DPI (best print)</option>
                <option value="200">200 DPI</option>
                <option value="150">150 DPI</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label for="ppZoom">Zoom</label>
            <div class="range-wrap">
              <input type="range" id="ppZoom" min="100" max="220" value="120">
              <span class="range-val" id="ppZoomVal">120%</span>
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="ppX">Horizontal position</label>
              <div class="range-wrap">
                <input type="range" id="ppX" min="-100" max="100" value="0">
                <span class="range-val" id="ppXVal">0</span>
              </div>
            </div>
            <div class="field">
              <label for="ppY">Vertical position</label>
              <div class="range-wrap">
                <input type="range" id="ppY" min="-100" max="100" value="0">
                <span class="range-val" id="ppYVal">0</span>
              </div>
            </div>
          </div>

          <div class="divider"></div>
          <div class="panel-title" style="margin-bottom:10px;"><span class="step">3</span> Print sheet (A4/Letter etc.)</div>
          <div class="field-row">
            <div class="field">
              <label for="ppPaper">Paper size</label>
              <select class="select" id="ppPaper">
                ${Object.entries(paperPresets).map(([k,v]) => `<option value="${k}" ${k==='a4'?'selected':''}>${v.label}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label for="ppCount">Number of photos</label>
              <input type="number" class="input" id="ppCount" value="8" min="1" max="200">
              <span class="hint" id="ppFitHint">Max fit: -</span>
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="ppOrient">Paper direction</label>
              <select class="select" id="ppOrient">
                <option value="portrait" selected>Portrait (khada)</option>
                <option value="landscape">Landscape (leta)</option>
              </select>
            </div>
            <div class="field">
              <label for="ppCols">Columns (ek line mein)</label>
              <input type="number" class="input" id="ppCols" value="0" min="0" max="20">
              <span class="hint">0 = auto</span>
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="ppRows">Rows (kitni line)</label>
              <input type="number" class="input" id="ppRows" value="0" min="0" max="20">
              <span class="hint">Columns aur Rows dono daalo (jaise 6 aur 6), photo apne aap fit ho jayegi.</span>
            </div>
            <div class="field"></div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="ppGap">Gap (mm)</label>
              <input type="number" class="input" id="ppGap" value="2" min="0" max="20" step="0.5">
            </div>
            <div class="field">
              <label for="ppMargin">Page margin (mm)</label>
              <input type="number" class="input" id="ppMargin" value="6" min="0" max="30" step="0.5">
            </div>
          </div>

          <div class="action-row">
            <button class="btn btn-primary" id="ppMake">Download single photo</button>
            <button class="btn btn-secondary" id="ppSheet">Download print sheet</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="result-block" id="result"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Preview</div>
          <div class="preview-box" id="ppPreview" style="min-height:320px;">
            <div class="preview-placeholder"><div class="ph-icon"><svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.6"/><path d="M14 3v4a1 1 0 0 0 1 1h4" stroke="currentColor" stroke-width="1.6"/></svg></div><p>Passport preview will appear here</p></div>
          </div>
          <p class="small muted mt-8" id="ppMeta"></p>
          <div class="note-box mt-16">
            <strong>Tip:</strong> Paper size select karke "Number of photos" set karein. Tool batayega page me max kitni copies aa sakti hain, aur utni copies full quality (300 DPI) me sheet par laga dega.
          </div>
        </div>
      </div>
    </div>`;

  function getPhotoMM() {
    const key = document.getElementById('ppSize').value;
    if (key === 'custom') {
      return {
        wMm: Math.max(10, parseFloat(document.getElementById('ppWmm').value || 35)),
        hMm: Math.max(10, parseFloat(document.getElementById('ppHmm').value || 45)),
        label: 'Custom'
      };
    }
    return presets[key] || presets['35x45'];
  }
  function getDpi() { return parseInt(document.getElementById('ppDpi').value, 10) || 300; }
  function mmToPx(mm, dpi) { return Math.round((mm / 25.4) * dpi); }

  function getSettings() {
    return {
      photo: getPhotoMM(),
      bg: document.getElementById('ppBg').value,
      zoom: parseInt(document.getElementById('ppZoom').value,10) / 100,
      offsetX: parseInt(document.getElementById('ppX').value,10),
      offsetY: parseInt(document.getElementById('ppY').value,10),
      dpi: getDpi()
    };
  }

  function makePassportCanvas(wMmOv, hMmOv) {
    const s = getSettings();
    const W = mmToPx(wMmOv || s.photo.wMm, s.dpi);
    const H = mmToPx(hMmOv || s.photo.hMm, s.dpi);
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = s.bg;
    ctx.fillRect(0,0,W,H);
    if (!img) return canvas;
    const baseScale = Math.max(W / img.naturalWidth, H / img.naturalHeight);
    const scale = baseScale * s.zoom;
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const dx = (W - drawW) / 2 + (s.offsetX / 100) * (W * 0.4);
    const dy = (H - drawH) / 2 + (s.offsetY / 100) * (H * 0.4);
    ctx.drawImage(img, dx, dy, drawW, drawH);
    return canvas;
  }

  function getPaper() {
    const k = document.getElementById('ppPaper').value;
    const p = paperPresets[k] || paperPresets['a4'];
    const o = document.getElementById('ppOrient');
    if (o && o.value === 'landscape') {
      return { label: p.label + ' - landscape', wMm: p.hMm, hMm: p.wMm };
    }
    return p;
  }

  function calcFit() {
    const s = getSettings();
    const paper = getPaper();
    const gapMm = Math.max(0, parseFloat(document.getElementById('ppGap').value || 0));
    const marginMm = Math.max(0, parseFloat(document.getElementById('ppMargin').value || 0));
    const availW = paper.wMm - marginMm * 2;
    const availH = paper.hMm - marginMm * 2;
    const colsEl = document.getElementById('ppCols');
    const rowsEl = document.getElementById('ppRows');
    const gc = colsEl ? (parseInt(colsEl.value || '0', 10) || 0) : 0;
    const gr = rowsEl ? (parseInt(rowsEl.value || '0', 10) || 0) : 0;
    let cols, rows, pw = s.photo.wMm, ph = s.photo.hMm, grid = false;
    if (gc > 0 && gr > 0) {
      // Grid mode: columns x rows fix, photo apne aap fit hoke chhoti ho sakti hai
      grid = true; cols = gc; rows = gr;
      const cellW = (availW - (cols - 1) * gapMm) / cols;
      const cellH = (availH - (rows - 1) * gapMm) / rows;
      if (cellW <= 0 || cellH <= 0) { pw = 0; ph = 0; }
      else {
        const k = Math.min(1, cellW / pw, cellH / ph);
        pw = pw * k; ph = ph * k;
      }
    } else {
      cols = Math.max(0, Math.floor((availW + gapMm) / (pw + gapMm)));
      rows = Math.max(0, Math.floor((availH + gapMm) / (ph + gapMm)));
    }
    const shrunk = grid && pw > 0 && pw < s.photo.wMm - 0.05;
    return { cols, rows, max: cols * rows, paper, gapMm, marginMm, grid, photoW: pw, photoH: ph, shrunk };
  }

  function updateFitInfo() {
    const fit = calcFit();
    const hint = document.getElementById('ppFitHint');
    const countInput = document.getElementById('ppCount');
    if (hint) {
      let extra = '';
      if (fit.grid) {
        extra = fit.photoW > 0
          ? ` Photo size: ${fit.photoW.toFixed(1)} x ${fit.photoH.toFixed(1)} mm${fit.shrunk ? ' (chuni hui size se chhoti)' : ''}.`
          : ' Grid bahut bada hai, rows/columns kam karein.';
      }
      hint.textContent = `Max fit on ${fit.paper.label}: ${fit.max} photos (${fit.cols} x ${fit.rows}).` + extra;
    }
    if (countInput) {
      countInput.max = String(Math.max(1, fit.max || 200));
      const v = parseInt(countInput.value || '1', 10);
      if (fit.max > 0 && v > fit.max) countInput.value = String(fit.max);
      if (fit.max > 0 && v < 1) countInput.value = '1';
      if (fit.max === 0) countInput.value = '1';
    }
  }

  function updatePreview() {
    if (!img) return;
    const canvas = makePassportCanvas();
    const prev = document.getElementById('ppPreview');
    prev.innerHTML = '';
    canvas.style.maxHeight = '420px';
    canvas.style.width = 'auto';
    canvas.style.height = 'auto';
    prev.appendChild(canvas);
    const s = getSettings();
    const fit = calcFit();
    document.getElementById('ppMeta').textContent = `Photo: ${canvas.width} x ${canvas.height}px (${s.photo.wMm}x${s.photo.hMm} mm) @ ${s.dpi} DPI | Paper max: ${fit.max} copies`;
    updateFitInfo();
  }

  modalBody.addEventListener('input', (e) => {
    if (['ppZoom','ppX','ppY'].includes(e.target.id)) {
      document.getElementById('ppZoomVal').textContent = document.getElementById('ppZoom').value + '%';
      document.getElementById('ppXVal').textContent = document.getElementById('ppX').value;
      document.getElementById('ppYVal').textContent = document.getElementById('ppY').value;
      updatePreview();
    }
    if (['ppCols','ppRows'].includes(e.target.id)) {
      const f = calcFit();
      const cnt = document.getElementById('ppCount');
      if (f.grid && f.max > 0 && cnt) cnt.value = String(f.max);
      updatePreview();
    }
    if (['ppWmm','ppHmm','ppGap','ppMargin','ppCount'].includes(e.target.id)) updatePreview();
  });
  modalBody.addEventListener('change', (e) => {
    if (e.target.id === 'ppSize') {
      const isCustom = e.target.value === 'custom';
      document.getElementById('ppCustomRow').style.display = isCustom ? 'grid' : 'none';
      updatePreview();
    }
    if (['ppBg','ppDpi','ppPaper','ppOrient'].includes(e.target.id)) updatePreview();
  });

  wireDropZone('dz', { accept: 'image/*', multiple: false, onFiles: async (files) => {
    const file = files[0];
    if (!isImageFile(file)) return;
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable: false, onRemove: () => { currentFiles=[]; renderFileList('dz-list',[],{}); document.getElementById('optsPanel').style.display='none'; img=null; }});
    imgUrl = makeObjectUrl(file);
    img = await loadImage(imgUrl);
    document.getElementById('optsPanel').style.display = 'block';
    updatePreview();
    clearStatus('status');
  }});

  modalBody.addEventListener('click', async (e) => {
    if (e.target.id === 'ppMake') {
      if (!img) return;
      const btn = document.getElementById('ppMake'); btn.disabled = true;
      try {
        const canvas = makePassportCanvas();
        const blob = await canvasToBlob(canvas, 'image/jpeg', 1.0);
        downloadBlob(blob, 'passport-photo.jpg');
        showResult('result', `<h4>Passport photo ready</h4><p>${canvas.width} x ${canvas.height}px. Full quality JPG downloaded.</p>`);
        setStatus('status', 'Done! Single passport photo downloaded.', 'success');
      } catch (err) { setStatus('status', 'Failed: ' + (err.message||'Unknown error'), 'error'); }
      finally { btn.disabled = false; }
    }
    if (e.target.id === 'ppSheet') {
      if (!img) return;
      const btn = document.getElementById('ppSheet'); btn.disabled = true;
      try {
        const s = getSettings();
        const fit = calcFit();
        const paper = fit.paper;
        const dpi = s.dpi;
        const gapPx = mmToPx(fit.gapMm, dpi);
        const marginPx = mmToPx(fit.marginMm, dpi);
        if (fit.grid && !(fit.photoW >= 5 && fit.photoH >= 5)) throw new Error('Grid bahut bada hai, rows/columns kam karein.');
        const single = fit.grid ? makePassportCanvas(fit.photoW, fit.photoH) : makePassportCanvas();
        const sheetW = mmToPx(paper.wMm, dpi);
        const sheetH = mmToPx(paper.hMm, dpi);
        const sheet = document.createElement('canvas');
        sheet.width = sheetW; sheet.height = sheetH;
        const ctx = sheet.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0,0,sheetW,sheetH);

        const cols = fit.grid ? fit.cols : Math.max(1, Math.floor((sheetW - marginPx * 2 + gapPx) / (single.width + gapPx)));
        const rows = fit.grid ? fit.rows : Math.max(1, Math.floor((sheetH - marginPx * 2 + gapPx) / (single.height + gapPx)));
        const max = cols * rows;
        let requested = parseInt(document.getElementById('ppCount').value || '1', 10);
        if (!Number.isFinite(requested) || requested < 1) requested = 1;
        if (requested > max) requested = max;
        document.getElementById('ppCount').value = String(requested);

        const totalW = cols * single.width + (cols - 1) * gapPx;
        const totalH = rows * single.height + (rows - 1) * gapPx;
        const startX = Math.round((sheetW - totalW) / 2);
        const startY = Math.round((sheetH - totalH) / 2);

        let count = 0;
        for (let r = 0; r < rows && count < requested; r++) {
          for (let c = 0; c < cols && count < requested; c++) {
            const x = startX + c * (single.width + gapPx);
            const y = startY + r * (single.height + gapPx);
            // draw full-quality single canvas
            ctx.drawImage(single, x, y);
            // light cut line
            ctx.strokeStyle = '#cfcfcf';
            ctx.lineWidth = Math.max(1, Math.round(dpi / 300));
            ctx.strokeRect(x, y, single.width, single.height);
            count++;
          }
        }

        const blob = await canvasToBlob(sheet, 'image/jpeg', 1.0);
        const name = `passport-sheet-${paper.label.split(' ')[0].toLowerCase()}-${count}photos.jpg`;
        downloadBlob(blob, name);
        showResult('result', `<h4>Print sheet ready</h4><p>${paper.label} sheet par ${count} photo(s) lag gayi hain (${cols} x ${rows} grid, max ${max}). Full quality ${dpi} DPI.</p><p class="small muted mt-8">Sheet size: ${sheetW} x ${sheetH}px</p>`);
        setStatus('status', `Done! ${count} photos ka print sheet download ho gaya.`, 'success');
      } catch (err) { console.error(err); setStatus('status', 'Failed: ' + (err.message||'Unknown error'), 'error'); }
      finally { btn.disabled = false; }
    }
  });
}

/* ---------- Image: JPG to PNG ---------- */
function renderJpgToPng(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select an image</div>
          ${dropZoneHTML('dz', 'image/jpeg,image/webp', false, 'Drop a JPG or WebP image', 'It will be converted to PNG.')}
        </div>
        <div class="action-row" id="act" style="display:none; padding: 0 4px;">
          <button class="btn btn-primary" id="goBtn">Convert to PNG</button>
        </div>
        <div class="status-msg" id="status"></div>
        <div class="result-block" id="result"></div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Preview</div>
          <div class="preview-box" id="prev"><div class="preview-placeholder"><div class="ph-icon">🔁</div><p>Preview will appear here</p></div></div>
        </div>
      </div>
    </div>`;
  wireDropZone('dz', { accept: 'image/jpeg,image/webp', multiple: false, onFiles: async (files) => {
    const file = files[0]; if (!file) return;
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable:false, onRemove:()=>{currentFiles=[];renderFileList('dz-list',[],{});document.getElementById('act').style.display='none';}});
    document.getElementById('act').style.display='flex';
    document.getElementById('prev').innerHTML = `<img src="${makeObjectUrl(file)}" alt="Preview">`;
  }});
  modalBody.addEventListener('click', async (e) => {
    if (e.target.id !== 'goBtn' || !currentFiles[0]) return;
    const btn = e.target; btn.disabled = true;
    try {
      const img = await loadImage(await readFileAsDataURL(currentFiles[0]));
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
      canvas.getContext('2d').drawImage(img,0,0);
      const blob = await canvasToBlob(canvas, 'image/png');
      const name = baseName(currentFiles[0].name) + '.png';
      downloadBlob(blob, name);
      setStatus('status', 'Done! PNG downloaded.', 'success');
    } catch (err) { setStatus('status', 'Failed: '+(err.message||'Unknown error'), 'error'); }
    finally { btn.disabled = false; }
  });
}

/* ---------- Image: PNG to JPG ---------- */
function renderPngToJpg(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select a PNG/WebP image</div>
          ${dropZoneHTML('dz', 'image/png,image/webp', false, 'Drop a PNG image', 'Transparent areas will be filled with a background color.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Options</div>
          <div class="field-row">
            <div class="field">
              <label for="pjBg">Background color</label>
              <select class="select" id="pjBg">
                <option value="#ffffff" selected>White</option>
                <option value="#000000">Black</option>
                <option value="#f5f5f5">Light gray</option>
              </select>
            </div>
            <div class="field">
              <label for="pjQ">Quality</label>
              <select class="select" id="pjQ">
                <option value="0.92" selected>High (0.92)</option>
                <option value="0.85">Medium (0.85)</option>
                <option value="0.75">Smaller (0.75)</option>
              </select>
            </div>
          </div>
          <div class="action-row"><button class="btn btn-primary" id="goBtn">Convert to JPG</button></div>
          <div class="status-msg" id="status"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Preview</div>
          <div class="preview-box" id="prev"><div class="preview-placeholder"><div class="ph-icon">🔃</div><p>Preview will appear here</p></div></div>
        </div>
      </div>
    </div>`;
  wireDropZone('dz', { accept: 'image/png,image/webp', multiple: false, onFiles: async (files) => {
    const file = files[0]; if (!file) return;
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable:false, onRemove:()=>{currentFiles=[];renderFileList('dz-list',[],{});document.getElementById('optsPanel').style.display='none';}});
    document.getElementById('optsPanel').style.display = 'block';
    document.getElementById('prev').innerHTML = `<img src="${makeObjectUrl(file)}" alt="Preview">`;
  }});
  modalBody.addEventListener('click', async (e) => {
    if (e.target.id !== 'goBtn' || !currentFiles[0]) return;
    const btn = e.target; btn.disabled = true;
    try {
      const bg = document.getElementById('pjBg').value;
      const q = parseFloat(document.getElementById('pjQ').value);
      const img = await loadImage(await readFileAsDataURL(currentFiles[0]));
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = bg; ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(img,0,0);
      const blob = await canvasToBlob(canvas, 'image/jpeg', q);
      downloadBlob(blob, baseName(currentFiles[0].name) + '.jpg');
      setStatus('status', 'Done! JPG downloaded.', 'success');
    } catch (err) { setStatus('status', 'Failed: '+(err.message||'Unknown error'), 'error'); }
    finally { btn.disabled = false; }
  });
}

/* ---------- Image: Image to Base64 ---------- */
function renderImageToBase64(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select an image</div>
          ${dropZoneHTML('dz', 'image/*', false, 'Drop an image here', 'Convert it to a Base64 string.')}
          <div class="status-msg" id="status"></div>
        </div>
      </div>
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">2</span> Base64 output</div>
          <div class="field">
            <textarea class="input" id="b64Out" placeholder="Base64 string will appear here..." style="min-height:260px;font-size:12px;"></textarea>
          </div>
          <div class="action-row">
            <button class="btn btn-secondary" id="b64Copy">Copy</button>
            <button class="btn btn-ghost" id="b64CopyData">Copy as data URL</button>
          </div>
        </div>
      </div>
    </div>`;
  wireDropZone('dz', { accept: 'image/*', multiple: false, onFiles: async (files) => {
    const file = files[0]; if (!isImageFile(file)) return;
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable:false, onRemove:()=>{currentFiles=[];renderFileList('dz-list',[],{});document.getElementById('b64Out').value='';}});
    const dataUrl = await readFileAsDataURL(file);
    document.getElementById('b64Out').value = dataUrl;
    document.getElementById('b64Out').dataset.dataurl = dataUrl;
    document.getElementById('b64Out').dataset.raw = dataUrl.split(',')[1] || '';
    setStatus('status', `Converted. Length: ${dataUrl.length.toLocaleString()} characters.`, 'success');
  }});
  modalBody.addEventListener('click', async (e) => {
    if (e.target.id === 'b64Copy' || e.target.id === 'b64CopyData') {
      const out = document.getElementById('b64Out');
      const val = e.target.id === 'b64CopyData' ? (out.dataset.dataurl || out.value) : (out.dataset.raw || out.value);
      try { await navigator.clipboard.writeText(val); setStatus('status', 'Copied to clipboard.', 'success'); }
      catch { setStatus('status', 'Could not copy automatically.', 'warn'); }
    }
  });
}

/* ---------- Image: Rotate / Flip ---------- */
function renderRotateImage(tool) {
  currentFiles = [];
  let img = null;
  let rotation = 0;
  let flipH = false;
  let flipV = false;
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select an image</div>
          ${dropZoneHTML('dz', 'image/*', false, 'Drop an image here', 'Rotate or flip it.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Adjust</div>
          <div class="action-row" style="margin-top:0;">
            <button class="btn btn-secondary" id="riLeft">↺ Rotate left</button>
            <button class="btn btn-secondary" id="riRight">↻ Rotate right</button>
            <button class="btn btn-secondary" id="riFlipH">Flip horizontal</button>
            <button class="btn btn-secondary" id="riFlipV">Flip vertical</button>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="riSave">Download image</button>
          </div>
          <div class="status-msg" id="status"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Preview</div>
          <div class="preview-box" id="riPrev" style="min-height:320px;"><div class="preview-placeholder"><div class="ph-icon">↪️</div><p>Preview will appear here</p></div></div>
        </div>
      </div>
    </div>`;

  function draw() {
    if (!img) return;
    const rad = (rotation % 360) * Math.PI / 180;
    const swap = Math.abs(rotation % 180) === 90;
    const w = swap ? img.naturalHeight : img.naturalWidth;
    const h = swap ? img.naturalWidth : img.naturalHeight;
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.translate(w/2, h/2);
    ctx.rotate(rad);
    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
    ctx.drawImage(img, -img.naturalWidth/2, -img.naturalHeight/2);
    const prev = document.getElementById('riPrev');
    prev.innerHTML = '';
    canvas.style.maxWidth = '100%';
    canvas.style.maxHeight = '420px';
    canvas.style.width = 'auto';
    canvas.style.height = 'auto';
    prev.appendChild(canvas);
    return canvas;
  }

  wireDropZone('dz', { accept: 'image/*', multiple: false, onFiles: async (files) => {
    const file = files[0]; if (!isImageFile(file)) return;
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable:false, onRemove:()=>{currentFiles=[];renderFileList('dz-list',[],{});img=null;document.getElementById('optsPanel').style.display='none';}});
    img = await loadImage(await readFileAsDataURL(file));
    rotation = 0; flipH = false; flipV = false;
    document.getElementById('optsPanel').style.display = 'block';
    draw();
  }});

  modalBody.addEventListener('click', async (e) => {
    if (!img) return;
    if (e.target.id === 'riLeft') { rotation = (rotation - 90) % 360; draw(); }
    if (e.target.id === 'riRight') { rotation = (rotation + 90) % 360; draw(); }
    if (e.target.id === 'riFlipH') { flipH = !flipH; draw(); }
    if (e.target.id === 'riFlipV') { flipV = !flipV; draw(); }
    if (e.target.id === 'riSave') {
      const canvas = draw();
      const blob = await canvasToBlob(canvas, 'image/jpeg', 0.92);
      downloadBlob(blob, baseName(currentFiles[0].name) + '-rotated.jpg');
      setStatus('status', 'Done! Downloaded.', 'success');
    }
  });
}
/* ---------- Image: Watermark ---------- */
function renderImageWatermark(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select an image</div>
          ${dropZoneHTML('dz', 'image/*', false, 'Drop an image here', 'Add text watermark on image.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Watermark settings</div>
          <div class="field"><label for="iwText">Watermark text</label><input type="text" class="input" id="iwText" value="Patel Tools"></div>
          <div class="field-row">
            <div class="field"><label for="iwSize">Font size</label><input type="number" class="input" id="iwSize" value="36" min="10" max="200"></div>
            <div class="field"><label for="iwOpacity">Opacity</label><input type="number" class="input" id="iwOpacity" value="0.25" min="0.05" max="1" step="0.05"></div>
          </div>
          <div class="field-row">
            <div class="field"><label for="iwColor">Color</label>
              <select class="select" id="iwColor"><option value="#ffffff">White</option><option value="#000000" selected>Black</option><option value="#1E8A7A">Teal</option><option value="#ff0000">Red</option></select>
            </div>
            <div class="field"><label for="iwPos">Position</label>
              <select class="select" id="iwPos"><option value="center" selected>Center</option><option value="bottom-right">Bottom right</option><option value="bottom-left">Bottom left</option><option value="top-right">Top right</option><option value="top-left">Top left</option><option value="tile">Tile (repeat)</option></select>
            </div>
          </div>
          <div class="action-row"><button class="btn btn-primary" id="iwBtn">Apply & download</button></div>
          <div class="status-msg" id="status"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Preview</div>
          <div class="preview-box" id="iwPrev"><div class="preview-placeholder"><div class="ph-icon"><svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.6"/><path d="M14 3v4a1 1 0 0 0 1 1h4" stroke="currentColor" stroke-width="1.6"/></svg></div><p>Preview will appear here</p></div></div>
        </div>
      </div>
    </div>`;
  wireDropZone('dz', { accept:'image/*', multiple:false, onFiles: async (files) => {
    const file = files[0]; if (!isImageFile(file)) return;
    currentFiles=[file];
    renderFileList('dz-list', currentFiles, {sortable:false,onRemove:()=>{currentFiles=[];renderFileList('dz-list',[],{});document.getElementById('optsPanel').style.display='none';}});
    document.getElementById('optsPanel').style.display='block';
    document.getElementById('iwPrev').innerHTML = `<img src="${makeObjectUrl(file)}" alt="Preview">`;
  }});
  modalBody.addEventListener('click', async (e) => {
    if (e.target.id !== 'iwBtn' || !currentFiles[0]) return;
    const btn=e.target; btn.disabled=true;
    try {
      const img = await loadImage(await readFileAsDataURL(currentFiles[0]));
      const canvas=document.createElement('canvas'); canvas.width=img.naturalWidth; canvas.height=img.naturalHeight;
      const ctx=canvas.getContext('2d'); ctx.drawImage(img,0,0);
      const text=(document.getElementById('iwText').value||'').trim() || 'Patel Tools';
      const size=Math.max(10, parseInt(document.getElementById('iwSize').value||'36',10));
      const opacity=clamp(parseFloat(document.getElementById('iwOpacity').value||'0.25'),0.01,1);
      const color=document.getElementById('iwColor').value;
      const pos=document.getElementById('iwPos').value;
      ctx.save(); ctx.globalAlpha=opacity; ctx.fillStyle=color; ctx.font=`bold ${size}px Arial, sans-serif`; ctx.textBaseline='middle';
      const tw=ctx.measureText(text).width;
      const pad = Math.max(16, size*0.6);
      const drawAt=(x,y)=>ctx.fillText(text,x,y);
      if(pos==='center'){ drawAt((canvas.width-tw)/2, canvas.height/2); }
      else if(pos==='bottom-right'){ drawAt(canvas.width-tw-pad, canvas.height-pad); }
      else if(pos==='bottom-left'){ drawAt(pad, canvas.height-pad); }
      else if(pos==='top-right'){ drawAt(canvas.width-tw-pad, pad); }
      else if(pos==='top-left'){ drawAt(pad, pad); }
      else if(pos==='tile'){
        ctx.translate(canvas.width/2, canvas.height/2); ctx.rotate(-Math.PI/6);
        const stepX = tw + size*2; const stepY = size*3;
        for(let y=-canvas.height; y<canvas.height*1.5; y+=stepY){
          for(let x=-canvas.width; x<canvas.width*1.5; x+=stepX){ ctx.fillText(text, x - canvas.width/2, y - canvas.height/2); }
        }
      }
      ctx.restore();
      const blob=await canvasToBlob(canvas,'image/jpeg',0.95);
      downloadBlob(blob, baseName(currentFiles[0].name)+'-watermarked.jpg');
      document.getElementById('iwPrev').innerHTML=`<img src="${makeObjectUrl(blob)}" alt="Preview">`;
      setStatus('status','Done! Watermarked image downloaded.','success');
    } catch(err){ console.error(err); setStatus('status','Failed: '+(err.message||'Unknown error'),'error'); }
    finally{ btn.disabled=false; }
  });
}

/* ---------- Image: Bulk Compress ---------- */
function renderBulkImageCompress(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select images</div>
          ${dropZoneHTML('dz', 'image/*', true, 'Drop multiple images here', 'Sab images ka size KB me kam hoga (dimensions same).')}
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title"><span class="step">2</span> Settings</div>
          <div class="field"><label for="bcTarget">Target size per image (KB)</label><input type="number" class="input" id="bcTarget" value="200" min="10"></div>
          <div class="field"><label for="bcFormat">Output format</label>
            <select class="select" id="bcFormat"><option value="image/jpeg" selected>JPG</option><option value="image/webp">WebP</option></select>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="bcBtn" disabled>Compress all & download ZIP</button>
            <button class="btn btn-ghost" id="bcClear">Clear</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="result-block" id="result"></div>
          <div class="note-box mt-16"><strong>Note:</strong> Dimensions same rahengi. Sirf size (KB) kam karne ki koshish hogi.</div>
        </div>
      </div>
    </div>`;

  const sync = () => {
    renderFileList('dz-list', currentFiles, {sortable:true, onRemove:(i)=>{currentFiles.splice(i,1);sync();}, onMove:(a,b)=>{if(b<0||b>=currentFiles.length)return; const [it]=currentFiles.splice(a,1); currentFiles.splice(b,0,it); sync();}});
    document.getElementById('bcBtn').disabled = currentFiles.length === 0;
  };
  wireDropZone('dz', {accept:'image/*', multiple:true, onFiles:(files)=>{ const imgs=files.filter(isImageFile); if(!imgs.length){setStatus('status','Please select images.','error');return;} currentFiles.push(...imgs); clearStatus('status'); sync(); }});
  document.getElementById('bcClear').addEventListener('click', ()=>{currentFiles=[]; sync(); clearStatus('status'); hideResult('result');});
  document.getElementById('bcBtn').addEventListener('click', async ()=>{
    if(!currentFiles.length) return;
    const btn=document.getElementById('bcBtn'); btn.disabled=true; hideResult('result');
    try {
      const targetBytes = Math.max(5, parseFloat(document.getElementById('bcTarget').value||'200')) * 1024;
      const format = document.getElementById('bcFormat').value;
      const zip = new JSZip();
      for(let i=0;i<currentFiles.length;i++){
        const file=currentFiles[i];
        setStatus('status', `Compressing ${i+1}/${currentFiles.length}: ${file.name}`, 'info');
        const img = await loadImage(await readFileAsDataURL(file));
        const canvas=document.createElement('canvas'); canvas.width=img.naturalWidth; canvas.height=img.naturalHeight;
        const ctx=canvas.getContext('2d'); if(format==='image/jpeg'){ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);} ctx.drawImage(img,0,0);
        let q=0.92; let blob=await canvasToBlob(canvas,format,q);
        let attempts=0;
        while(blob.size>targetBytes && q>0.35 && attempts<20){ q=Math.max(0.35,q-0.03); blob=await canvasToBlob(canvas,format,q); attempts++; }
        const ext = format==='image/webp'?'webp':'jpg';
        zip.file(baseName(file.name)+'-compressed.'+ext, await blob.arrayBuffer());
      }
      setStatus('status','Creating ZIP...','info');
      const zipBlob = await zip.generateAsync({type:'blob'});
      downloadBlob(zipBlob,'compressed-images.zip');
      showResult('result', `<h4>Done</h4><p>${currentFiles.length} image(s) compressed and downloaded as ZIP.</p>`);
      setStatus('status','Done! ZIP downloaded.','success');
    } catch(err){ console.error(err); setStatus('status','Failed: '+(err.message||'Unknown error'),'error'); }
    finally { btn.disabled = currentFiles.length===0; }
  });
}

/* ---------- Image: WEBP/HEIC to JPG ---------- */
function renderHeicToJpg(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select image</div>
          ${dropZoneHTML('dz', 'image/*,.heic,.heif,.webp', false, 'Drop WEBP/HEIC/JPG/PNG image', 'Converts to JPG. HEIC support depends on your browser.')}
          <div class="action-row" id="act" style="display:none;padding:0 4px;"><button class="btn btn-primary" id="goBtn">Convert to JPG</button></div>
          <div class="status-msg" id="status"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Preview</div>
          <div class="preview-box" id="prev"><div class="preview-placeholder"><div class="ph-icon"><svg width="34" height="34" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.6"/><circle cx="8.5" cy="9" r="1.3" fill="currentColor"/><path d="m21 15-4.5-4.5L7 20" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div><p>Preview will appear here</p></div></div>
        </div>
      </div>
    </div>`;
  wireDropZone('dz', {accept:'image/*,.heic,.heif,.webp', multiple:false, onFiles: async (files)=>{
    const file=files[0]; if(!file) return; currentFiles=[file];
    renderFileList('dz-list', currentFiles, {sortable:false,onRemove:()=>{currentFiles=[];renderFileList('dz-list',[],{});document.getElementById('act').style.display='none';}});
    document.getElementById('act').style.display='flex';
    try { document.getElementById('prev').innerHTML = `<img src="${makeObjectUrl(file)}" alt="Preview">`; } catch {}
  }});
  modalBody.addEventListener('click', async (e)=>{
    if(e.target.id!=='goBtn' || !currentFiles[0]) return;
    const btn=e.target; btn.disabled=true;
    try {
      const img = await loadImage(await readFileAsDataURL(currentFiles[0]));
      const canvas=document.createElement('canvas'); canvas.width=img.naturalWidth; canvas.height=img.naturalHeight;
      const ctx=canvas.getContext('2d'); ctx.fillStyle='#fff'; ctx.fillRect(0,0,canvas.width,canvas.height); ctx.drawImage(img,0,0);
      const blob=await canvasToBlob(canvas,'image/jpeg',0.95);
      downloadBlob(blob, baseName(currentFiles[0].name)+'.jpg');
      setStatus('status','Done! JPG downloaded.','success');
    } catch(err){ console.error(err); setStatus('status','Could not convert this file in this browser. HEIC may not be supported here. Try WEBP/PNG/JPG.','error'); }
    finally{ btn.disabled=false; }
  });
}

/* ---------- Image: Signature Maker ---------- */
function renderSignatureMaker(tool) {
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title">Draw your signature</div>
          <div style="background:#fff;border:1px solid #D8D2C9;border-radius:10px;overflow:hidden;">
            <canvas id="sigCanvas" width="800" height="260" style="width:100%;height:220px;display:block;touch-action:none;cursor:crosshair;"></canvas>
          </div>
          <div class="field-row mt-16">
            <div class="field"><label for="sigColor">Pen color</label><select class="select" id="sigColor"><option value="#111111" selected>Black</option><option value="#1e40af">Blue</option><option value="#166b5e">Teal</option></select></div>
            <div class="field"><label for="sigWidth">Pen size</label><select class="select" id="sigWidth"><option value="2">Thin</option><option value="3" selected>Medium</option><option value="5">Thick</option></select></div>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="sigDl">Download PNG</button>
            <button class="btn btn-ghost" id="sigClear">Clear</button>
          </div>
          <div class="status-msg" id="status"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Tip</div>
          <div class="note-box"><p>Mouse ya touch se signature banayein. Download PNG transparent background ke saath hoga, isse aap documents me easily use kar sakte hain.</p></div>
        </div>
      </div>
    </div>`;

  const canvas = document.getElementById('sigCanvas');
  const ctx = canvas.getContext('2d');
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  let drawing=false, last=null;
  function pos(ev){
    const r=canvas.getBoundingClientRect();
    const p=(ev.touches&&ev.touches[0])?ev.touches[0]:ev;
    return {x:(p.clientX-r.left)*(canvas.width/r.width), y:(p.clientY-r.top)*(canvas.height/r.height)};
  }
  function start(ev){ ev.preventDefault(); drawing=true; last=pos(ev); }
  function move(ev){ if(!drawing) return; ev.preventDefault(); const p=pos(ev); ctx.strokeStyle=document.getElementById('sigColor').value; ctx.lineWidth=parseFloat(document.getElementById('sigWidth').value||'3'); ctx.beginPath(); ctx.moveTo(last.x,last.y); ctx.lineTo(p.x,p.y); ctx.stroke(); last=p; }
  function end(){ drawing=false; last=null; }
  canvas.addEventListener('mousedown', start); canvas.addEventListener('mousemove', move); window.addEventListener('mouseup', end);
  canvas.addEventListener('touchstart', start, {passive:false}); canvas.addEventListener('touchmove', move, {passive:false}); window.addEventListener('touchend', end);

  modalBody.addEventListener('click', async (e)=>{
    if(e.target.id==='sigClear'){ ctx.clearRect(0,0,canvas.width,canvas.height); clearStatus('status'); }
    if(e.target.id==='sigDl'){
      // trim empty? keep as is
      const blob = await canvasToBlob(canvas,'image/png');
      downloadBlob(blob,'signature.png');
      setStatus('status','Signature downloaded.','success');
    }
  });
}

/* ---------- Text: Word Counter ---------- */
function renderWordCounter(tool) {
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title">Your text</div>
          <div class="field">
            <textarea class="input" id="wcText" placeholder="Type or paste your text here..." style="min-height:320px;"></textarea>
          </div>
          <div class="action-row">
            <button class="btn btn-ghost" id="wcClear">Clear</button>
            <button class="btn btn-secondary" id="wcCopy">Copy text</button>
          </div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Counts</div>
          <div id="wcStats" style="display:grid; grid-template-columns: 1fr 1fr; gap: 12px;"></div>
        </div>
      </div>
    </div>`;

  function update() {
    const text = document.getElementById('wcText').value || '';
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g,'').length;
    const sentences = trimmed ? (trimmed.match(/[.!?]+(\s|$)/g) || []).length || (trimmed ? 1 : 0) : 0;
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter(p=>p.trim()).length : 0;
    const lines = text ? text.split(/\n/).length : 0;
    const readMin = Math.max(0, Math.ceil(words / 200));
    const stats = [
      ['Words', words.toLocaleString()],
      ['Characters', chars.toLocaleString()],
      ['Characters (no spaces)', charsNoSpace.toLocaleString()],
      ['Sentences', sentences.toLocaleString()],
      ['Paragraphs', paragraphs.toLocaleString()],
      ['Lines', lines.toLocaleString()],
      ['Reading time', readMin + ' min'],
    ];
    document.getElementById('wcStats').innerHTML = stats.map(([k,v]) => `
      <div style="background:#fff;border:1px solid #EBE8E2;border-radius:10px;padding:14px;">
        <div style="font-size:12px;color:#6E7C80;margin-bottom:4px;">${k}</div>
        <div style="font-size:22px;font-weight:700;color:#1F2A2E;font-family:'Space Grotesk',sans-serif;">${v}</div>
      </div>`).join('');
  }
  modalBody.addEventListener('input', (e) => { if (e.target.id === 'wcText') update(); });
  modalBody.addEventListener('click', async (e) => {
    if (e.target.id === 'wcClear') { document.getElementById('wcText').value=''; update(); }
    if (e.target.id === 'wcCopy') { try { await navigator.clipboard.writeText(document.getElementById('wcText').value); } catch {} }
  });
  update();
}

/* ---------- Text: Case Converter ---------- */
function renderCaseConverter(tool) {
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title">Your text</div>
          <div class="field">
            <textarea class="input" id="ccText" placeholder="Type or paste your text here..." style="min-height:320px;"></textarea>
          </div>
          <div class="action-row">
            <button class="btn btn-ghost" id="ccClear">Clear</button>
            <button class="btn btn-secondary" id="ccCopy">Copy</button>
          </div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Convert to</div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <button class="btn btn-secondary" id="ccUpper" style="justify-content:flex-start;">UPPERCASE</button>
            <button class="btn btn-secondary" id="ccLower" style="justify-content:flex-start;">lowercase</button>
            <button class="btn btn-secondary" id="ccTitle" style="justify-content:flex-start;">Title Case</button>
            <button class="btn btn-secondary" id="ccSentence" style="justify-content:flex-start;">Sentence case</button>
            <button class="btn btn-secondary" id="ccCamel" style="justify-content:flex-start;">camelCase</button>
            <button class="btn btn-secondary" id="ccSnake" style="justify-content:flex-start;">snake_case</button>
            <button class="btn btn-secondary" id="ccKebab" style="justify-content:flex-start;">kebab-case</button>
          </div>
        </div>
      </div>
    </div>`;

  function get() { return document.getElementById('ccText').value || ''; }
  function set(v) { document.getElementById('ccText').value = v; }
  function toTitle(s) { return s.toLowerCase().replace(/\b([a-zA-ZÀ-ÿ])/g, (m)=>m.toUpperCase()); }
  function toSentence(s) {
    return s.toLowerCase().replace(/(^\s*[a-zA-ZÀ-ÿ])|([.!?]\s+[a-zA-ZÀ-ÿ])/g, (m)=>m.toUpperCase());
  }
  function words(s) { return s.trim().match(/[A-Za-zÀ-ÿ0-9]+/g) || []; }
  function toCamel(s) { const w = words(s.toLowerCase()); return w.map((x,i)=> i===0?x : x.charAt(0).toUpperCase()+x.slice(1)).join(''); }
  function toSnake(s) { return words(s.toLowerCase()).join('_'); }
  function toKebab(s) { return words(s.toLowerCase()).join('-'); }

  modalBody.addEventListener('click', async (e) => {
    const id = e.target.id;
    if (id === 'ccUpper') set(get().toUpperCase());
    if (id === 'ccLower') set(get().toLowerCase());
    if (id === 'ccTitle') set(toTitle(get()));
    if (id === 'ccSentence') set(toSentence(get()));
    if (id === 'ccCamel') set(toCamel(get()));
    if (id === 'ccSnake') set(toSnake(get()));
    if (id === 'ccKebab') set(toKebab(get()));
    if (id === 'ccClear') set('');
    if (id === 'ccCopy') { try { await navigator.clipboard.writeText(get()); } catch {} }
  });
}

/* ---------- Text: Password Generator ---------- */
function renderPasswordGenerator(tool) {
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title">Generated password</div>
          <div class="field">
            <input type="text" class="input" id="pwOut" readonly style="font-size:18px; font-family: ui-monospace, SFMono-Regular, Consolas, monospace; letter-spacing:0.5px;">
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="pwGen">Generate</button>
            <button class="btn btn-secondary" id="pwCopy">Copy</button>
          </div>
          <div class="status-msg" id="status"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Options</div>
          <div class="field">
            <label for="pwLen">Length: <span id="pwLenVal">16</span></label>
            <div class="range-wrap"><input type="range" id="pwLen" min="6" max="64" value="16"><span class="range-val" id="pwLenVal2">16</span></div>
          </div>
          <div class="field"><label style="display:flex;gap:8px;font-weight:500;"><input type="checkbox" id="pwUpper" checked> Uppercase (A-Z)</label></div>
          <div class="field"><label style="display:flex;gap:8px;font-weight:500;"><input type="checkbox" id="pwLower" checked> Lowercase (a-z)</label></div>
          <div class="field"><label style="display:flex;gap:8px;font-weight:500;"><input type="checkbox" id="pwNum" checked> Numbers (0-9)</label></div>
          <div class="field"><label style="display:flex;gap:8px;font-weight:500;"><input type="checkbox" id="pwSym" checked> Symbols (!@#$...)</label></div>
        </div>
      </div>
    </div>`;

  function gen() {
    const len = parseInt(document.getElementById('pwLen').value, 10);
    let chars = '';
    if (document.getElementById('pwUpper').checked) chars += 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    if (document.getElementById('pwLower').checked) chars += 'abcdefghijkmnopqrstuvwxyz';
    if (document.getElementById('pwNum').checked) chars += '23456789';
    if (document.getElementById('pwSym').checked) chars += '!@#$%&*?-_=+';
    if (!chars) { setStatus('status', 'Select at least one character type.', 'error'); return; }
    const arr = new Uint32Array(len);
    crypto.getRandomValues(arr);
    let out = '';
    for (let i=0;i<len;i++) out += chars[arr[i] % chars.length];
    document.getElementById('pwOut').value = out;
    clearStatus('status');
  }

  modalBody.addEventListener('input', (e) => {
    if (e.target.id === 'pwLen') {
      document.getElementById('pwLenVal').textContent = e.target.value;
      document.getElementById('pwLenVal2').textContent = e.target.value;
      gen();
    }
  });
  modalBody.addEventListener('click', async (e) => {
    if (e.target.id === 'pwGen') gen();
    if (e.target.id === 'pwCopy') {
      try { await navigator.clipboard.writeText(document.getElementById('pwOut').value); setStatus('status', 'Copied!', 'success'); }
      catch { setStatus('status', 'Could not copy automatically.', 'warn'); }
    }
  });
  gen();
}

/* ---------- Text: QR Generator ---------- */
function renderQrGenerator(tool) {
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title">QR content</div>
          <div class="field">
            <label for="qrText">Text or URL</label>
            <textarea class="input" id="qrText" placeholder="Enter a link or any text..." style="min-height:140px;">https://example.com</textarea>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="qrSize">Size (px)</label>
              <select class="select" id="qrSize">
                <option value="200">200</option>
                <option value="256" selected>256</option>
                <option value="320">320</option>
                <option value="512">512</option>
              </select>
            </div>
            <div class="field">
              <label for="qrColor">Color</label>
              <select class="select" id="qrColor">
                <option value="#1F2A2E" selected>Dark</option>
                <option value="#000000">Black</option>
                <option value="#166B5E">Teal</option>
                <option value="#1E40AF">Blue</option>
              </select>
            </div>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="qrGen">Generate QR</button>
            <button class="btn btn-secondary" id="qrDl">Download PNG</button>
          </div>
          <div class="status-msg" id="status"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Preview</div>
          <div class="preview-box" id="qrPreview" style="min-height:300px;background:#fff;">
            <div class="preview-placeholder"><div class="ph-icon">📱</div><p>QR code will appear here</p></div>
          </div>
        </div>
      </div>
    </div>`;

  function generate() {
    const text = document.getElementById('qrText').value.trim();
    if (!text) { setStatus('status', 'Please enter some text or a URL.', 'error'); return; }
    const size = parseInt(document.getElementById('qrSize').value, 10);
    const color = document.getElementById('qrColor').value;
    const box = document.getElementById('qrPreview');
    box.innerHTML = '<div id="qrNode"></div>';
    try {
      // eslint-disable-next-line no-undef
      new QRCode(document.getElementById('qrNode'), {
        text, width: size, height: size,
        colorDark: color, colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
      });
      clearStatus('status');
    } catch (err) {
      console.error(err);
      setStatus('status', 'Could not generate QR code.', 'error');
    }
  }

  modalBody.addEventListener('click', (e) => {
    if (e.target.id === 'qrGen') generate();
    if (e.target.id === 'qrDl') {
      const img = document.querySelector('#qrPreview img');
      const canvas = document.querySelector('#qrPreview canvas');
      let url = null;
      if (img && img.src) url = img.src;
      else if (canvas) url = canvas.toDataURL('image/png');
      if (!url) { setStatus('status', 'Generate a QR code first.', 'warn'); return; }
      const a = document.createElement('a');
      a.href = url; a.download = 'qr-code.png';
      document.body.appendChild(a); a.click(); a.remove();
    }
  });
  // initial
  setTimeout(generate, 50);
}

/* ---------- Text: Text to PDF ---------- */
function renderTextToPdf(tool) {
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title">Your text</div>
          <div class="field">
            <textarea class="input" id="t2pText" placeholder="Type or paste your text here..." style="min-height:340px;"></textarea>
          </div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">PDF settings</div>
          <div class="field">
            <label for="t2pTitle">Document title (optional)</label>
            <input type="text" class="input" id="t2pTitle" placeholder="My Document">
          </div>
          <div class="field-row">
            <div class="field">
              <label for="t2pSize">Page size</label>
              <select class="select" id="t2pSize">
                <option value="a4" selected>A4</option>
                <option value="letter">Letter</option>
              </select>
            </div>
            <div class="field">
              <label for="t2pFont">Font size</label>
              <select class="select" id="t2pFont">
                <option value="11">11</option>
                <option value="12" selected>12</option>
                <option value="13">13</option>
                <option value="14">14</option>
              </select>
            </div>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="t2pBtn">Create PDF</button>
          </div>
          <div class="status-msg" id="status"></div>
        </div>
      </div>
    </div>`;

  modalBody.addEventListener('click', async (e) => {
    if (e.target.id !== 't2pBtn') return;
    const text = document.getElementById('t2pText').value || '';
    if (!text.trim()) { setStatus('status', 'Please enter some text.', 'error'); return; }
    const btn = document.getElementById('t2pBtn'); btn.disabled = true;
    setStatus('status', 'Creating PDF...', 'info');
    try {
      const title = document.getElementById('t2pTitle').value.trim() || 'Document';
      const sizeKey = document.getElementById('t2pSize').value;
      const fontSize = parseInt(document.getElementById('t2pFont').value, 10);
      const sizes = { a4: [595.28, 841.89], letter: [612, 792] };
      const [pageW, pageH] = sizes[sizeKey] || sizes.a4;
      const margin = 56;
      const doc = await PDFLib.PDFDocument.create();
      doc.setTitle(title);
      doc.setProducer('Patel Tools');
      const font = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
      const fontBold = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
      const maxWidth = pageW - margin * 2;
      const lineHeight = fontSize * 1.5;

      const wrapText = (t, f, sz, width) => {
        const paragraphs = t.replace(/\r\n/g, '\n').split('\n');
        const lines = [];
        for (const para of paragraphs) {
          if (para === '') { lines.push(''); continue; }
          const words = para.split(/\s+/);
          let line = '';
          for (const word of words) {
            const test = line ? line + ' ' + word : word;
            const w = f.widthOfTextAtSize(test, sz);
            if (w > width && line) {
              lines.push(line);
              line = word;
            } else {
              line = test;
            }
          }
          if (line) lines.push(line);
        }
        return lines;
      };

      const lines = wrapText(text, font, fontSize, maxWidth);
      let page = doc.addPage([pageW, pageH]);
      let y = pageH - margin;

      // title
      if (title && title !== 'Document') {
        page.drawText(title, { x: margin, y: y - 4, size: fontSize + 5, font: fontBold, color: PDFLib.rgb(0.12,0.16,0.18) });
        y -= (fontSize + 5) * 1.8;
      }

      for (const line of lines) {
        if (y < margin + lineHeight) {
          page = doc.addPage([pageW, pageH]);
          y = pageH - margin;
        }
        if (line !== '') {
          page.drawText(line, { x: margin, y, size: fontSize, font, color: PDFLib.rgb(0.15,0.17,0.18) });
        }
        y -= lineHeight;
      }

      const out = await doc.save();
      const blob = new Blob([out], { type: 'application/pdf' });
      const name = (title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'document') + '.pdf';
      downloadBlob(blob, name);
      setStatus('status', 'Done! PDF downloaded.', 'success');
    } catch (err) {
      console.error(err);
      setStatus('status', 'Failed: ' + (err.message||'Unknown error'), 'error');
    } finally { btn.disabled = false; }
  });
}

/* ---------- Photo: Background Remover (Auto + Custom brush) ---------- */
function renderBgRemover(tool) {
  currentFiles = [];
  let img = null;
  let imgUrl = null;
  let working = null; // canvas with image
  let mask = null; // canvas alpha mask (white=keep, black=remove)
  let brushMode = 'erase'; // erase or restore
  let brushing = false;
  let brushSize = 30;
  let feather = 8;
  let lastPt = null;

  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Upload photo</div>
          ${dropZoneHTML('dz', 'image/*', false, 'Drop a photo here', 'Best for product/person photo with clear background.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Remove background</div>
          <div class="field-row">
            <div class="field">
              <label for="bgMode">Auto remove mode</label>
              <select class="select" id="bgMode">
                <option value="light" selected>Light background (white/light)</option>
                <option value="green">Green screen</option>
                <option value="color">Pick background color</option>
              </select>
            </div>
            <div class="field">
              <label for="bgPick">Background color</label>
              <input type="color" class="input" id="bgPick" value="#ffffff" style="padding:6px 10px;">
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label>Tolerance: <span id="bgTolVal">35</span></label>
              <div class="range-wrap"><input type="range" id="bgTol" min="5" max="120" value="35"><span class="range-val" id="bgTolVal2">35</span></div>
            </div>
            <div class="field">
              <label>Feather: <span id="bgFeatherVal">8</span></label>
              <div class="range-wrap"><input type="range" id="bgFeather" min="0" max="30" value="8"><span class="range-val" id="bgFeatherVal2">8</span></div>
            </div>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="bgAuto">Auto remove</button>
            <button class="btn btn-secondary" id="bgReset">Reset</button>
          </div>
          <div class="divider"></div>
          <div class="panel-title" style="margin-bottom:10px;"><span class="step">3</span> Custom brush (manual refine)</div>
          <div class="field-row">
            <div class="field">
              <label>Brush mode</label>
              <div class="option-pills">
                <button class="option-pill active" id="brushErase" type="button">Erase BG</button>
                <button class="option-pill" id="brushRestore" type="button">Restore</button>
              </div>
            </div>
            <div class="field">
              <label>Brush size: <span id="brushSizeVal">30</span>px</label>
              <div class="range-wrap"><input type="range" id="brushSize" min="5" max="120" value="30"><span class="range-val" id="brushSizeVal2">30</span></div>
            </div>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="bgDownload">Download PNG</button>
            <button class="btn btn-secondary" id="bgDownloadJpg">Download JPG (white BG)</button>
          </div>
          <div class="status-msg" id="status"></div>
          <div class="note-box mt-16"><strong>Tip:</strong> Auto remove ke baad brush se edges clean karein. "Erase BG" background hatata hai, "Restore" wapas laata hai.</div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Preview (brush yahin use karein)</div>
          <div class="preview-box" id="bgPreview" style="min-height:360px; padding:10px; background-image: linear-gradient(45deg,#d9d9d9 25%,transparent 25%),linear-gradient(-45deg,#d9d9d9 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#d9d9d9 75%),linear-gradient(-45deg,transparent 75%,#d9d9d9 75%); background-size:20px 20px; background-position:0 0,0 10px,10px -10px,-10px 0; background-color:#f3f3f3;">
            <div class="preview-placeholder"><div class="ph-icon"><svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.6"/><path d="M14 3v4a1 1 0 0 0 1 1h4" stroke="currentColor" stroke-width="1.6"/></svg></div><p>Preview will appear here</p></div>
          </div>
          <p class="small muted mt-8" id="bgMeta"></p>
        </div>
      </div>
    </div>`;

  function makeCanvases() {
    working = document.createElement('canvas');
    working.width = img.naturalWidth; working.height = img.naturalHeight;
    const wctx = working.getContext('2d');
    wctx.drawImage(img, 0, 0);

    mask = document.createElement('canvas');
    mask.width = img.naturalWidth; mask.height = img.naturalHeight;
    const mctx = mask.getContext('2d');
    mctx.fillStyle = '#ffffff';
    mctx.fillRect(0,0,mask.width,mask.height);
  }

  function getPreviewScale() {
    const box = document.getElementById('bgPreview');
    const maxW = Math.max(240, box.clientWidth - 20);
    const maxH = 460;
    return Math.min(maxW / working.width, maxH / working.height, 1);
  }

  let previewCanvas = null;
  let previewScale = 1;

  function renderPreview() {
    if (!working || !mask) return;
    previewScale = getPreviewScale();
    const w = Math.round(working.width * previewScale);
    const h = Math.round(working.height * previewScale);
    const box = document.getElementById('bgPreview');
    if (!previewCanvas || !box.contains(previewCanvas)) {
      box.innerHTML = '';
      previewCanvas = document.createElement('canvas');
      previewCanvas.id = 'bgCanvas';
      previewCanvas.style.maxWidth = '100%';
      previewCanvas.style.cursor = 'crosshair';
      box.appendChild(previewCanvas);
      wireBrush(previewCanvas);
    }
    previewCanvas.width = w; previewCanvas.height = h;
    previewCanvas.style.width = w+'px'; previewCanvas.style.height = h+'px';

    const out = composeOutput();
    const ctx = previewCanvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0,0,w,h);
    ctx.drawImage(out, 0, 0, w, h);
    const meta = document.getElementById('bgMeta');
    if (meta) meta.textContent = `Image: ${working.width} x ${working.height}px | Brush: ${brushMode} (${brushSize}px)`;
  }

  function composeOutput() {
    const out = document.createElement('canvas');
    out.width = working.width; out.height = working.height;
    const octx = out.getContext('2d');
    octx.drawImage(working, 0, 0);
    const imgData = octx.getImageData(0,0,out.width,out.height);
    const mctx = mask.getContext('2d');
    const mData = mctx.getImageData(0,0,mask.width,mask.height);
    for (let i=0; i<imgData.data.length; i+=4) {
      // mask is grayscale; use red channel
      const keep = mData.data[i] / 255;
      imgData.data[i+3] = Math.round(imgData.data[i+3] * keep);
    }
    octx.putImageData(imgData,0,0);
    return out;
  }

  function autoRemove() {
    if (!working || !mask) return;
    const mode = document.getElementById('bgMode').value;
    const tol = parseInt(document.getElementById('bgTol').value,10);
    feather = parseInt(document.getElementById('bgFeather').value,10);
    const pickHex = document.getElementById('bgPick').value || '#ffffff';
    const pick = hexToRgb(pickHex);

    const wctx = working.getContext('2d');
    const imgData = wctx.getImageData(0,0,working.width,working.height);
    const data = imgData.data;
    const mctx = mask.getContext('2d');
    const mData = mctx.getImageData(0,0,mask.width,mask.height);
    const md = mData.data;

    // sample corners for light mode
    const samples = [];
    const samplePts = [[0,0],[working.width-1,0],[0,working.height-1],[working.width-1,working.height-1]];
    for (const [sx,sy] of samplePts) {
      const idx = (sy*working.width + sx)*4;
      samples.push([data[idx], data[idx+1], data[idx+2]]);
    }
    const avg = samples.reduce((a,c)=>[a[0]+c[0],a[1]+c[1],a[2]+c[2]],[0,0,0]).map(v=>v/samples.length);

    for (let i=0; i<data.length; i+=4) {
      const r=data[i], g=data[i+1], b=data[i+2];
      let dist = 255;
      if (mode === 'light') {
        // distance from average corner color + brightness bias
        const dr=r-avg[0], dg=g-avg[1], db=b-avg[2];
        dist = Math.sqrt(dr*dr+dg*dg+db*db);
        // if very bright also treat as bg
        const bright = (r+g+b)/3;
        if (bright > 245) dist = Math.min(dist, (255-bright)*2);
      } else if (mode === 'green') {
        // green screen heuristic
        const greenness = g - Math.max(r,b);
        dist = greenness > 20 ? Math.max(0, 80 - greenness) : 255;
      } else {
        const dr=r-pick.r, dg=g-pick.g, db=b-pick.b;
        dist = Math.sqrt(dr*dr+dg*dg+db*db);
      }

      let alpha = 255;
      if (dist <= tol) alpha = 0;
      else if (dist <= tol + feather && feather > 0) alpha = Math.round(((dist - tol) / feather) * 255);
      else alpha = 255;

      md[i] = alpha; md[i+1] = alpha; md[i+2] = alpha; md[i+3] = 255;
    }
    mctx.putImageData(mData,0,0);
  }

  function hexToRgb(hex){
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex||'#ffffff');
    return m ? {r:parseInt(m[1],16), g:parseInt(m[2],16), b:parseInt(m[3],16)} : {r:255,g:255,b:255};
  }

  function paintAt(x,y) {
    const mctx = mask.getContext('2d');
    mctx.save();
    mctx.fillStyle = brushMode === 'erase' ? '#000000' : '#ffffff';
    mctx.beginPath();
    mctx.arc(x, y, brushSize/2, 0, Math.PI*2);
    mctx.fill();
    mctx.restore();
  }
  function paintLine(x1,y1,x2,y2){
    const dx=x2-x1, dy=y2-y1; const dist=Math.sqrt(dx*dx+dy*dy);
    const step=Math.max(1, brushSize/4);
    for(let t=0;t<=dist;t+=step){ const p=t/(dist||1); paintAt(x1+dx*p, y1+dy*p); }
  }

  function wireBrush(canvas) {
    const getPos = (ev) => {
      const r=canvas.getBoundingClientRect();
      const p=(ev.touches&&ev.touches[0])?ev.touches[0]:ev;
      return { x:(p.clientX-r.left)*(canvas.width/r.width) / (previewScale || 1) * (previewScale || 1), y:(p.clientY-r.top)*(canvas.height/r.height) / (previewScale || 1) * (previewScale || 1) };
    };
    // simpler: map from display to original image coords
    const getImgPos = (ev) => {
      const r=canvas.getBoundingClientRect();
      const p=(ev.touches&&ev.touches[0])?ev.touches[0]:(ev.changedTouches&&ev.changedTouches[0])?ev.changedTouches[0]:ev;
      return { x: ((p.clientX-r.left)/r.width) * working.width, y: ((p.clientY-r.top)/r.height) * working.height };
    };
    const down = (ev)=>{ ev.preventDefault(); brushing=true; lastPt=getImgPos(ev); paintAt(lastPt.x,lastPt.y); renderPreview(); };
    const move = (ev)=>{ if(!brushing) return; ev.preventDefault(); const p=getImgPos(ev); paintLine(lastPt.x,lastPt.y,p.x,p.y); lastPt=p; renderPreview(); };
    const up = ()=>{ brushing=false; lastPt=null; };
    canvas.addEventListener('mousedown', down);
    canvas.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
    canvas.addEventListener('touchstart', down, {passive:false});
    canvas.addEventListener('touchmove', move, {passive:false});
    window.addEventListener('touchend', up);
  }

  wireDropZone('dz', { accept: 'image/*', multiple: false, onFiles: async (files) => {
    const file = files[0];
    if (!isImageFile(file)) return;
    currentFiles = [file];
    renderFileList('dz-list', currentFiles, { sortable:false, onRemove:()=>{currentFiles=[];img=null;renderFileList('dz-list',[],{});document.getElementById('optsPanel').style.display='none';}});
    imgUrl = makeObjectUrl(file);
    img = await loadImage(imgUrl);
    makeCanvases();
    document.getElementById('optsPanel').style.display = 'block';
    renderPreview();
    clearStatus('status');
  }});

  modalBody.addEventListener('input', (e) => {
    if(e.target.id==='bgTol'){ document.getElementById('bgTolVal').textContent=e.target.value; document.getElementById('bgTolVal2').textContent=e.target.value; }
    if(e.target.id==='bgFeather'){ document.getElementById('bgFeatherVal').textContent=e.target.value; document.getElementById('bgFeatherVal2').textContent=e.target.value; }
    if(e.target.id==='brushSize'){ brushSize=parseInt(e.target.value,10); document.getElementById('brushSizeVal').textContent=e.target.value; document.getElementById('brushSizeVal2').textContent=e.target.value; renderPreview(); }
  });

  modalBody.addEventListener('click', async (e) => {
    if(e.target.id==='brushErase'){ brushMode='erase'; document.getElementById('brushErase').classList.add('active'); document.getElementById('brushRestore').classList.remove('active'); }
    if(e.target.id==='brushRestore'){ brushMode='restore'; document.getElementById('brushRestore').classList.add('active'); document.getElementById('brushErase').classList.remove('active'); }
    if(e.target.id==='bgAuto'){ if(!img) return; setStatus('status','Removing background...','info'); await new Promise(r=>setTimeout(r,20)); autoRemove(); renderPreview(); setStatus('status','Background removed. Ab brush se edges refine kar sakte hain.','success'); }
    if(e.target.id==='bgReset'){ if(!img) return; makeCanvases(); renderPreview(); clearStatus('status'); }
    if(e.target.id==='bgDownload'){
      if(!working) return;
      const out = composeOutput();
      const blob = await canvasToBlob(out,'image/png');
      downloadBlob(blob, baseName(currentFiles[0].name)+'-no-bg.png');
      setStatus('status','PNG downloaded (transparent background).','success');
    }
    if(e.target.id==='bgDownloadJpg'){
      if(!working) return;
      const out = composeOutput();
      const c=document.createElement('canvas'); c.width=out.width; c.height=out.height;
      const ctx=c.getContext('2d'); ctx.fillStyle='#ffffff'; ctx.fillRect(0,0,c.width,c.height); ctx.drawImage(out,0,0);
      const blob = await canvasToBlob(c,'image/jpeg',0.95);
      downloadBlob(blob, baseName(currentFiles[0].name)+'-bg-white.jpg');
      setStatus('status','JPG downloaded (white background).','success');
    }
  });
}

/* ---------- Photo: Add Name & Date ---------- */
function renderPhotoNameDate(tool) {
  currentFiles = [];
  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select photo</div>
          ${dropZoneHTML('dz', 'image/*', false, 'Drop a photo here', 'Name/date strip photo ke niche add hogi.')}
        </div>
        <div class="panel" id="optsPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Details</div>
          <div class="field"><label for="ndName">Name</label><input type="text" class="input" id="ndName" placeholder="Enter name"></div>
          <div class="field"><label for="ndDate">Date</label><input type="text" class="input" id="ndDate" placeholder="DD/MM/YYYY"></div>
          <div class="field-row">
            <div class="field"><label for="ndBg">Strip color</label><select class="select" id="ndBg"><option value="#ffffff">White</option><option value="#000000">Black</option><option value="#f2f2f2">Light gray</option></select></div>
            <div class="field"><label for="ndColor">Text color</label><select class="select" id="ndColor"><option value="#111111" selected>Black</option><option value="#ffffff">White</option><option value="#0f4ea8">Blue</option></select></div>
          </div>
          <div class="action-row"><button class="btn btn-primary" id="ndBtn">Apply & download</button></div>
          <div class="status-msg" id="status"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">Preview</div>
          <div class="preview-box" id="ndPrev"><div class="preview-placeholder"><div class="ph-icon"><svg width="34" height="34" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.6"/><circle cx="8.5" cy="9" r="1.3" fill="currentColor"/><path d="m21 15-4.5-4.5L7 20" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div><p>Preview will appear here</p></div></div>
        </div>
      </div>
    </div>`;

  async function renderPreview() {
    if(!currentFiles[0]) return;
    const img = await loadImage(await readFileAsDataURL(currentFiles[0]));
    const name = document.getElementById('ndName').value.trim();
    const date = document.getElementById('ndDate').value.trim();
    const stripBg = document.getElementById('ndBg').value;
    const color = document.getElementById('ndColor').value;
    const stripH = Math.max(80, Math.round(img.naturalHeight * 0.16));
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight + stripH;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(img,0,0);
    ctx.fillStyle = stripBg; ctx.fillRect(0,img.naturalHeight,canvas.width,stripH);
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const nameSize = Math.max(18, Math.round(stripH*0.28));
    const dateSize = Math.max(14, Math.round(stripH*0.22));
    ctx.font = `bold ${nameSize}px Arial, sans-serif`;
    ctx.fillText(name || 'Your Name', canvas.width/2, img.naturalHeight + stripH*0.38);
    ctx.font = `normal ${dateSize}px Arial, sans-serif`;
    ctx.fillText(date || 'DD/MM/YYYY', canvas.width/2, img.naturalHeight + stripH*0.72);
    document.getElementById('ndPrev').innerHTML = '';
    const prev = canvas; prev.style.maxWidth='100%'; prev.style.maxHeight='420px'; prev.style.width='auto'; prev.style.height='auto';
    document.getElementById('ndPrev').appendChild(prev);
    return canvas;
  }

  wireDropZone('dz', { accept:'image/*', multiple:false, onFiles: async (files)=>{
    const file=files[0]; if(!isImageFile(file)) return;
    currentFiles=[file];
    renderFileList('dz-list', currentFiles, {sortable:false,onRemove:()=>{currentFiles=[];renderFileList('dz-list',[],{});document.getElementById('optsPanel').style.display='none';}});
    document.getElementById('optsPanel').style.display='block';
    await renderPreview();
  }});
  modalBody.addEventListener('input', (e)=>{ if(['ndName','ndDate'].includes(e.target.id)) renderPreview(); });
  modalBody.addEventListener('change', (e)=>{ if(['ndBg','ndColor'].includes(e.target.id)) renderPreview(); });
  modalBody.addEventListener('click', async (e)=>{
    if(e.target.id!=='ndBtn' || !currentFiles[0]) return;
    const canvas = await renderPreview();
    const blob = await canvasToBlob(canvas,'image/jpeg',0.95);
    downloadBlob(blob, baseName(currentFiles[0].name)+'-name-date.jpg');
    setStatus('status','Done! Photo downloaded.','success');
  });
}

/* ---------- PDF: Sign PDF ---------- */
function renderSignPdf(tool) {
  currentFiles = [];
  let pdfDoc = null;
  let pageIndex = 0;
  let pageViewport = null;
  let pdfImg = null;
  let sigCanvas = null;
  let placing = false;
  let sigDataUrl = null;
  let sigPos = { x: 50, y: 50, w: 180, h: 70 };

  modalBody.innerHTML = `
    <div class="workspace">
      <div>
        <div class="panel">
          <div class="panel-title"><span class="step">1</span> Select PDF</div>
          ${dropZoneHTML('dz', '.pdf', false, 'Drop a PDF here', 'Sign PDF by drawing signature and placing it.')}
        </div>
        <div class="panel" id="sigPanel" style="display:none;">
          <div class="panel-title"><span class="step">2</span> Draw signature</div>
          <div style="background:#fff;border:1px solid var(--line);border-radius:10px;overflow:hidden;">
            <canvas id="spSig" width="600" height="180" style="width:100%;height:160px;display:block;touch-action:none;cursor:crosshair;"></canvas>
          </div>
          <div class="action-row">
            <button class="btn btn-secondary" id="spClear">Clear</button>
            <button class="btn btn-primary" id="spUse">Use signature</button>
          </div>
        </div>
        <div class="panel" id="placePanel" style="display:none;">
          <div class="panel-title"><span class="step">3</span> Place on PDF</div>
          <div class="field-row">
            <div class="field"><label for="spPage">Page</label><input type="number" class="input" id="spPage" min="1" value="1"></div>
            <div class="field"><label for="spSize">Signature width (px preview)</label><input type="number" class="input" id="spSize" min="60" value="180"></div>
          </div>
          <p class="small muted">Preview par click karke signature place karein, phir download karein.</p>
          <div class="action-row">
            <button class="btn btn-primary" id="spApply">Apply & download signed PDF</button>
          </div>
          <div class="status-msg" id="status"></div>
        </div>
      </div>
      <div>
        <div class="panel-soft">
          <div class="panel-title">PDF Preview</div>
          <div class="preview-box" id="spPrev" style="min-height:360px; padding:8px;"><div class="preview-placeholder"><div class="ph-icon"><svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.6"/><path d="M14 3v4a1 1 0 0 0 1 1h4" stroke="currentColor" stroke-width="1.6"/></svg></div><p>PDF preview will appear here</p></div></div>
          <p class="small muted mt-8" id="spMeta"></p>
        </div>
      </div>
    </div>`;

  function wireSigPad() {
    sigCanvas = document.getElementById('spSig');
    const ctx = sigCanvas.getContext('2d');
    ctx.lineCap='round'; ctx.lineJoin='round'; ctx.strokeStyle='#111'; ctx.lineWidth=2.5;
    let drawing=false,last=null;
    const pos=(ev)=>{ const r=sigCanvas.getBoundingClientRect(); const p=(ev.touches&&ev.touches[0])?ev.touches[0]:ev; return {x:(p.clientX-r.left)*(sigCanvas.width/r.width), y:(p.clientY-r.top)*(sigCanvas.height/r.height)}; };
    const start=(ev)=>{ev.preventDefault();drawing=true;last=pos(ev);};
    const move=(ev)=>{ if(!drawing) return; ev.preventDefault(); const p=pos(ev); ctx.beginPath(); ctx.moveTo(last.x,last.y); ctx.lineTo(p.x,p.y); ctx.stroke(); last=p; };
    const end=()=>{drawing=false;last=null;};
    sigCanvas.addEventListener('mousedown',start); sigCanvas.addEventListener('mousemove',move); window.addEventListener('mouseup',end);
    sigCanvas.addEventListener('touchstart',start,{passive:false}); sigCanvas.addEventListener('touchmove',move,{passive:false}); window.addEventListener('touchend',end);
  }

  async function renderPdfPreview() {
    if (!pdfDoc) return;
    pageIndex = clamp((parseInt(document.getElementById('spPage').value||'1',10)-1), 0, pdfDoc.numPages-1);
    const page = await pdfDoc.getPage(pageIndex+1);
    const viewport = page.getViewport({ scale: 1.2 });
    pageViewport = viewport;
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(viewport.width); canvas.height = Math.ceil(viewport.height);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle='#fff'; ctx.fillRect(0,0,canvas.width,canvas.height);
    await page.render({canvasContext:ctx, viewport}).promise;
    // overlay sig
    if (sigDataUrl) {
      const sigImg = await loadImage(sigDataUrl);
      const w = parseFloat(document.getElementById('spSize').value||'180');
      const ratio = sigImg.naturalHeight / sigImg.naturalWidth;
      sigPos.w = w; sigPos.h = w*ratio;
      ctx.globalAlpha = 0.95;
      ctx.drawImage(sigImg, sigPos.x, sigPos.y, sigPos.w, sigPos.h);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#1F8F7A'; ctx.lineWidth = 1; ctx.strokeRect(sigPos.x, sigPos.y, sigPos.w, sigPos.h);
    }
    const box = document.getElementById('spPrev');
    box.innerHTML='';
    canvas.style.maxWidth='100%'; canvas.style.height='auto'; canvas.style.cursor = sigDataUrl ? 'crosshair' : 'default';
    box.appendChild(canvas);
    document.getElementById('spMeta').textContent = `Page ${pageIndex+1} / ${pdfDoc.numPages}. ${sigDataUrl ? 'Preview par click karke signature position set karein.' : 'Pehle signature draw karke "Use signature" dabayein.'}`;
    canvas.addEventListener('click', (ev)=>{
      if(!sigDataUrl) return;
      const r=canvas.getBoundingClientRect();
      const x=(ev.clientX-r.left)*(canvas.width/r.width);
      const y=(ev.clientY-r.top)*(canvas.height/r.height);
      sigPos.x = clamp(x - sigPos.w/2, 0, canvas.width - sigPos.w);
      sigPos.y = clamp(y - sigPos.h/2, 0, canvas.height - sigPos.h);
      renderPdfPreview();
    });
  }

  wireDropZone('dz', { accept: '.pdf', multiple:false, onFiles: async (files)=>{
    const file=files[0]; if(!isPdfFile(file)) return;
    currentFiles=[file];
    renderFileList('dz-list', currentFiles, {sortable:false,onRemove:()=>{currentFiles=[];pdfDoc=null;renderFileList('dz-list',[],{});}});
    const bytes = await readFileAsArrayBuffer(file);
    pdfDoc = await pdfjsLib.getDocument({data: bytes.slice(0)}).promise;
    document.getElementById('sigPanel').style.display='block';
    document.getElementById('placePanel').style.display='block';
    document.getElementById('spPage').max = String(pdfDoc.numPages);
    wireSigPad();
    await renderPdfPreview();
  }});

  modalBody.addEventListener('click', async (e)=>{
    if(e.target.id==='spClear'){ const c=document.getElementById('spSig'); c.getContext('2d').clearRect(0,0,c.width,c.height); sigDataUrl=null; renderPdfPreview(); }
    if(e.target.id==='spUse'){ const c=document.getElementById('spSig'); sigDataUrl = c.toDataURL('image/png'); setStatus('status','Signature selected. Preview par click karke position set karein.','info'); renderPdfPreview(); }
    if(e.target.id==='spApply'){
      if(!currentFiles[0] || !sigDataUrl) { setStatus('status','Pehle signature draw karke Use signature dabayein.','error'); return; }
      const btn=e.target; btn.disabled=true; setStatus('status','Applying signature...','info');
      try {
        const bytes = await readFileAsArrayBuffer(currentFiles[0]);
        const doc = await PDFLib.PDFDocument.load(bytes);
        const pngBytes = await (await fetch(sigDataUrl)).arrayBuffer();
        const png = await doc.embedPng(pngBytes);
        const page = doc.getPages()[pageIndex];
        const { width, height } = page.getSize();
        // map preview coords to PDF points
        const scaleX = width / pageViewport.width;
        const scaleY = height / pageViewport.height;
        const w = sigPos.w * scaleX;
        const h = sigPos.h * scaleY;
        const x = sigPos.x * scaleX;
        const y = height - (sigPos.y * scaleY) - h;
        page.drawImage(png, { x, y, width:w, height:h });
        const out = await doc.save();
        downloadBlob(new Blob([out], {type:'application/pdf'}), baseName(currentFiles[0].name)+'-signed.pdf');
        setStatus('status','Signed PDF downloaded.','success');
      } catch(err){ console.error(err); setStatus('status','Failed: '+(err.message||'Unknown error'),'error'); }
      finally { btn.disabled=false; }
    }
  });
  modalBody.addEventListener('change', (e)=>{ if(e.target.id==='spPage' || e.target.id==='spSize') renderPdfPreview(); });
}

/* ---------- Initial render ---------- */
initTheme();
renderTools();

