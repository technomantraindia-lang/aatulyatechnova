/**
 * ============================================================================
 * AATULYA TECHNOVA — LIVE CONTENT MANAGEMENT & EDITOR (CMS)
 * ============================================================================
 * Enables real-time editing of Brand, Hero, Capabilities, Material Grades,
 * Surface Treatments, Component Gallery, Industries, and Quality sections.
 * Changes persist in localStorage and can be exported as site-data.js or JSON.
 * ============================================================================
 */
(function () {
  const STORAGE_KEY = 'aatulya_cms_data_v1';

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadSiteData() {
    const defaults = deepClone(window.AATULYA_DEFAULT_DATA || {});
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const saved = JSON.parse(raw);
      return Object.assign({}, defaults, saved);
    } catch (e) {
      console.warn('CMS: Could not parse saved data, using defaults.', e);
      return defaults;
    }
  }

  let siteData = loadSiteData();
  let activeTab = 'brand';
  let activeCapKey = 'cnc';
  let activeMatMode = 'machining';
  let activeMatIndex = 0;
  let activeStIndex = 0;
  let inlineMode = false;

  function saveAndSync() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(siteData));
    } catch (e) {
      console.warn('CMS: Unable to persist to localStorage.', e);
    }
    if (typeof window.renderFullSiteFromData === 'function') {
      window.renderFullSiteFromData(siteData);
    }
    updateSaveIndicator('Saved locally');
  }

  function updateSaveIndicator(msg) {
    const el = document.getElementById('cms-save-status');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('opacity-0');
    clearTimeout(window.__cmsStatusTimer);
    window.__cmsStatusTimer = setTimeout(() => {
      el.textContent = 'Synced';
    }, 2000);
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --------------------------------------------------------------------------
  // CMS DRAWER UI INJECTION
  // --------------------------------------------------------------------------
  function ensureDrawerExists() {
    if (document.getElementById('cms-drawer-root')) return;

    const root = document.createElement('div');
    root.id = 'cms-drawer-root';
    root.className = 'hidden fixed inset-0 z-[70] flex justify-end bg-brand-navy/50 backdrop-blur-sm';
    root.innerHTML = `
      <div class="w-full max-w-3xl bg-white h-full shadow-2xl border-l-4 border-brand-cobalt flex flex-col">
        <!-- Drawer Header -->
        <div class="bg-brand-navy text-white px-5 py-4 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div>
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 bg-brand-cyan inline-block"></span>
              <span class="font-mono text-[10.5px] font-bold uppercase tracking-widest text-brand-cyan">Aatulya Technova // CMS</span>
              <span id="cms-save-status" class="font-mono text-[10px] bg-slate-800 text-emerald-300 px-2 py-0.5">Synced</span>
            </div>
            <h2 class="font-display text-2xl font-extrabold uppercase tracking-wide mt-0.5">Site Content &amp; Data Manager</h2>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" onclick="AatulyaCMS.toggleInlineEditMode()" id="cms-inline-btn" class="px-3 py-1.5 border border-slate-600 hover:border-brand-cyan font-mono text-[11px] uppercase text-slate-200 cursor-pointer">
              Highlight Sections
            </button>
            <button type="button" onclick="AatulyaCMS.closeDrawer()" class="px-3 py-1.5 bg-brand-orange hover:bg-red-600 text-white font-mono text-xs font-bold uppercase cursor-pointer">
              Close [X]
            </button>
          </div>
        </div>

        <!-- Tabs Bar -->
        <div id="cms-tabs-bar" class="bg-paper-slate border-b border-paper-line px-4 py-2 flex flex-wrap gap-1.5 shrink-0"></div>

        <!-- Editor Body -->
        <div id="cms-editor-body" class="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 workbench-scroll bg-white"></div>

        <!-- Drawer Footer -->
        <div class="bg-paper-slate border-t border-paper-line px-5 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <span class="font-mono text-[11px] text-slate-600">
            Edits preview live. Export <strong class="text-brand-navy">site-data.js</strong> to save permanently.
          </span>
          <div class="flex items-center gap-2">
            <button type="button" onclick="AatulyaCMS.downloadSiteDataJs()" class="px-4 py-2 bg-brand-cobalt hover:bg-brand-navy text-white font-mono text-xs font-bold uppercase cursor-pointer">
              Download site-data.js
            </button>
          </div>
        </div>
      </div>
    `;

    root.addEventListener('click', (e) => {
      if (e.target === root) closeDrawer();
    });
    document.body.appendChild(root);
  }

  function renderTabs() {
    const tabs = [
      { id: 'brand', label: 'Brand & Hero' },
      { id: 'capabilities', label: 'Capabilities' },
      { id: 'materials', label: 'Materials' },
      { id: 'treatments', label: 'Treatments' },
      { id: 'gallery', label: 'Gallery' },
      { id: 'industries', label: 'Industries & QA' },
      { id: 'export', label: 'Export / Reset' }
    ];

    const bar = document.getElementById('cms-tabs-bar');
    if (!bar) return;
    bar.innerHTML = tabs.map(t => `
      <button type="button" onclick="AatulyaCMS.switchTab('${t.id}')" class="px-3 py-1.5 font-mono text-[11px] font-bold uppercase border cursor-pointer transition-colors ${
        activeTab === t.id
          ? 'bg-brand-navy text-white border-brand-navy'
          : 'bg-white text-brand-navy border-paper-line hover:border-brand-cobalt'
      }">${t.label}</button>
    `).join('');
  }

  function renderEditorBody() {
    const body = document.getElementById('cms-editor-body');
    if (!body) return;

    if (activeTab === 'brand') {
      const m = siteData.siteMeta;
      const h = siteData.hero;
      body.innerHTML = `
        <div class="space-y-4">
          <h3 class="font-display text-xl font-bold text-brand-navy uppercase border-b border-paper-line pb-1">Company &amp; Contact Metadata</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            ${field('Company Name', 'siteMeta.companyName', m.companyName)}
            ${field('Tagline', 'siteMeta.tagline', m.tagline)}
            ${field('Sales Email', 'siteMeta.email', m.email)}
            ${field('Phone Number', 'siteMeta.phone', m.phone)}
            ${field('WhatsApp Number (digits)', 'siteMeta.whatsapp', m.whatsapp)}
            ${field('Website URL', 'siteMeta.website', m.website)}
            ${field('Utility Banner Text', 'siteMeta.utilityBanner', m.utilityBanner)}
            ${field('Utility Sub-label', 'siteMeta.utilitySub', m.utilitySub)}
          </div>
          ${textareaField('Footer Description', 'siteMeta.footerDescription', m.footerDescription)}
        </div>

        <div class="space-y-4 pt-4 border-t border-paper-line">
          <h3 class="font-display text-xl font-bold text-brand-navy uppercase border-b border-paper-line pb-1">Hero Banner &amp; CAD Callout</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            ${field('Top Badge', 'hero.badge', h.badge)}
            ${field('Headline Prefix', 'hero.headlinePrefix', h.headlinePrefix)}
            ${field('Headline Highlight (Blue)', 'hero.headlineHighlight', h.headlineHighlight)}
            ${field('Subheadline', 'hero.subheadline', h.subheadline)}
            ${field('Primary CTA Label', 'hero.primaryCta', h.primaryCta)}
            ${field('Secondary CTA Label', 'hero.secondaryCta', h.secondaryCta)}
            ${field('Supported CAD Formats', 'hero.cadFormats', h.cadFormats)}
            ${field('Hero Image URL', 'hero.image', h.image)}
          </div>
          ${textareaField('Hero Description', 'hero.description', h.description)}
        </div>

        <div class="space-y-3 pt-4 border-t border-paper-line">
          <h3 class="font-display text-xl font-bold text-brand-navy uppercase border-b border-paper-line pb-1">5-Column Machine Capacity Envelopes</h3>
          <div class="space-y-2.5">
            ${h.machineEnvelopes.map((env, i) => `
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 p-2.5 bg-paper-slate border border-paper-line text-xs">
                ${field('Label', `hero.machineEnvelopes.${i}.code`, env.code)}
                ${field('Capacity Value', `hero.machineEnvelopes.${i}.value`, env.value)}
                ${field('Sub-note', `hero.machineEnvelopes.${i}.sub`, env.sub)}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (activeTab === 'capabilities') {
      const keys = Object.keys(siteData.capabilities);
      const cap = siteData.capabilities[activeCapKey] || siteData.capabilities[keys[0]];
      body.innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap gap-2">
            ${keys.map(k => `
              <button type="button" onclick="AatulyaCMS.selectCap('${k}')" class="px-3 py-1.5 font-mono text-xs font-bold uppercase border cursor-pointer ${
                k === activeCapKey ? 'bg-brand-cobalt text-white border-brand-cobalt' : 'bg-paper-slate text-brand-navy border-paper-line'
              }">${esc(siteData.capabilities[k].navTitle)}</button>
            `).join('')}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            ${field('Tab Title', `capabilities.${activeCapKey}.navTitle`, cap.navTitle)}
            ${field('Tab Meta Tag', `capabilities.${activeCapKey}.navMeta`, cap.navMeta)}
            ${field('Datasheet Heading', `capabilities.${activeCapKey}.title`, cap.title)}
            ${field('Division Badge', `capabilities.${activeCapKey}.badge`, cap.badge)}
            ${field('Image URL', `capabilities.${activeCapKey}.image`, cap.image)}
            <div class="flex items-center gap-2 pt-5">
              <input type="checkbox" id="cms-partner-chk" ${cap.partnerNote ? 'checked' : ''} onchange="AatulyaCMS.setPath('capabilities.${activeCapKey}.partnerNote', this.checked)" class="w-4 h-4 accent-brand-orange cursor-pointer" />
              <label for="cms-partner-chk" class="font-mono text-xs font-bold uppercase text-brand-navy cursor-pointer">Show Partner-Supported Disclosure</label>
            </div>
          </div>
          ${textareaField('Summary Description', `capabilities.${activeCapKey}.summary`, cap.summary)}

          <div class="space-y-2 pt-2">
            <div class="flex items-center justify-between">
              <span class="font-mono text-xs font-bold uppercase text-brand-navy">Capacity Table Rows</span>
              <button type="button" onclick="AatulyaCMS.addCapRow()" class="px-2.5 py-1 bg-brand-navy text-white font-mono text-[10.5px] uppercase cursor-pointer">+ Add Row</button>
            </div>
            ${cap.rows.map((r, i) => `
              <div class="grid grid-cols-1 sm:grid-cols-12 gap-2 p-2.5 bg-paper-slate border border-paper-line items-end">
                <div class="sm:col-span-4">${field('Process', `capabilities.${activeCapKey}.rows.${i}.process`, r.process)}</div>
                <div class="sm:col-span-7">${field('Capacity / Scope', `capabilities.${activeCapKey}.rows.${i}.capacity`, r.capacity)}</div>
                <div class="sm:col-span-1">
                  <button type="button" onclick="AatulyaCMS.removeCapRow(${i})" class="w-full py-2 bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200 font-mono text-[10px] font-bold cursor-pointer">DEL</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (activeTab === 'materials') {
      const fams = siteData.materials[activeMatMode] || [];
      if (activeMatIndex >= fams.length) activeMatIndex = 0;
      const fam = fams[activeMatIndex];

      body.innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-paper-line pb-3">
            <div class="inline-flex border border-brand-navy">
              <button type="button" onclick="AatulyaCMS.setMatMode('machining')" class="px-3 py-1.5 font-mono text-xs font-bold uppercase cursor-pointer ${activeMatMode === 'machining' ? 'bg-brand-navy text-white' : 'bg-white text-brand-navy'}">CNC Machining</button>
              <button type="button" onclick="AatulyaCMS.setMatMode('fabrication')" class="px-3 py-1.5 font-mono text-xs font-bold uppercase cursor-pointer ${activeMatMode === 'fabrication' ? 'bg-brand-navy text-white' : 'bg-white text-brand-navy'}">Sheet Metal Fab</button>
            </div>
            <select onchange="AatulyaCMS.setMatIndex(this.value)" class="px-3 py-1.5 border border-paper-line bg-paper-slate font-mono text-xs font-bold text-brand-navy">
              ${fams.map((f, idx) => `<option value="${idx}" ${idx === activeMatIndex ? 'selected' : ''}>${esc(f.code)}. ${esc(f.title)}</option>`).join('')}
            </select>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            ${field('Family Title', `materials.${activeMatMode}.${activeMatIndex}.title`, fam.title)}
            ${field('Standards', `materials.${activeMatMode}.${activeMatIndex}.standards`, fam.standards)}
            ${field('Supply Forms', `materials.${activeMatMode}.${activeMatIndex}.forms`, fam.forms)}
            ${field('Compatible Treatments', `materials.${activeMatMode}.${activeMatIndex}.treatments`, fam.treatments)}
          </div>
          ${textareaField('Machinability / Process Note', `materials.${activeMatMode}.${activeMatIndex}.notes`, fam.notes)}

          <div class="space-y-2 pt-2 border-t border-paper-line">
            <div class="font-mono text-xs font-bold uppercase text-brand-navy">Grades in ${esc(fam.title)} (${fam.grades.length})</div>
            <div class="flex flex-wrap gap-1.5">
              ${fam.grades.map((g, gi) => `
                <span class="inline-flex items-center gap-1.5 bg-paper-slate border border-paper-line px-2.5 py-1 font-mono text-xs text-brand-navy">
                  <span>${esc(g)}</span>
                  <button type="button" onclick="AatulyaCMS.removeGrade(${gi})" class="text-red-600 hover:text-red-800 font-bold cursor-pointer" title="Remove grade">&times;</button>
                </span>
              `).join('')}
            </div>
            <div class="flex gap-2 pt-2">
              <input type="text" id="cms-new-grade-input" placeholder="Add new grade (e.g., SS 317L or EN41B)..." class="flex-1 px-3 py-2 bg-paper-slate border border-paper-line font-mono text-xs focus:outline-none focus:border-brand-cobalt" />
              <button type="button" onclick="AatulyaCMS.addGrade()" class="px-4 py-2 bg-brand-cobalt hover:bg-brand-navy text-white font-mono text-xs font-bold uppercase cursor-pointer">+ Add Grade</button>
            </div>
          </div>
        </div>
      `;
    } else if (activeTab === 'treatments') {
      const list = siteData.surfaceTreatments || [];
      if (activeStIndex >= list.length) activeStIndex = 0;
      const st = list[activeStIndex];

      body.innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <label class="font-mono text-xs font-bold uppercase text-brand-navy">Select Treatment Category:</label>
            <select onchange="AatulyaCMS.setStIndex(this.value)" class="px-3 py-1.5 border border-paper-line bg-paper-slate font-mono text-xs font-bold text-brand-navy">
              ${list.map((item, idx) => `<option value="${idx}" ${idx === activeStIndex ? 'selected' : ''}>${esc(item.code)} — ${esc(item.category)}</option>`).join('')}
            </select>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            ${field('Category Title', `surfaceTreatments.${activeStIndex}.category`, st.category)}
            ${field('Substrate Tag', `surfaceTreatments.${activeStIndex}.tag`, st.tag)}
          </div>
          ${textareaField('Applicability / Caution Note', `surfaceTreatments.${activeStIndex}.note`, st.note)}

          <div class="space-y-2 pt-2 border-t border-paper-line">
            <div class="font-mono text-xs font-bold uppercase text-brand-navy">Processes (${st.processes.length})</div>
            <div class="flex flex-wrap gap-1.5">
              ${st.processes.map((p, pi) => `
                <span class="inline-flex items-center gap-1.5 bg-paper-slate border border-paper-line px-2.5 py-1 font-mono text-xs text-brand-navy">
                  <span>${esc(p)}</span>
                  <button type="button" onclick="AatulyaCMS.removeStProcess(${pi})" class="text-red-600 hover:text-red-800 font-bold cursor-pointer">&times;</button>
                </span>
              `).join('')}
            </div>
            <div class="flex gap-2 pt-2">
              <input type="text" id="cms-new-st-input" placeholder="Add treatment process..." class="flex-1 px-3 py-2 bg-paper-slate border border-paper-line font-mono text-xs focus:outline-none focus:border-brand-cobalt" />
              <button type="button" onclick="AatulyaCMS.addStProcess()" class="px-4 py-2 bg-brand-cobalt hover:bg-brand-navy text-white font-mono text-xs font-bold uppercase cursor-pointer">+ Add Process</button>
            </div>
          </div>
        </div>
      `;
    } else if (activeTab === 'gallery') {
      const items = siteData.gallery || [];
      body.innerHTML = `
        <div class="space-y-4">
          <div class="flex items-center justify-between border-b border-paper-line pb-2">
            <h3 class="font-display text-xl font-bold text-brand-navy uppercase">Component Portfolio (${items.length} Items)</h3>
            <button type="button" onclick="AatulyaCMS.addGalleryItem()" class="px-3 py-1.5 bg-brand-cobalt hover:bg-brand-navy text-white font-mono text-xs font-bold uppercase cursor-pointer">+ Add Component</button>
          </div>
          <div class="space-y-4">
            ${items.map((item, i) => `
              <div class="p-4 border border-paper-line bg-paper-slate/50 space-y-3">
                <div class="flex items-center justify-between">
                  <span class="font-mono text-xs font-bold text-brand-cobalt">${esc(item.code)}</span>
                  <button type="button" onclick="AatulyaCMS.removeGalleryItem(${i})" class="px-2.5 py-1 bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200 font-mono text-[10px] font-bold uppercase cursor-pointer">Delete Item</button>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  ${field('Part Code', `gallery.${i}.code`, item.code)}
                  ${field('Component Title', `gallery.${i}.title`, item.title)}
                  ${field('Process Route', `gallery.${i}.process`, item.process)}
                  ${field('Material & Finish', `gallery.${i}.material`, item.material)}
                </div>
                ${field('Image URL', `gallery.${i}.image`, item.image)}
                ${textareaField('Technical Description', `gallery.${i}.desc`, item.desc)}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (activeTab === 'industries') {
      const ind = siteData.industries;
      const qa = siteData.quality;
      body.innerHTML = `
        <div class="space-y-5">
          <div>
            <h3 class="font-display text-xl font-bold text-brand-navy uppercase border-b border-paper-line pb-1 mb-3">Industries We Serve</h3>
            ${textareaField('Aerospace & Defence Policy Note', 'industries.policyNote', ind.policyNote)}
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
              ${ind.sectors.map((s, i) => `
                <div class="flex items-center gap-2 p-2 bg-paper-slate border border-paper-line">
                  <input type="text" value="${esc(s.name)}" oninput="AatulyaCMS.setPath('industries.sectors.${i}.name', this.value)" class="flex-1 px-2 py-1 bg-white border border-paper-line text-xs font-semibold text-brand-navy" />
                  <button type="button" onclick="AatulyaCMS.removeSector(${i})" class="px-2 py-1 text-red-600 hover:bg-red-50 font-mono text-xs font-bold cursor-pointer">&times;</button>
                </div>
              `).join('')}
            </div>
            <div class="flex gap-2 mt-3">
              <input type="text" id="cms-new-sector" placeholder="New industry sector name..." class="flex-1 px-3 py-2 bg-paper-slate border border-paper-line text-xs" />
              <button type="button" onclick="AatulyaCMS.addSector()" class="px-4 py-2 bg-brand-cobalt text-white font-mono text-xs font-bold uppercase cursor-pointer">+ Add Sector</button>
            </div>
          </div>

          <div class="pt-4 border-t border-paper-line space-y-3">
            <h3 class="font-display text-xl font-bold text-brand-navy uppercase border-b border-paper-line pb-1">Quality &amp; Inspection Pillars</h3>
            ${qa.map((q, i) => `
              <div class="p-3 bg-paper-slate border border-paper-line space-y-2">
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  ${field('Code', `quality.${i}.code`, q.code)}
                  <div class="sm:col-span-2">${field('Title', `quality.${i}.title`, q.title)}</div>
                </div>
                ${textareaField('Description', `quality.${i}.description`, q.description)}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (activeTab === 'export') {
      body.innerHTML = `
        <div class="space-y-6">
          <div class="p-5 bg-brand-tint border-l-4 border-brand-cobalt space-y-2">
            <h3 class="font-display text-xl font-bold text-brand-navy uppercase">Permanent Deployment &amp; Backup</h3>
            <p class="text-xs text-slate-700 leading-relaxed">
              Your edits are currently saved in this browser's local storage so you can preview them immediately. To publish your changes permanently to your server or repository, download the updated <strong>site-data.js</strong> file and replace the existing one in your website folder.
            </p>
            <div class="pt-2 flex flex-wrap gap-3">
              <button type="button" onclick="AatulyaCMS.downloadSiteDataJs()" class="px-5 py-2.5 bg-brand-cobalt hover:bg-brand-navy text-white font-mono text-xs font-bold uppercase cursor-pointer">
                Download site-data.js
              </button>
              <button type="button" onclick="AatulyaCMS.downloadJsonBackup()" class="px-5 py-2.5 bg-white hover:bg-paper-slate text-brand-navy border border-brand-navy font-mono text-xs font-bold uppercase cursor-pointer">
                Export JSON Backup
              </button>
            </div>
          </div>

          <div class="p-5 border border-paper-line space-y-3">
            <h4 class="font-display text-lg font-bold text-brand-navy uppercase">Import JSON Backup</h4>
            <input type="file" accept=".json" onchange="AatulyaCMS.importJsonBackup(this)" class="block w-full text-xs text-slate-700 file:mr-3 file:py-2 file:px-4 file:border-0 file:font-mono file:text-xs file:font-bold file:bg-brand-navy file:text-white cursor-pointer" />
          </div>

          <div class="p-5 border border-red-200 bg-red-50/60 space-y-3">
            <h4 class="font-display text-lg font-bold text-red-900 uppercase">Reset to Factory Defaults</h4>
            <p class="text-xs text-red-800">Clears all browser-saved customizations and restores the original <code>site-data.js</code> content.</p>
            <button type="button" onclick="AatulyaCMS.resetToDefaults()" class="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-bold uppercase cursor-pointer">
              Reset All Content
            </button>
          </div>
        </div>
      `;
    }
  }

  function field(label, path, value) {
    return `
      <div>
        <label class="block font-mono text-[10px] font-bold uppercase text-slate-500 mb-1">${esc(label)}</label>
        <input type="text" value="${esc(value)}" oninput="AatulyaCMS.setPath('${path}', this.value)" class="w-full px-2.5 py-1.5 bg-white border border-paper-line text-xs text-slate-900 focus:outline-none focus:border-brand-cobalt" />
      </div>
    `;
  }

  function textareaField(label, path, value) {
    return `
      <div>
        <label class="block font-mono text-[10px] font-bold uppercase text-slate-500 mb-1">${esc(label)}</label>
        <textarea rows="2" oninput="AatulyaCMS.setPath('${path}', this.value)" class="w-full px-2.5 py-1.5 bg-white border border-paper-line text-xs text-slate-900 focus:outline-none focus:border-brand-cobalt">${esc(value)}</textarea>
      </div>
    `;
  }

  function setByPath(obj, path, value) {
    const parts = path.split('.');
    let cur = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      const p = isNaN(parts[i]) ? parts[i] : Number(parts[i]);
      cur = cur[p];
      if (!cur) return;
    }
    const last = isNaN(parts[parts.length - 1]) ? parts[parts.length - 1] : Number(parts[parts.length - 1]);
    cur[last] = value;
  }

  function openDrawer(tab) {
    ensureDrawerExists();
    if (tab) activeTab = tab;
    renderTabs();
    renderEditorBody();
    document.getElementById('cms-drawer-root').classList.remove('hidden');
  }

  function closeDrawer() {
    const root = document.getElementById('cms-drawer-root');
    if (root) root.classList.add('hidden');
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // Expose Public CMS Controller
  window.AatulyaCMS = {
    getData: () => siteData,
    openDrawer,
    closeDrawer,
    switchTab: (t) => {
      activeTab = t;
      renderTabs();
      renderEditorBody();
    },
    setPath: (path, val) => {
      setByPath(siteData, path, val);
      saveAndSync();
    },
    selectCap: (k) => {
      activeCapKey = k;
      renderEditorBody();
    },
    addCapRow: () => {
      siteData.capabilities[activeCapKey].rows.push({
        process: 'New Process',
        capacity: 'Specify capacity / envelope'
      });
      saveAndSync();
      renderEditorBody();
    },
    removeCapRow: (idx) => {
      siteData.capabilities[activeCapKey].rows.splice(idx, 1);
      saveAndSync();
      renderEditorBody();
    },
    setMatMode: (m) => {
      activeMatMode = m;
      activeMatIndex = 0;
      renderEditorBody();
    },
    setMatIndex: (idx) => {
      activeMatIndex = Number(idx);
      renderEditorBody();
    },
    addGrade: () => {
      const inp = document.getElementById('cms-new-grade-input');
      const val = (inp?.value || '').trim();
      if (!val) return;
      siteData.materials[activeMatMode][activeMatIndex].grades.push(val);
      saveAndSync();
      renderEditorBody();
    },
    removeGrade: (gi) => {
      siteData.materials[activeMatMode][activeMatIndex].grades.splice(gi, 1);
      saveAndSync();
      renderEditorBody();
    },
    setStIndex: (idx) => {
      activeStIndex = Number(idx);
      renderEditorBody();
    },
    addStProcess: () => {
      const inp = document.getElementById('cms-new-st-input');
      const val = (inp?.value || '').trim();
      if (!val) return;
      siteData.surfaceTreatments[activeStIndex].processes.push(val);
      saveAndSync();
      renderEditorBody();
    },
    removeStProcess: (pi) => {
      siteData.surfaceTreatments[activeStIndex].processes.splice(pi, 1);
      saveAndSync();
      renderEditorBody();
    },
    addGalleryItem: () => {
      const nextNum = String(siteData.gallery.length + 1).padStart(2, '0');
      siteData.gallery.push({
        code: `AT-COMP-${nextNum}`,
        title: 'New Precision Component',
        process: 'CNC Machining',
        material: 'EN24 / SS 316L',
        image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=700&q=80',
        desc: 'Custom manufactured component per customer CAD drawing and inspection requirements.'
      });
      saveAndSync();
      renderEditorBody();
    },
    removeGalleryItem: (i) => {
      siteData.gallery.splice(i, 1);
      saveAndSync();
      renderEditorBody();
    },
    addSector: () => {
      const inp = document.getElementById('cms-new-sector');
      const val = (inp?.value || '').trim();
      if (!val) return;
      const nextNum = String(siteData.industries.sectors.length + 1).padStart(2, '0');
      siteData.industries.sectors.push({ code: `SEC // ${nextNum}`, name: val, qualified: false });
      saveAndSync();
      renderEditorBody();
    },
    removeSector: (i) => {
      siteData.industries.sectors.splice(i, 1);
      saveAndSync();
      renderEditorBody();
    },
    toggleInlineEditMode: () => {
      inlineMode = !inlineMode;
      document.body.classList.toggle('cms-inline-active', inlineMode);
      const btn = document.getElementById('cms-inline-btn');
      if (btn) btn.textContent = inlineMode ? 'Hide Highlights' : 'Highlight Sections';
    },
    downloadSiteDataJs: () => {
      const content =
        '/**\n * AATULYA TECHNOVA — CENTRALIZED EDITABLE SITE DATA\n */\n' +
        'window.AATULYA_DEFAULT_DATA = ' +
        JSON.stringify(siteData, null, 2) +
        ';\n';
      downloadFile('site-data.js', content, 'application/javascript');
    },
    downloadJsonBackup: () => {
      downloadFile('aatulya-site-backup.json', JSON.stringify(siteData, null, 2), 'application/json');
    },
    importJsonBackup: (input) => {
      const file = input.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          siteData = Object.assign({}, deepClone(window.AATULYA_DEFAULT_DATA), parsed);
          saveAndSync();
          renderEditorBody();
          updateSaveIndicator('Backup Imported');
        } catch (err) {
          alert('Invalid JSON backup file.');
        }
      };
      reader.readAsText(file);
    },
    resetToDefaults: () => {
      localStorage.removeItem(STORAGE_KEY);
      siteData = deepClone(window.AATULYA_DEFAULT_DATA);
      saveAndSync();
      renderEditorBody();
      updateSaveIndicator('Reset to defaults');
    }
  };

  // Keyboard shortcut Ctrl+Shift+E & URL ?edit=1 support
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') {
      e.preventDefault();
      openDrawer();
    }
    if (e.key === 'Escape') {
      closeDrawer();
      if (typeof window.closeComponentModal === 'function') {
        window.closeComponentModal();
      }
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    if (new URLSearchParams(window.location.search).get('edit') === '1') {
      openDrawer();
    }
  });
})();
