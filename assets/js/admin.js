(function(){
  'use strict';

  const STORAGE_KEY = 'mwp_site_config_de_v1';
  const SESSION_KEY = 'mwp_admin_session_de_v1';
  const PASSWORD = 'mwp2026';

  const SECTIONS = [
    {key:'hero', title:'Hero'},
    {key:'about', title:'Studio-Ansatz'},
    {key:'services', title:'Leistungen'},
    {key:'gallery', title:'Galerie'},
    {key:'calculator', title:'Preis-Kalkulator'},
    {key:'process', title:'Ablauf'},
    {key:'faq', title:'FAQ'},
    {key:'contact', title:'Kontakt'}
  ];

  const DEFAULT_CONFIG = {
    version: 3,
    language: 'de',
    enabled: true,
    __applyPreview: false,
    sectionOrder: ['hero','about','services','gallery','calculator','process','faq','contact'],
    hiddenSections: [],
    texts: {
      'meta.title': 'Main WallPrint | Premium Wanddruck & visuelle Raumgestaltung in Deutschland',
      'meta.description': 'Main WallPrint realisiert Premium-Wanddruck, bedruckte Akustikpaneele, Stoffbanner, Leinwanddrucke und druckfertige Designs in Deutschland.',
      'hero.eyebrow': 'Wanddruck mit maximaler Wirkung',
      'hero.title': 'Mach aus jeder Wand einen Blickfang.',
      'hero.lead': 'Wir gestalten und drucken auf Wände, Akustikpaneele, Leinwand und Stoffbanner – hochwertig, modern und markant.',
      'hero.primaryText': 'Preis berechnen',
      'hero.secondaryText': 'Arbeiten ansehen',
      'about.eyebrow': 'Studio-Ansatz',
      'about.title': 'Design wie ein Kreativstudio. Umsetzung wie ein präziser Produktionspartner.',
      'about.intro': 'Wir prüfen Maß, Material, Dateiqualität, Sichtabstand und Wirkung im Raum.',
      'services.eyebrow': 'Was wir machen',
      'services.title': 'Leistungen, die Räume sprechen lassen.',
      'gallery.eyebrow': 'Galerie',
      'gallery.title': 'Echte Motive. Echte Wirkung.',
      'calculator.eyebrow': 'Preis-Kalkulator',
      'calculator.title': 'Eine erste Zahl, bevor du die erste Nachricht schreibst.',
      'process.eyebrow': 'Ablauf',
      'process.title': 'Vier Schritte. Keine unnötige Kompliziertheit.',
      'faq.eyebrow': 'FAQ',
      'faq.title': 'Fragen, bevor es losgeht.',
      'contact.eyebrow': 'Kontakt',
      'contact.title': 'Du hast eine Wand? Wir machen daraus eine Bühne.'
    },
    links: {
      hero: {primaryHref:'#calculator', secondaryHref:'#gallery'}
    },
    services: [
      {title:'Bedruckte Akustikpaneele', description:'Akustik trifft Branding und Raumwirkung.', href:'project.html?project=akustikpaneele', image:'assets/img/mainwall-pics/mwp-acoustic-lath.webp'},
      {title:'Direkter Wanddruck', description:'Logos, Muster und Bilder direkt auf die Wand.', href:'project.html?project=wanddrucke', image:'assets/img/mainwall-pics/mwp-wall-tropical.webp'},
      {title:'Design & Druckdaten', description:'Saubere Dateien für hochwertige Druckergebnisse.', href:'project.html?project=designerstellung', image:'assets/img/mainwall-pics/mwp-designer-tablet.webp'},
      {title:'Stoffbanner & Displays', description:'Großformatige Textildrucke für Events und Markenflächen.', href:'project.html?project=stoffbanner', image:'assets/img/mainwall-pics/mwp-banner-rollup.webp'},
      {title:'Leinwanddruck', description:'Kunst, Fotos und Markenmotive auf Leinwand.', href:'project.html?project=leinwand', image:'assets/img/mainwall-pics/mwp-leinwand-sunflowers.webp'}
    ],
    process: [
      {title:'Maße senden', text:'Breite, Höhe, Stadt und gewünschte Oberfläche.'},
      {title:'Design prüfen', text:'Wir checken die Datei oder erstellen ein neues Motiv.'},
      {title:'Klares Angebot', text:'Fläche, Design, Anfahrt und Schätzung transparent gelistet.'},
      {title:'Druck & Übergabe', text:'Saubere Umsetzung mit starkem Ergebnis.'}
    ],
    team: [
      {name:'Main WallPrint', role:'Design & Produktion', hint:'Details', bio:'Konzeption, Druckdaten und Umsetzung aus einer Hand.', image:'assets/img/main-wallprint-logo.png'}
    ],
    faq: [
      {question:'Kann direkt auf die Wand gedruckt werden?', answer:'Ja, abhängig von Oberfläche und Zustand der Wand. Wir prüfen Fläche, Maße und Motiv vor der Umsetzung.'},
      {question:'Brauche ich ein fertiges Design?', answer:'Nein. Du kannst uns eine Idee, ein Logo oder Referenzen senden. Wir helfen bei der Erstellung druckfähiger Daten.'},
      {question:'Wie werden Fahrtkosten berechnet?', answer:'Die ersten 50 km rund um Frankfurt sind frei. Danach werden ca. 0,50 € pro zusätzlichem Kilometer berechnet.'}
    ],
    media: {
      logo:'assets/img/main-wallprint-logo.png',
      heroVideo:'assets/video/hero-video.mp4',
      heroPoster:'assets/img/mainwall-pics/mwp-wall-tropical.webp',
      gallery:[
        {src:'assets/img/mainwall-pics/mwp-wall-abstract.webp', caption:'Künstlerische Wände', alt:'Abstrakter Wanddruck'},
        {src:'assets/img/mainwall-pics/mwp-acoustic-slate.webp', caption:'Akustikpaneele', alt:'Bedruckte Akustikpaneele'},
        {src:'assets/img/mainwall-pics/mwp-banner-artistic.webp', caption:'Stoffbanner', alt:'Künstlerischer Stoffbanner'},
        {src:'assets/img/mainwall-pics/mwp-wall-kindergarten.webp', caption:'Kreative Räume', alt:'Wanddruck für kreative Räume'},
        {src:'assets/img/mainwall-pics/mwp-leinwand-floral.webp', caption:'Leinwand', alt:'Floraler Leinwanddruck'},
        {src:'assets/img/mainwall-pics/mwp-textile-camouflage.webp', caption:'Textil & Stoff', alt:'Textiler Druck'}
      ]
    },
    pricing: {
      baseRateEUR: 220,
      minArea: 2,
      newDesignEUR: 150,
      fastMultiplier: 1.18,
      freeDistanceKm: 50,
      extraKmRateEUR: 0.5
    },
    contact: {
      email:'LAIITHTT81@GMAIL.COM',
      phone:'',
      city:'Frankfurt / Rhein-Main'
    },
    social: {
      facebook:'#',
      instagram:'#',
      x:'#'
    },
    design: {
      accent:'#abff00',
      bg:'#030604',
      fontWeight:'750',
      spacing:''
    },
    privateNotes: {
      briefing:'Main WallPrint bietet Premium-Wanddruck, bedruckte Akustikpaneele, Design & Druckdaten, Stoffbanner und Leinwanddrucke.',
      seo:'Wanddruck, Wallprint, Wandgestaltung, Logo Wanddruck, Akustikpaneele bedrucken, Leinwanddruck, Stoffbanner, Frankfurt, Rhein-Main.',
      todos:''
    }
  };

  const TEXT_GROUPS = [
    {title:'SEO', keys:['meta.title','meta.description']},
    {title:'Hero', keys:['hero.eyebrow','hero.title','hero.lead','hero.primaryText','hero.secondaryText']},
    {title:'Studio', keys:['about.eyebrow','about.title','about.intro']},
    {title:'Bereiche', keys:['services.eyebrow','services.title','gallery.eyebrow','gallery.title','calculator.eyebrow','calculator.title','process.eyebrow','process.title','faq.eyebrow','faq.title','contact.eyebrow','contact.title']}
  ];

  const LABELS = {
    'meta.title':'Seitentitel',
    'meta.description':'Meta-Beschreibung',
    'hero.eyebrow':'Kleine Zeile',
    'hero.title':'Haupttitel',
    'hero.lead':'Introtext',
    'hero.primaryText':'Button 1',
    'hero.secondaryText':'Button 2',
    'about.eyebrow':'Kleine Zeile',
    'about.title':'Titel',
    'about.intro':'Introtext',
    'services.eyebrow':'Leistungen kleine Zeile',
    'services.title':'Leistungen Titel',
    'gallery.eyebrow':'Galerie kleine Zeile',
    'gallery.title':'Galerie Titel',
    'calculator.eyebrow':'Kalkulator kleine Zeile',
    'calculator.title':'Kalkulator Titel',
    'process.eyebrow':'Ablauf kleine Zeile',
    'process.title':'Ablauf Titel',
    'faq.eyebrow':'FAQ kleine Zeile',
    'faq.title':'FAQ Titel',
    'contact.eyebrow':'Kontakt kleine Zeile',
    'contact.title':'Kontakt Titel'
  };

  let config = loadConfig();
  let dragging = null;

  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  function clone(obj){ return JSON.parse(JSON.stringify(obj)); }
  function merge(a,b){
    if(!b || typeof b !== 'object') return clone(a);
    const out = clone(a);
    Object.keys(b).forEach(key => {
      if(b[key] && typeof b[key] === 'object' && !Array.isArray(b[key]) && out[key] && typeof out[key] === 'object' && !Array.isArray(out[key])) out[key] = Object.assign(out[key], b[key]);
      else out[key] = b[key];
    });
    return out;
  }
  function loadConfig(){
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      return stored ? merge(DEFAULT_CONFIG, stored) : clone(DEFAULT_CONFIG);
    } catch(e) { return clone(DEFAULT_CONFIG); }
  }
  function save(preview=false){
    config.__applyPreview = Boolean(preview);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    refreshPreview();
  }
  function publicConfig(){
    const c = clone(config);
    c.__applyPreview = false;
    delete c.privateNotes;
    return c;
  }
  function toast(msg){
    const el = $('#adminToast');
    if(!el) return;
    el.textContent = msg;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 2400);
  }
  function escapeHtml(str){ return String(str ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function download(name, data){
    const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  }
  function refreshPreview(){
    const frame = $('#previewFrame');
    if(frame) frame.contentWindow?.location?.reload();
  }
  function setTab(tab){
    $$('.admin-nav button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    $$('.admin-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === tab));
  }

  function initLogin(){
    const box = $('#adminLogin');
    if(sessionStorage.getItem(SESSION_KEY) === '1') box?.classList.add('hidden');
    $('#adminLoginBtn')?.addEventListener('click', () => {
      if(($('#adminPassword')?.value || '') === PASSWORD) {
        sessionStorage.setItem(SESSION_KEY, '1');
        box?.classList.add('hidden');
      } else toast('Passwort ist nicht korrekt.');
    });
    $('#adminPassword')?.addEventListener('keydown', e => { if(e.key === 'Enter') $('#adminLoginBtn')?.click(); });
  }

  function initNav(){
    $$('.admin-nav button[data-tab]').forEach(btn => btn.addEventListener('click', () => setTab(btn.dataset.tab)));
    $$('[data-jump]').forEach(btn => btn.addEventListener('click', () => setTab(btn.dataset.jump)));
    $('#adminSearch')?.addEventListener('input', e => {
      const q = e.target.value.toLowerCase().trim();
      $$('.editor-card,.section-item').forEach(card => card.style.display = !q || card.textContent.toLowerCase().includes(q) ? '' : 'none');
    });
  }

  function renderSections(){
    const box = $('#sectionList'); if(!box) return;
    const order = config.sectionOrder.concat(SECTIONS.map(s => s.key).filter(k => !config.sectionOrder.includes(k)));
    config.sectionOrder = order;
    box.innerHTML = order.map(key => {
      const s = SECTIONS.find(x => x.key === key) || {title:key};
      const hidden = config.hiddenSections.includes(key);
      return `<div class="section-item" draggable="true" data-key="${escapeHtml(key)}">
        <div class="drag-handle">☰</div>
        <div class="section-title"><strong>${escapeHtml(s.title)}</strong><small>${escapeHtml(key)}</small></div>
        <div class="section-actions">
          <label><input type="checkbox" data-visible="${escapeHtml(key)}" ${hidden ? '' : 'checked'}> sichtbar</label>
          <button data-up="${escapeHtml(key)}" type="button">↑</button><button data-down="${escapeHtml(key)}" type="button">↓</button>
        </div></div>`;
    }).join('');
    $$('.section-item', box).forEach(item => {
      item.addEventListener('dragstart', () => { dragging = item.dataset.key; item.classList.add('dragging'); });
      item.addEventListener('dragend', () => { dragging = null; item.classList.remove('dragging'); });
      item.addEventListener('dragover', e => e.preventDefault());
      item.addEventListener('drop', e => {
        e.preventDefault();
        if(!dragging || dragging === item.dataset.key) return;
        const arr = config.sectionOrder.filter(k => k !== dragging);
        arr.splice(arr.indexOf(item.dataset.key), 0, dragging);
        config.sectionOrder = arr; renderSections(); save(false);
      });
    });
    $$('[data-visible]', box).forEach(input => input.addEventListener('change', () => {
      const set = new Set(config.hiddenSections);
      input.checked ? set.delete(input.dataset.visible) : set.add(input.dataset.visible);
      config.hiddenSections = Array.from(set); save(false);
    }));
    $$('[data-up]', box).forEach(btn => btn.addEventListener('click', () => move(btn.dataset.up, -1)));
    $$('[data-down]', box).forEach(btn => btn.addEventListener('click', () => move(btn.dataset.down, 1)));
  }
  function move(key, dir){
    const arr = config.sectionOrder.slice(); const i = arr.indexOf(key); const j = i + dir;
    if(i < 0 || j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]]; config.sectionOrder = arr; renderSections(); save(false);
  }

  function field(path, label, value, type='text') {
    const full = type === 'textarea' || String(value || '').length > 85;
    const input = full ? `<textarea data-path="${escapeHtml(path)}" rows="4">${escapeHtml(value)}</textarea>` : `<input data-path="${escapeHtml(path)}" value="${escapeHtml(value)}">`;
    return `<div class="field ${full ? 'full' : ''}"><label>${escapeHtml(label)}</label>${input}</div>`;
  }
  function bindPaths(root=document){
    $$('[data-path]', root).forEach(el => el.addEventListener('input', () => setPath(el.dataset.path, el.value)));
  }
  function setPath(path, value){
    const parts = path.split('.');
    let obj = config;
    for(let i=0;i<parts.length-1;i++) {
      const p = parts[i];
      if(/^\d+$/.test(parts[i+1])) obj[p] = obj[p] || [];
      else obj[p] = obj[p] || {};
      obj = obj[p];
    }
    obj[parts[parts.length-1]] = value;
  }

  function renderTexts(){
    const box = $('#textEditor'); if(!box) return;
    box.innerHTML = TEXT_GROUPS.map(group => `<div class="editor-card"><h3>${escapeHtml(group.title)}</h3><div class="field-grid">${group.keys.map(k => field('texts.'+k, LABELS[k] || k, config.texts[k] || '')).join('')}</div></div>`).join('');
    bindPaths(box);
  }
  function renderServices(){
    const box = $('#servicesEditor'); if(!box) return;
    box.innerHTML = config.services.map((s,i) => `<div class="editor-card"><h3>Leistung ${i+1}</h3><div class="field-grid">${
      field(`services.${i}.title`, 'Titel', s.title) + field(`services.${i}.href`, 'Link', s.href) + field(`services.${i}.description`, 'Beschreibung', s.description, 'textarea') + field(`services.${i}.image`, 'Bildpfad / URL', s.image)
    }</div></div>`).join('');
    bindPaths(box);
  }
  function renderFaq(){
    const box = $('#faqEditor'); if(!box) return;
    box.innerHTML = config.faq.map((f,i) => `<div class="editor-card"><h3>Frage ${i+1}</h3><div class="field-grid">${
      field(`faq.${i}.question`, 'Frage', f.question) + field(`faq.${i}.answer`, 'Antwort', f.answer, 'textarea')
    }</div><div class="mini-actions"><button data-faq-up="${i}" type="button">↑</button><button data-faq-down="${i}" type="button">↓</button><button data-faq-del="${i}" type="button">Löschen</button></div></div>`).join('');
    bindPaths(box);
    $$('[data-faq-del]').forEach(b => b.onclick = () => { config.faq.splice(Number(b.dataset.faqDel),1); renderFaq(); save(false); });
    $$('[data-faq-up]').forEach(b => b.onclick = () => moveArray(config.faq, Number(b.dataset.faqUp), -1, renderFaq));
    $$('[data-faq-down]').forEach(b => b.onclick = () => moveArray(config.faq, Number(b.dataset.faqDown), 1, renderFaq));
  }
  function moveArray(arr,i,dir,cb){ const j=i+dir; if(j<0||j>=arr.length)return; [arr[i],arr[j]]=[arr[j],arr[i]]; cb(); save(false); }
  function renderTeam(){
    const box = $('#teamEditor'); if(!box) return;
    box.innerHTML = config.team.map((m,i) => `<div class="editor-card"><h3>Team ${i+1}</h3><div class="field-grid">${
      field(`team.${i}.name`, 'Name', m.name) + field(`team.${i}.role`, 'Rolle', m.role) + field(`team.${i}.hint`, 'Button-Text', m.hint) + field(`team.${i}.image`, 'Bildpfad / URL', m.image) + field(`team.${i}.bio`, 'Kurzbeschreibung', m.bio, 'textarea')
    }</div></div>`).join('');
    bindPaths(box);
  }
  function renderMedia(){
    const box = $('#mediaEditor'); if(!box) return;
    const gallery = (config.media.gallery || []).map((g,i) => field(`media.gallery.${i}.src`, `Galerie ${i+1} Bild`, g.src) + field(`media.gallery.${i}.caption`, `Galerie ${i+1} Caption`, g.caption) + field(`media.gallery.${i}.alt`, `Galerie ${i+1} Alt`, g.alt)).join('');
    box.innerHTML = `<div class="editor-card"><h3>Logo & Video</h3><div class="field-grid">${field('media.logo','Logo-Pfad',config.media.logo)+field('media.heroVideo','Hero-Video-Pfad',config.media.heroVideo)+field('media.heroPoster','Hero-Poster-Pfad',config.media.heroPoster)}</div></div><div class="editor-card"><h3>Galerie</h3><div class="field-grid">${gallery}</div></div>`;
    bindPaths(box);
  }
  function renderTools(){
    const box = $('#toolsEditor'); if(!box) return;
    box.innerHTML = `<div class="editor-card"><h3>Preis-Kalkulator</h3><div class="field-grid">${
      field('pricing.baseRateEUR','Preis pro m² in Euro',config.pricing.baseRateEUR)+
      field('pricing.minArea','Mindestfläche m²',config.pricing.minArea)+
      field('pricing.newDesignEUR','Neues Design ab €',config.pricing.newDesignEUR)+
      field('pricing.fastMultiplier','Faktor schneller Termin',config.pricing.fastMultiplier)+
      field('pricing.freeDistanceKm','Freie Entfernung um Frankfurt / km',config.pricing.freeDistanceKm || 50)+
      field('pricing.extraKmRateEUR','Preis pro zusätzlichem km €',config.pricing.extraKmRateEUR || 0.50)
    }</div></div>`;
    bindPaths(box);
  }
  function renderDesign(){
    const box = $('#designEditor'); if(!box) return;
    box.innerHTML = `<div class="editor-card"><h3>Design</h3><div class="field-grid">${
      field('design.accent','Akzentfarbe',config.design.accent)+field('design.bg','Hintergrund',config.design.bg)+field('design.fontWeight','Schriftgewicht',config.design.fontWeight)+field('design.spacing','Abstand normal/compact',config.design.spacing)
    }</div></div>`;
    bindPaths(box);
  }
  function renderContact(){
    const box = $('#contactEditor'); if(!box) return;
    box.innerHTML = `<div class="editor-card"><h3>Kontakt</h3><div class="field-grid">${
      field('contact.email','E-Mail',config.contact.email)+field('contact.phone','Telefon',config.contact.phone)+field('contact.city','Region',config.contact.city)+field('social.facebook','Facebook',config.social.facebook)+field('social.instagram','Instagram',config.social.instagram)+field('social.x','X / Twitter',config.social.x)+field('links.hero.primaryHref','Hero Button 1 Link',config.links.hero?.primaryHref || '#calculator')+field('links.hero.secondaryHref','Hero Button 2 Link',config.links.hero?.secondaryHref || '#gallery')
    }</div></div>`;
    bindPaths(box);
  }
  function renderPrivate(){
    const box = $('#privateEditor'); if(!box) return;
    box.innerHTML = `<div class="editor-card"><h3>Nur intern</h3><div class="field-grid single">${
      field('privateNotes.briefing','Brand-Briefing',config.privateNotes.briefing,'textarea')+field('privateNotes.seo','SEO / Keywords',config.privateNotes.seo,'textarea')+field('privateNotes.todos','To-dos',config.privateNotes.todos,'textarea')
    }</div></div>`;
    bindPaths(box);
  }

  function bindActions(){
    $('#saveBtn').onclick = () => { save(false); toast('Gespeichert.'); };
    $('#previewBtn').onclick = () => { save(true); toast('Vorschau aktualisiert.'); refreshPreview(); };
    $('#exportBtn').onclick = () => download('site-config.json', publicConfig());
    $('#downloadPublicBtn').onclick = () => download('site-config.json', publicConfig());
    $('#downloadFullBtn').onclick = () => download('main-wallprint-admin-backup.json', config);
    $('#refreshPreviewBtn').onclick = refreshPreview;
    $('#addFaqBtn').onclick = () => { config.faq.push({question:'Neue Frage', answer:'Antwort eintragen.'}); renderFaq(); save(false); };
    $('#resetBtn').onclick = () => { if(confirm('Wirklich zurücksetzen?')) { config = clone(DEFAULT_CONFIG); renderAll(); save(false); } };
    $('#importConfig').onchange = async e => {
      const file = e.target.files?.[0]; if(!file) return;
      try { config = merge(DEFAULT_CONFIG, JSON.parse(await file.text())); renderAll(); save(false); toast('Importiert.'); }
      catch(err) { toast('Import fehlgeschlagen.'); }
    };
    document.addEventListener('input', e => { if(e.target.matches('[data-path]')) save(false); });
  }
  function renderAll(){
    renderSections(); renderTexts(); renderServices(); renderFaq(); renderMedia(); renderTeam(); renderTools(); renderDesign(); renderContact(); renderPrivate();
  }
  document.addEventListener('DOMContentLoaded', () => { initLogin(); initNav(); renderAll(); bindActions(); });
})();
