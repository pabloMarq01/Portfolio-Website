
/*STATE*/const EMBEDDED_STATE = {"name":"Pablo Marquez Guzman","role":"Jack of all trades","heroBlurb":"I am that somebody that takes charge on challenges, getting things timely done and efficiently with high quality work","avatar":{"id":"83aa4a668b129d2eb24a96155d7aafc0","url":"images/83aa4a668b129d2eb24a96155d7aafc0.jpg"},"about":"Hello There! My name is Pablo Marquez Guzman, I am very passionate and work on repairing electronics. I have been recently focusing on proposing and building my own personal projects, which you may find on this website. I am also very into Automotive Photography, Content Creation, and Music. Some of my varied skills are:\n\n* C++ Programming\n* Assembly Language\n* Java\n* Python\n* Problem Solving & Critical Thinking\n* Communication\n* Collaboration & Teamwork\n* Writing & Editing\n\nI am very driven on self-motivation and discipline, i adapt and learn from situations to take the initiation to provide high quality and timely results. On the site, i take care of appearances and morals with much high respect to collaborate with others. ","socials":[{"id":"s_youtube","key":"youtube","label":"YouTube","url":"https://youtube.com/@da_real_xtal?si=fGhta3Kjfq3LfW_N"},{"id":"s_instagram","key":"instagram","label":"Instagram","url":"https://www.instagram.com/x.tal.__?avpt=NTc4MTIwNjQ2YQ%3D%3D"},{"id":"s_github","key":"github","label":"GitHub","url":"https://github.com/pabloMarq01"},{"id":"id_my2ct0lfmrqcs3","key":"custom","label":"Link","url":"https://www.facebook.com/profile.php?id=61579009499802&mibextid=ZbWKwL"}],"categories":[{"id":"cat_automotive","label":"Automotive Photography","photos":[{"id":"id_mw7ighaldnvrtd","image":{"id":"9592172a7e883b6ec5fd79e179e16ea5","url":"images/9592172a7e883b6ec5fd79e179e16ea5.jpg"},"caption":"MK2 VW Golf, Wolfsburg edition"},{"id":"id_mw7ihklx15uu7p","image":{"id":"de7813f025cae56f97015b87b726eea3","url":"images/de7813f025cae56f97015b87b726eea3.jpg"},"caption":"2012 MK5 VW GOLF GTI "},{"id":"id_mw7ii7v0pab0yl","image":{"id":"4ada081b92be3d268b56f5f83c81cd3a","url":"images/4ada081b92be3d268b56f5f83c81cd3a.jpg"},"caption":"2008 Audi S5"},{"id":"id_mw7iinl114kgsm","image":{"id":"fc6f8e796e0c0095022d5541c28ce1d4","url":"images/fc6f8e796e0c0095022d5541c28ce1d4.jpg"},"caption":"2012 MK5 VW GOLF GTI "},{"id":"id_mw7iixd9k9j8j5","image":{"id":"89d32f9cb201fcdef467e84ce701587b","url":"images/89d32f9cb201fcdef467e84ce701587b.jpg"},"caption":"2009 Honda Accord Coupe"}]},{"id":"cat_electronics","label":"Digital Electronics Projects","photos":[{"id":"id_my2utl3zu8lh3z","image":{"id":"0c530b751fa83667f11a8b9f691e1c09","url":"images/0c530b751fa83667f11a8b9f691e1c09.jpg"},"caption":"ARDUINO NANO POSTURE DEVICE PROTOTYPE"},{"id":"id_my428js7cuuhm6","image":{"id":"6c43bd78073aaf2c7c6d004126131ccb","url":"images/6c43bd78073aaf2c7c6d004126131ccb.jpg"},"caption":"8051 LCD 16X2 KEYCHAIN DISPLAY PROTOTYPE"}]},{"id":"cat_repairs","label":"Modified & Repaired Devices","photos":[{"id":"id_my41lntydv4v7z","image":{"id":"3839834de7cd6a8bb29ce7831340ac20","url":"images/3839834de7cd6a8bb29ce7831340ac20.jpg"},"caption":"PS4 Dualsense controller deep cleaning"},{"id":"id_my41lz9kxt222x","image":{"id":"64c3738edf70740e42709050a970e43d","url":"images/64c3738edf70740e42709050a970e43d.jpg"},"caption":"Nintendo Switch Battery Replacement"},{"id":"id_my41m7m2vg519l","image":{"id":"f14a9ed5a195bce1038350b7b8730be9","url":"images/f14a9ed5a195bce1038350b7b8730be9.jpg"},"caption":"Nintendo Gamecube Shell + Button replacement"},{"id":"id_my41n0874oc0rw","image":{"id":"c16e4c37244e57b47865a25c2fdb9ca5","url":"images/c16e4c37244e57b47865a25c2fdb9ca5.jpg"},"caption":"Xbox One Custom Shell"},{"id":"id_my41p1w5ch07yj","image":{"id":"16c1f9042ffc0eb322a53c0b58c9513d","url":"images/16c1f9042ffc0eb322a53c0b58c9513d.jpg"},"caption":"Samsung Tablet A4 Charging Port Replacement"},{"id":"id_my41pr1lp100i8","image":{"id":"557ab55614955713f0cb4a63d5b6bfba","url":"images/557ab55614955713f0cb4a63d5b6bfba.jpg"},"caption":"Nintendo Gamecube Elite Controller"},{"id":"id_my41qibm7qtwxi","image":{"id":"74c1a00854338ac61c673a24d7132092","url":"images/74c1a00854338ac61c673a24d7132092.jpg"},"caption":"Nintendo Gamecube Custom Shell"}]}],"files":[{"id":"id_my2uu7psd4ezex","name":"posture_monitor.cpp","description":"Source code for the posture device.","url":"files/posture_monitor.cpp","assetId":"57b195f9d8c8bda8dd0d761acfbace9c","contentType":"text/plain","sizeBytes":3041,"uploadedAt":"2026-12-25T10:35:40.048Z"}],"updatedAt":"2026-12-26T06:56:08.405Z","contact":{"email":"xtal.social@gmail.com","phone":"","location":"Long Beach, CA","note":"Electronic Repairs/Mods: Closed, Until Summer 2027\nAutomotive Photography: Open, Until January 15 2027","handles":[{"id":"id_my41bvdfjj8wxu","label":"Instagram","value":"@x.tal.__"},{"id":"id_my41ch7lv7z545","label":"Youtube","value":"@da_real_xtal"}]}};/*STATE_END*/

const TITLE = 'Personal Portfolio';
const FONTS_URL = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap';
function buildSearchDescription(state){
  const who = state && state.name ? state.name : 'a maker';
  return `A personal portfolio for ${who}: project photo galleries by category, downloadable files, and a contact section with email, location and social handles. Dark blueprint-grid design with blue accents and a sticky header nav. Resembles a photographer or maker's single-page personal site.`;
}
const RESET_CSS = ':root{color-scheme:dark;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}img{max-width:100%}[hidden]{display:none!important}';

const ICONS = {
  play:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none"/></svg>',
  camera:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="4"/><path d="M8 6l1.5-2h5L16 6"/></svg>',
  code:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg>',
  network:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="9" r="1.6" fill="currentColor" stroke="none"/><path d="M8.5 12.5v5M14 17v-3.2c0-1.4-1.1-2.3-2.3-1.9M14 17v-4"/></svg>',
  link:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 15l6-6M8 13l-2 2a3.5 3.5 0 005 5l2-2M16 11l2-2a3.5 3.5 0 00-5-5l-2 2"/></svg>',
  pencil:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20l1-4.2L16.2 4.6a1.5 1.5 0 012.1 0l1.1 1.1a1.5 1.5 0 010 2.1L8.2 19 4 20z"/></svg>',
  plus:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg>',
  trash:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 7h14M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m-8 0l1 12a1 1 0 001 1h6a1 1 0 001-1l1-12"/></svg>',
  upload:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 15V4M7 9l5-5 5 5M4 17v2a1 1 0 001 1h14a1 1 0 001-1v-2"/></svg>',
  download:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 4v11M7 11l5 5 5-5M4 19h16"/></svg>',
  file:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 3h7l5 5v13a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z"/><path d="M14 3v5h5"/></svg>',
  chevL:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 6l-6 6 6 6"/></svg>',
  chevR:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 6l6 6-6 6"/></svg>',
  check:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12l5 5L20 6"/></svg>',
  mail:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/></svg>',
  phone:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 4h3.2l1.3 4-1.9 1.6a13 13 0 006.6 6.6l1.6-1.9 4 1.3V19a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z"/></svg>',
  pin:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s7-6.5 7-11.5A7 7 0 005 9.5C5 14.5 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.3"/></svg>',
  copy:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/></svg>'
};
const SOCIAL_ICON = {youtube:'play', instagram:'camera', github:'code', linkedin:'network'};

function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function genId(){ return 'id_'+Date.now().toString(36)+Math.random().toString(36).slice(2,8); }
function formatBytes(n){ if(n==null) return ''; if(n===0) return '0 B'; const u=['B','KB','MB','GB']; let i=0,v=n; while(v>=1024 && i<u.length-1){v/=1024;i++;} return (i===0?v:v.toFixed(1))+' '+u[i]; }
function formatDate(iso){ if(!iso) return ''; try{ return new Date(iso).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'}); }catch(e){ return ''; } }

function resolveUploadType(file){
  const name = (file.name||'').toLowerCase();
  const ext = name.includes('.') ? name.split('.').pop() : '';
  const direct = {
    png:'image/png', jpg:'image/jpeg', jpeg:'image/jpeg', gif:'image/gif', webp:'image/webp',
    svg:'image/svg+xml', mp4:'video/mp4', webm:'video/webm', pdf:'application/pdf',
    woff2:'font/woff2', woff:'font/woff', ttf:'font/ttf', otf:'font/otf',
    csv:'text/csv', md:'text/markdown', markdown:'text/markdown', json:'application/json',
    txt:'text/plain', css:'text/css', js:'text/javascript', mjs:'text/javascript'
  };
  if(direct[ext]) return direct[ext];
  const textLike = ['jsx','ts','tsx','py','java','c','cpp','h','hpp','go','rb','php','sh','bash','yml','yaml','xml','html','htm','sql','rs','swift','kt','kts','pl','lua','r','ipynb','cfg','ini','toml','env'];
  if(textLike.includes(ext)) return 'text/plain';
  return null;
}
function uploadErrorMessage(err){
  const code = err && err.code;
  const map = {
    too_large: 'That file is too large.',
    unsupported_type: "That file type isn't supported here — try PDF, Markdown, plain text, JSON, CSV, CSS or JS.",
    quota_or_state: 'Storage is full for this page — remove something first, or try a smaller file.',
    rate_limited: 'Too many changes at once — wait a moment and try again.',
    not_granted: "You don't have permission to upload here.",
    invalid_request: 'That file could not be read.',
    store_unavailable: 'Upload service is briefly unavailable — try again.'
  };
  return map[code] || 'Upload failed — try again.';
}

/* ---------- render ---------- */

function renderHeaderSocials(state, ctx){
  return state.socials.map(s=>{
    const ic = ICONS[SOCIAL_ICON[s.key]] || ICONS.link;
    if(ctx.editing){
      return `<div class="hs-item editing" title="${esc(s.label)}">
        <span>${ic}</span>
        <input type="text" class="hs-url-input" placeholder="${esc(s.label)} URL" value="${esc(s.url)}" data-field="social-url" data-id="${s.id}">
      </div>`;
    }
    if(!s.url) return '';
    return `<a class="hs-item" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.label)}">${ic}</a>`;
  }).join('');
}

function renderHeaderInner(state, ctx){
  const editBtn = ctx.canEdit ? `<button type="button" class="edit-toggle" data-action="toggle-edit">${ctx.editing ? ICONS.check+' Done' : ICONS.pencil+' Edit'}</button>` : '';
  const saveBadge = ctx.editing ? `<span class="save-badge" data-save-badge>${esc(ctx.saveStatus||'')}</span>` : '';
  return `
    <div class="brand-row">
      <span class="brand-name">${esc(state.name)||'Your Name'}</span>
      <nav class="site-nav">
        <a href="#home">Home</a><a href="#about">About</a><a href="#projects">Projects</a><a href="#files">Files</a><a href="#contact">Contact</a><a href="#socials">Socials</a>
      </nav>
      <div class="header-actions">${saveBadge}${editBtn}</div>
    </div>
    <div class="social-strip">${renderHeaderSocials(state,ctx)}${ctx.editing?`<button type="button" class="icon-btn" data-action="add-social" title="Add social link">${ICONS.plus}</button>`:''}</div>
  `;
}

function renderHero(state, ctx){
  let avatarBlock;
  if(ctx.editing){
    const inner = state.avatar ? `<img src="${esc(state.avatar.url)}" alt="">` : `<div class="avatar-placeholder">${ICONS.camera}</div>`;
    avatarBlock = `<label class="avatar-frame editable" title="Upload photo">
      ${inner}
      <span class="avatar-upload-hint">${ICONS.upload} Change photo</span>
      <input type="file" hidden accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" data-action="upload-avatar">
    </label>`;
  } else {
    const inner = state.avatar ? `<img src="${esc(state.avatar.url)}" alt="${esc(state.name)}">` : `<div class="avatar-placeholder">${ICONS.camera}</div>`;
    avatarBlock = `<div class="avatar-frame">${inner}</div>`;
  }
  const copyBlock = ctx.editing
    ? `<input type="text" class="field-input display" placeholder="Your name" value="${esc(state.name)}" data-field="name">
       <input type="text" class="field-input" placeholder="Role or tagline" value="${esc(state.role)}" data-field="role">
       <textarea class="field-textarea" rows="4" placeholder="Short introduction" data-field="heroBlurb">${esc(state.heroBlurb)}</textarea>`
    : `<h1 class="hero-name">${esc(state.name)||'Your Name'}</h1>
       <h2 class="hero-role">${esc(state.role)}</h2>
       <p class="hero-blurb">${esc(state.heroBlurb).replace(/\n/g,'<br>')}</p>`;
  return `<section id="home" class="section hero">
    ${avatarBlock}
    <div class="hero-copy">${copyBlock}</div>
  </section>`;
}

function renderAboutSection(state, ctx){
  if(ctx.editing){
    return `<section id="about" class="section">
      <h2 class="section-heading">About</h2>
      <textarea class="field-textarea large" rows="7" placeholder="Your bio" data-field="about">${esc(state.about)}</textarea>
    </section>`;
  }
  const paras = String(state.about||'').split(/\n\s*\n/).filter(p=>p.trim()).map(p=>`<p>${esc(p).replace(/\n/g,'<br>')}</p>`).join('');
  return `<section id="about" class="section">
    <h2 class="section-heading">About</h2>
    <div class="about-copy">${paras || '<p class="empty-note">Nothing here yet.</p>'}</div>
  </section>`;
}

function renderCategoryBlock(cat, ctx){
  const idx = ctx.sliderIndex[cat.id] || 0;
  const photos = cat.photos || [];
  const total = photos.length;
  const safeIdx = total ? Math.min(idx, total-1) : 0;
  const current = photos[safeIdx];

  const headingBlock = ctx.editing
    ? `<input type="text" class="field-input category-heading-input" value="${esc(cat.label)}" data-field="category-label" data-id="${cat.id}">`
    : `<h3 class="category-heading">${esc(cat.label)}</h3>`;

  const frameInner = current
    ? `<img src="${esc(current.image.url)}" alt="${esc(current.caption)}">`
    : `<div class="slider-empty">${ctx.editing ? 'No photos yet — add one below.' : 'No photos yet.'}</div>`;

  const nav = total>1 ? `
    <button type="button" class="slider-nav prev" data-action="slide-prev" data-cat="${cat.id}" aria-label="Previous photo">${ICONS.chevL}</button>
    <button type="button" class="slider-nav next" data-action="slide-next" data-cat="${cat.id}" aria-label="Next photo">${ICONS.chevR}</button>
    <span class="slider-count">${safeIdx+1} / ${total}</span>` : '';

  let controls = '';
  let caption = '';
  if(ctx.editing){
    const confirming = current && ctx.pendingDelete === current.id;
    const removeBtn = current ? (confirming
      ? `<span class="inline-confirm"><button type="button" class="btn-outline danger small" data-action="remove-photo" data-id="${current.id}">Confirm remove</button><button type="button" class="btn-outline small" data-action="cancel-delete">Cancel</button></span>`
      : `<button type="button" class="btn-outline danger small" data-action="remove-photo" data-id="${current.id}">${ICONS.trash} Remove photo</button>`) : '';
    controls = `<div class="slider-controls">
      <label class="btn-outline">${ICONS.upload} Add photo<input type="file" hidden accept="image/png,image/jpeg,image/webp,image/gif" data-action="upload-category-photo" data-cat="${cat.id}"></label>
      ${removeBtn}
    </div>`;
    if(current){
      caption = `<input type="text" class="field-input slider-caption-input" placeholder="Caption (optional)" value="${esc(current.caption)}" data-field="photo-caption" data-id="${current.id}">`;
    }
  } else if(current && current.caption){
    caption = `<p class="slider-caption">${esc(current.caption)}</p>`;
  }

  return `<div class="category-block">
    <div class="category-heading-row">${headingBlock}</div>
    <div class="slider">
      <div class="slider-frame">${frameInner}${nav}</div>
      ${caption}
      ${controls}
    </div>
  </div>`;
}

function renderProjectsSection(state, ctx){
  const blocks = (state.categories||[]).map(cat=>renderCategoryBlock(cat,ctx)).join('');
  return `<section id="projects" class="section">
    <h2 class="section-heading">Projects</h2>
    ${blocks}
  </section>`;
}

function renderFileRow(f, ctx){
  const meta = [f.sizeBytes!=null?formatBytes(f.sizeBytes):'', formatDate(f.uploadedAt)].filter(Boolean).join(' · ');
  const downloadBtn = `<a class="btn-outline file-download" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${ICONS.download} Download</a>`;
  if(ctx.editing){
    const confirming = ctx.pendingDelete === f.id;
    const delBtn = confirming
      ? `<span class="inline-confirm"><button type="button" class="btn-outline danger small" data-action="remove-file" data-id="${f.id}">Confirm</button><button type="button" class="btn-outline small" data-action="cancel-delete">Cancel</button></span>`
      : `<button type="button" class="icon-btn danger" data-action="remove-file" data-id="${f.id}" title="Remove">${ICONS.trash}</button>`;
    return `<div class="file-row">
      <span class="file-icon">${ICONS.file}</span>
      <div class="file-main">
        <span class="file-name">${esc(f.name)}</span>
        <input type="text" class="field-input file-desc-input" placeholder="Short description (optional)" value="${esc(f.description)}" data-field="file-desc" data-id="${f.id}">
      </div>
      <span class="file-meta">${esc(meta)}</span>
      ${downloadBtn}
      ${delBtn}
    </div>`;
  }
  return `<div class="file-row">
    <span class="file-icon">${ICONS.file}</span>
    <div class="file-main">
      <span class="file-name">${esc(f.name)}</span>
      ${f.description?`<p class="file-desc">${esc(f.description)}</p>`:''}
    </div>
    <span class="file-meta">${esc(meta)}</span>
    ${downloadBtn}
  </div>`;
}

function renderFilesSection(state, ctx){
  const rows = state.files.map(f=>renderFileRow(f,ctx)).join('');
  const empty = state.files.length===0 ? `<p class="empty-note">${ctx.editing?'No files yet — upload a resume, write-up, or source file below.':'No files yet.'}</p>` : '';
  const uploadRow = ctx.editing ? `<label class="file-row upload-row">
    <span class="file-icon">${ICONS.upload}</span>
    <span class="file-main"><span class="file-name">Upload a file</span><p class="file-desc">PDF, Markdown, text, JSON, CSV, CSS, JS, or common source files — up to 20 MB</p></span>
    <input type="file" hidden accept=".pdf,.txt,.md,.markdown,.json,.csv,.css,.js,.mjs,.jsx,.ts,.tsx,.py,.java,.c,.cpp,.h,.go,.rb,.php,.sh,.yml,.yaml,.xml,.html,.htm,.sql,.rs,.swift,.kt" data-action="upload-file">
  </label>` : '';
  return `<section id="files" class="section">
    <h2 class="section-heading">Files</h2>
    <div class="file-list">${rows}</div>
    ${empty}
    ${uploadRow}
  </section>`;
}

function renderContactRow(icon, label, value, href, field){
  const valueBlock = href
    ? `<a class="contact-value" href="${esc(href)}">${esc(value)}</a>`
    : `<span class="contact-value">${esc(value)}</span>`;
  return `<div class="contact-row">
    <span class="contact-icon">${icon}</span>
    <div class="contact-main">
      <span class="contact-label">${esc(label)}</span>
      ${valueBlock}
    </div>
    <button type="button" class="btn-outline small" data-action="copy-contact" data-field="${field}" title="Copy ${esc(label)}">${ICONS.copy} Copy</button>
  </div>`;
}

function renderContactSection(state, ctx){
  const c = state.contact || {};
  if(ctx.editing){
    return `<section id="contact" class="section">
      <h2 class="section-heading">Contact</h2>
      <div class="contact-edit">
        <span class="contact-field-label">Email</span>
        <input type="text" class="field-input" placeholder="you@example.com" value="${esc(c.email)}" data-field="contact-email">
        <span class="contact-field-label">Phone</span>
        <input type="text" class="field-input" placeholder="(555) 555-5555" value="${esc(c.phone)}" data-field="contact-phone">
        <span class="contact-field-label">Location</span>
        <input type="text" class="field-input" placeholder="City, State" value="${esc(c.location)}" data-field="contact-location">
        <span class="contact-field-label">Note</span>
        <textarea class="field-textarea" rows="3" placeholder="e.g. Open to freelance work and collaborations." data-field="contact-note">${esc(c.note)}</textarea>
        <span class="contact-field-label">Social handles</span>
        ${(c.handles||[]).map(h=>{
          const confirming = ctx.pendingDelete === h.id;
          const delBtn = confirming
            ? `<span class="inline-confirm"><button type="button" class="btn-outline danger small" data-action="remove-contact-handle" data-id="${h.id}">Confirm</button><button type="button" class="btn-outline small" data-action="cancel-delete">Cancel</button></span>`
            : `<button type="button" class="icon-btn danger" data-action="remove-contact-handle" data-id="${h.id}" title="Remove">${ICONS.trash}</button>`;
          return `<div class="contact-handle-edit-row">
            <input type="text" class="field-input" placeholder="Platform (e.g. Instagram)" value="${esc(h.label)}" data-field="contact-handle-label" data-id="${h.id}">
            <input type="text" class="field-input" placeholder="@handle" value="${esc(h.value)}" data-field="contact-handle-value" data-id="${h.id}">
            ${delBtn}
          </div>`;
        }).join('')}
        <button type="button" class="btn-outline" data-action="add-contact-handle">${ICONS.plus} Add handle</button>
      </div>
    </section>`;
  }
  const rows = [];
  if(c.email) rows.push(renderContactRow(ICONS.mail, 'Email', c.email, 'mailto:'+c.email, 'email'));
  if(c.phone) rows.push(renderContactRow(ICONS.phone, 'Phone', c.phone, 'tel:'+c.phone.replace(/[^\d+]/g,''), 'phone'));
  if(c.location) rows.push(renderContactRow(ICONS.pin, 'Location', c.location, null, 'location'));
  (c.handles||[]).forEach(h=>{ if(h.value) rows.push(renderContactRow(ICONS.link, h.label||'Handle', h.value, null, 'handle:'+h.id)); });
  const note = c.note ? `<p class="contact-note">${esc(c.note).replace(/\n/g,'<br>')}</p>` : '';
  const empty = rows.length===0 ? `<p class="empty-note">Contact details will appear here once added.</p>` : '';
  return `<section id="contact" class="section">
    <h2 class="section-heading">Contact</h2>
    ${note}
    <div class="contact-list">${rows.join('')}</div>
    ${empty}
  </section>`;
}

function renderSocialsSection(state, ctx){
  const cards = state.socials.map(s=>{
    const ic = ICONS[SOCIAL_ICON[s.key]] || ICONS.link;
    if(ctx.editing){
      const confirming = ctx.pendingDelete === s.id;
      const delBtn = confirming
        ? `<span class="inline-confirm"><button type="button" class="btn-outline danger small" data-action="remove-social" data-id="${s.id}">Confirm</button><button type="button" class="btn-outline small" data-action="cancel-delete">Cancel</button></span>`
        : `<button type="button" class="icon-btn danger" data-action="remove-social" data-id="${s.id}" title="Remove">${ICONS.trash}</button>`;
      const labelField = s.key==='custom'
        ? `<input type="text" class="field-input" placeholder="Label" value="${esc(s.label)}" data-field="social-label" data-id="${s.id}">`
        : `<span>${esc(s.label)}</span>`;
      return `<div class="social-card editing">
        <span>${ic}</span>${labelField}
        <input type="text" class="field-input" placeholder="https://..." value="${esc(s.url)}" data-field="social-url" data-id="${s.id}">
        ${delBtn}
      </div>`;
    }
    if(!s.url) return '';
    return `<a class="social-card" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"><span>${ic}</span><span>${esc(s.label)}</span></a>`;
  }).join('');
  const visibleCount = state.socials.filter(s=>ctx.editing || s.url).length;
  const empty = !ctx.editing && visibleCount===0 ? `<p class="empty-note">Social links will appear here once added.</p>` : '';
  const addBtn = ctx.editing ? `<button type="button" class="btn-outline" data-action="add-social" style="margin-top:14px;">${ICONS.plus} Add link</button>` : '';
  return `<section id="socials" class="section">
    <h2 class="section-heading">Socials</h2>
    <div class="social-grid">${cards}</div>
    ${empty}
    ${addBtn}
  </section>`;
}

function renderApp(state, ctx){
  return `
    <header class="site-header"><div class="shell">${renderHeaderInner(state,ctx)}</div></header>
    <main class="shell">
      ${renderHero(state,ctx)}
      <hr class="divider">
      ${renderAboutSection(state,ctx)}
      <hr class="divider">
      ${renderProjectsSection(state,ctx)}
      <hr class="divider">
      ${renderFilesSection(state,ctx)}
      <hr class="divider">
      ${renderContactSection(state,ctx)}
      <hr class="divider">
      ${renderSocialsSection(state,ctx)}
    </main>
    <footer class="site-footer"><div class="shell">${esc(state.name)||'Portfolio'}${state.updatedAt?(' · updated '+formatDate(state.updatedAt)):''}</div></footer>
  `;
}

/* ---------- runtime ---------- */

let STATE, editing=false, canEdit=false, pendingDelete=null, saveStatus='';
let sliderIndex = {};
let artifactCap=null, assetsCap=null, userCap=null;
let publishTimer=null;
let RAW_SCRIPT_SOURCE='', PAGE_CSS='';
let appEl;

function render(){
  appEl.innerHTML = renderApp(STATE, {
    editing: editing && canEdit, canEdit, saveStatus, pendingDelete, sliderIndex
  });
}
function updateSaveBadge(){ const el=document.querySelector('[data-save-badge]'); if(el) el.textContent = saveStatus; }
function flash(msg){
  let t = document.getElementById('toast');
  if(!t){ t=document.createElement('div'); t.id='toast'; t.className='toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(flash._t);
  flash._t = setTimeout(()=>t.classList.remove('show'), 3200);
}

function findPhoto(id){
  for(const c of STATE.categories){
    const p = c.photos.find(x=>x.id===id);
    if(p) return {cat:c, photo:p};
  }
  return null;
}

function commitField(field, id, val){
  const findS = ()=> STATE.socials.find(x=>x.id===id);
  const findC = ()=> STATE.categories.find(x=>x.id===id);
  const findF = ()=> STATE.files.find(x=>x.id===id);
  switch(field){
    case 'name': STATE.name = val; break;
    case 'role': STATE.role = val; break;
    case 'heroBlurb': STATE.heroBlurb = val; break;
    case 'about': STATE.about = val; break;
    case 'social-url': { const s=findS(); if(s) s.url = val.trim(); break; }
    case 'social-label': { const s=findS(); if(s) s.label = val; break; }
    case 'category-label': { const c=findC(); if(c) c.label = val; break; }
    case 'photo-caption': { const hit=findPhoto(id); if(hit) hit.photo.caption = val; break; }
    case 'file-desc': { const f=findF(); if(f) f.description = val; break; }
    case 'contact-email': STATE.contact.email = val.trim(); break;
    case 'contact-phone': STATE.contact.phone = val.trim(); break;
    case 'contact-location': STATE.contact.location = val; break;
    case 'contact-note': STATE.contact.note = val; break;
    case 'contact-handle-label': { const h=(STATE.contact.handles||[]).find(x=>x.id===id); if(h) h.label = val; break; }
    case 'contact-handle-value': { const h=(STATE.contact.handles||[]).find(x=>x.id===id); if(h) h.value = val; break; }
  }
}

function onFieldInput(e){
  const el = e.target;
  const field = el.dataset.field;
  if(!field) return;
  commitField(field, el.dataset.id, el.value);
  if(field==='name'){
    const bn = document.querySelector('.brand-name');
    if(bn) bn.textContent = STATE.name || 'Your Name';
  }
}
function onFieldCommit(e){
  const el = e.target;
  if(!el.dataset || !el.dataset.field) return;
  schedulePublish();
}

function onClick(e){
  const btn = e.target.closest('[data-action]');
  if(!btn) return;
  const action = btn.dataset.action;
  const id = btn.dataset.id;
  const catId = btn.dataset.cat;
  switch(action){
    case 'toggle-edit':
      editing = !editing; render(); break;
    case 'add-social':
      STATE.socials.push({id:genId(), key:'custom', label:'Link', url:''});
      render(); schedulePublish(); break;
    case 'remove-social':
      if(pendingDelete===id){ STATE.socials = STATE.socials.filter(s=>s.id!==id); pendingDelete=null; schedulePublish(); }
      else { pendingDelete = id; }
      render(); break;
    case 'remove-file':
      if(pendingDelete===id){ STATE.files = STATE.files.filter(f=>f.id!==id); pendingDelete=null; schedulePublish(); }
      else { pendingDelete = id; }
      render(); break;
    case 'remove-photo':
      if(pendingDelete===id){
        const hit = findPhoto(id);
        if(hit){ hit.cat.photos = hit.cat.photos.filter(p=>p.id!==id); sliderIndex[hit.cat.id] = Math.max(0, (sliderIndex[hit.cat.id]||0)-1); }
        pendingDelete=null; schedulePublish();
      } else { pendingDelete = id; }
      render(); break;
    case 'cancel-delete':
      pendingDelete = null; render(); break;
    case 'slide-prev': {
      const cat = STATE.categories.find(c=>c.id===catId);
      const total = cat ? cat.photos.length : 0;
      const cur = sliderIndex[catId] || 0;
      sliderIndex[catId] = total ? (cur-1+total)%total : 0;
      render(); break;
    }
    case 'slide-next': {
      const cat = STATE.categories.find(c=>c.id===catId);
      const total = cat ? cat.photos.length : 0;
      const cur = sliderIndex[catId] || 0;
      sliderIndex[catId] = total ? (cur+1)%total : 0;
      render(); break;
    }
    case 'copy-contact': {
      const field = btn.dataset.field;
      const c = STATE.contact || {};
      let val = '';
      if(field==='email') val = c.email;
      else if(field==='phone') val = c.phone;
      else if(field==='location') val = c.location;
      else if(field && field.indexOf('handle:')===0){
        const hid = field.slice(7);
        const h = (c.handles||[]).find(x=>x.id===hid);
        val = h ? h.value : '';
      }
      if(val) copyToClipboard(val);
      break;
    }
    case 'add-contact-handle':
      STATE.contact.handles = STATE.contact.handles || [];
      STATE.contact.handles.push({id:genId(), label:'', value:''});
      render(); schedulePublish(); break;
    case 'remove-contact-handle':
      if(pendingDelete===id){ STATE.contact.handles = (STATE.contact.handles||[]).filter(h=>h.id!==id); pendingDelete=null; schedulePublish(); }
      else { pendingDelete = id; }
      render(); break;
  }
}

function copyToClipboard(text){
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(()=>flash('Copied to clipboard')).catch(()=>fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}
function fallbackCopy(text){
  try{
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position='fixed'; ta.style.opacity='0'; ta.style.pointerEvents='none';
    document.body.appendChild(ta); ta.focus(); ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    flash('Copied to clipboard');
  }catch(e){
    flash('Could not copy — copy it manually.');
  }
}

async function onFileChange(e){
  const el = e.target;
  if(el.type!=='file') return;
  const action = el.dataset.action;
  const file = el.files && el.files[0];
  if(!file) return;
  if(!assetsCap){ flash('Uploads are not available right now.'); el.value=''; return; }
  if(action==='upload-avatar') await handleAvatarUpload(file);
  else if(action==='upload-category-photo') await handleCategoryPhotoUpload(el.dataset.cat, file);
  else if(action==='upload-file') await handleFileUpload(file);
  el.value='';
}

async function handleAvatarUpload(file){
  if(!/^image\//.test(file.type)){ flash('Please choose an image file.'); return; }
  if(file.size > 20*1024*1024){ flash('Image is larger than 20 MB.'); return; }
  try{
    const res = await assetsCap.upload(file);
    STATE.avatar = {id:res.id, url:res.url};
    render(); schedulePublish();
  }catch(err){ flash(uploadErrorMessage(err)); }
}

async function handleCategoryPhotoUpload(catId, file){
  if(!/^image\//.test(file.type)){ flash('Please choose an image file.'); return; }
  if(file.size > 20*1024*1024){ flash('Image is larger than 20 MB.'); return; }
  try{
    const res = await assetsCap.upload(file);
    const cat = STATE.categories.find(c=>c.id===catId);
    if(cat){
      cat.photos.push({id:genId(), image:{id:res.id, url:res.url}, caption:''});
      sliderIndex[catId] = cat.photos.length-1;
    }
    render(); schedulePublish();
  }catch(err){ flash(uploadErrorMessage(err)); }
}

async function handleFileUpload(file){
  const type = resolveUploadType(file);
  if(!type){ flash("That file type isn't supported. Try PDF, Markdown, plain text, JSON, CSV, CSS or JS."); return; }
  if(file.size > 20*1024*1024){ flash('File is larger than 20 MB.'); return; }
  try{
    const res = await assetsCap.upload(file, {type});
    STATE.files.unshift({
      id:genId(), name:file.name, description:'', url:res.url, assetId:res.id,
      contentType:res.contentType, sizeBytes:res.sizeBytes, uploadedAt:new Date().toISOString()
    });
    render(); schedulePublish();
  }catch(err){ flash(uploadErrorMessage(err)); }
}

/* ---------- publish ---------- */

function buildDocument(state){
  const serialized = JSON.stringify(state);
  const newSrc = RAW_SCRIPT_SOURCE.replace(
    /\/\*STATE\*\/const EMBEDDED_STATE = [\s\S]*?;\/\*STATE_END\*\//,
    '/*STATE*/const EMBEDDED_STATE = ' + serialized + ';/*STATE_END*/'
  );
  const bodyHtml = `<title>${TITLE}</title>
<meta name="claude:search" content="${esc(buildSearchDescription(state))}">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="${FONTS_URL}">
<style id="page-style">${PAGE_CSS}</style>
<div id="app">${renderApp(state, {editing:false, canEdit:false, saveStatus:'', pendingDelete:null, sliderIndex:{}})}</div>
<script id="app-script">${newSrc}<\/script>`;
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><style>${RESET_CSS}</style></head><body>${bodyHtml}</body></html>`;
}

function stashUiState(){
  try{ sessionStorage.setItem('portfolio_ui', JSON.stringify({editing, scrollY: window.scrollY})); }catch(e){}
}
function restoreUiState(){
  try{
    const raw = sessionStorage.getItem('portfolio_ui');
    if(!raw) return;
    sessionStorage.removeItem('portfolio_ui');
    const data = JSON.parse(raw);
    if(data.editing) editing = true;
    if(typeof data.scrollY === 'number'){
      requestAnimationFrame(()=> window.scrollTo(0, data.scrollY));
    }
  }catch(e){}
}

async function doPublish(){
  if(!artifactCap) return;
  stashUiState();
  saveStatus = 'Saving…'; updateSaveBadge();
  STATE.updatedAt = new Date().toISOString();
  try{
    const html = buildDocument(STATE);
    await artifactCap.publish(html);
    saveStatus = 'Saved'; updateSaveBadge();
  }catch(err){
    const code = err && err.code;
    if(code === 'conflict'){
      saveStatus=''; updateSaveBadge();
    } else if(code === 'not_writer' || code === 'not_granted'){
      canEdit=false; editing=false; saveStatus=''; render();
    } else {
      saveStatus = 'Could not save'; updateSaveBadge();
      flash('Changes could not be saved. Check your connection and try again.');
    }
  }
}
function schedulePublish(){
  clearTimeout(publishTimer);
  publishTimer = setTimeout(doPublish, 900);
}

/* ---------- boot ---------- */

function bootApp(initialState){
  STATE = initialState || EMBEDDED_STATE;
  STATE.socials = STATE.socials || [];
  STATE.categories = STATE.categories || [];
  STATE.files = STATE.files || [];
  STATE.contact = STATE.contact || {email:'',phone:'',location:'',note:''};
  STATE.contact.handles = STATE.contact.handles || [];
  restoreUiState();
  appEl = document.getElementById('app');
  render();
  appEl.addEventListener('click', onClick);
  appEl.addEventListener('input', onFieldInput);
  appEl.addEventListener('focusout', onFieldCommit);
  appEl.addEventListener('change', onFileChange);

  const styleEl = document.getElementById('page-style');
  if(styleEl) PAGE_CSS = styleEl.textContent;
  const scriptEl = document.getElementById('app-script');
  if(scriptEl) RAW_SCRIPT_SOURCE = scriptEl.textContent;

  bootstrapCapabilities();
}

async function bootstrapCapabilities(){
  if(!window.claude || !window.claude.use) return;
  try{
    userCap = await window.claude.use('user');
    if(userCap){
      canEdit = await userCap.canEdit();
      if(canEdit) render();
    }
  }catch(e){}
  try{ artifactCap = await window.claude.use('artifact'); }catch(e){}
  try{ assetsCap = await window.claude.use('assets'); }catch(e){}
}

(function boot(){
  const starter = (data) => bootApp(data && data.state ? data.state : null);
  if(window.claude && window.claude.hot){
    if(window.claude.hot.snapshot){ window.claude.hot.snapshot(()=>({state: STATE})); }
    if(window.claude.hot.ready){ window.claude.hot.ready(starter); }
    else { starter(window.claude.hot.data); }
  } else {
    starter(null);
  }
})();
