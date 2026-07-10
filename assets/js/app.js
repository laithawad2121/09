(function(){
  'use strict';

  const CONTACT_EMAIL = 'LAIITHTT81@GMAIL.COM';
  const STORAGE_CONFIG = 'mwp_site_config_de_v1';
  const STORAGE_INQUIRIES = 'mwp_inquiries_de_v1';

  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => Array.from(root.querySelectorAll(selector));
  const byId = id => document.getElementById(id);

  const pricingDefaults = {
    baseRateEUR: 220,
    minArea: 2,
    newDesignEUR: 150,
    fastMultiplier: 1.18,
    freeDistanceKm: 50,
    extraKmRateEUR: 0.5
  };

  let activePricing = Object.assign({}, pricingDefaults);
  let lastEstimate = null;

  function escapeHTML(value){
    return String(value ?? '').replace(/[&<>'"]/g, char => ({
      '&':'&amp;', '<':'&lt;', '>':'&gt;', "'":'&#39;', '"':'&quot;'
    }[char]));
  }

  function safeParse(value, fallback){
    try { return JSON.parse(value) || fallback; } catch { return fallback; }
  }

  function toast(message){
    const box = byId('toast');
    if(!box) return;
    box.textContent = message;
    box.classList.add('show');
    clearTimeout(window.__mwpToastTimer);
    window.__mwpToastTimer = setTimeout(() => box.classList.remove('show'), 3600);
  }

  function setStatus(message, isError){
    const box = byId('contactStatus');
    if(!box) return;
    box.innerHTML = message;
    box.classList.add('show');
    box.classList.toggle('error', Boolean(isError));
  }

  function trackingId(){
    const date = new Date().toISOString().slice(0,10).replaceAll('-', '');
    const random = Math.floor(1000 + Math.random() * 9000);
    return `MWP-${date}-${random}`;
  }

  function getInquiries(){
    return safeParse(localStorage.getItem(STORAGE_INQUIRIES), []);
  }

  function saveInquiry(item){
    const list = getInquiries();
    list.unshift(item);
    localStorage.setItem(STORAGE_INQUIRIES, JSON.stringify(list.slice(0, 80)));
  }

  function formatMoney(value, currency='EUR'){
    const symbols = {EUR:'€', USD:'$', JOD:'JOD'};
    const rounded = Math.round(Number(value || 0) / 5) * 5;
    if(currency === 'JOD') return `${rounded.toLocaleString('de-DE')} ${symbols[currency]}`;
    return `${symbols[currency] || currency} ${rounded.toLocaleString('de-DE')}`;
  }

  function rate(currency){
    return currency === 'USD' ? 1.08 : currency === 'JOD' ? 0.77 : 1;
  }

  function collectEstimate(){
    const width = Math.max(parseFloat(byId('width')?.value) || 0, 0);
    const height = Math.max(parseFloat(byId('height')?.value) || 0, 0);
    const distanceKm = Math.max(parseFloat(byId('distanceKm')?.value) || 0, 0);
    const designService = byId('designService')?.value || 'ready';
    const urgency = byId('urgency')?.value || 'normal';
    const currency = byId('currency')?.value || 'EUR';

    const area = width * height;
    const billableArea = Math.max(area, Number(activePricing.minArea || 2));
    const baseRateEUR = Number(activePricing.baseRateEUR || 220);
    const designEUR = designService === 'new' ? Number(activePricing.newDesignEUR || 150) : 0;
    const chargeableKm = Math.max(0, distanceKm - Number(activePricing.freeDistanceKm || 50));
    const travelEUR = chargeableKm * Number(activePricing.extraKmRateEUR || 0.5);
    const urgencyMultiplier = urgency === 'fast' ? Number(activePricing.fastMultiplier || 1.18) : 1;
    const printEUR = billableArea * baseRateEUR;
    const totalEUR = (printEUR + designEUR + travelEUR) * urgencyMultiplier;
    const convertedTotal = totalEUR * rate(currency);

    const designLabels = {
      ready:'Design ist fertig',
      minor:'Kleine Anpassungen',
      new:'Neues Design erstellen'
    };
    const urgencyLabels = {
      normal:'Normal',
      fast:'Schneller Termin'
    };

    return {
      width, height, distanceKm, area, billableArea, chargeableKm,
      freeDistanceKm:Number(activePricing.freeDistanceKm || 50),
      extraKmRateEUR:Number(activePricing.extraKmRateEUR || 0.5),
      baseRateEUR, printEUR, designEUR, travelEUR, totalEUR,
      currency, price:formatMoney(convertedTotal, currency),
      designService, designLabel:designLabels[designService] || designService,
      urgency, urgencyLabel:urgencyLabels[urgency] || urgency
    };
  }

  function estimateText(data){
    return [
      'Main WallPrint Kostenschätzung',
      '',
      `Breite: ${data.width.toFixed(2)} m`,
      `Höhe: ${data.height.toFixed(2)} m`,
      `Tatsächliche Fläche: ${data.area.toFixed(2)} m²`,
      `Berechnete Fläche: ${data.billableArea.toFixed(2)} m²`,
      `Preis pro m²: ${data.baseRateEUR} €`,
      `Designstatus: ${data.designLabel}`,
      `Designkosten: ${formatMoney(data.designEUR * rate(data.currency), data.currency)}`,
      `Entfernung von Frankfurt: ${data.distanceKm.toFixed(0)} km`,
      `Anfahrtskosten: ${data.chargeableKm > 0 ? formatMoney(data.travelEUR * rate(data.currency), data.currency) : 'kostenfrei innerhalb von 50 km'}`,
      `Umsetzung: ${data.urgencyLabel}`,
      `Geschätzter Preis: ${data.price}`
    ].join('\n');
  }

  function renderEstimate(){
    const output = byId('priceOutput');
    if(!output) return;
    const data = collectEstimate();
    lastEstimate = data;

    const areaOutput = byId('areaOutput');
    const breakdown = byId('breakdown');
    output.textContent = data.price;
    if(areaOutput){
      areaOutput.textContent = `Tatsächliche Fläche ${data.area.toFixed(2)} m² · Berechnete Fläche ${data.billableArea.toFixed(2)} m² · Die ersten ${data.freeDistanceKm} km rund um Frankfurt sind frei.`;
    }
    if(breakdown){
      const rows = [
        ['Tatsächliche Fläche', `${data.area.toFixed(2)} m²`],
        ['Berechnete Fläche', `${data.billableArea.toFixed(2)} m²`],
        ['Preis pro m²', `${data.baseRateEUR} €`],
        ['Design', `${data.designLabel} · ${formatMoney(data.designEUR * rate(data.currency), data.currency)}`],
        ['Entfernung', `${data.distanceKm.toFixed(0)} km`],
        ['Anfahrt', data.chargeableKm > 0 ? `${data.chargeableKm.toFixed(0)} km × ${data.extraKmRateEUR} € = ${formatMoney(data.travelEUR * rate(data.currency), data.currency)}` : 'Kostenfrei innerhalb von 50 km'],
        ['Umsetzung', data.urgencyLabel],
        ['Schätzung', data.price]
      ];
      breakdown.innerHTML = rows.map(([label,value]) => `<div class="breakdown-row"><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong></div>`).join('');
    }
    return data;
  }

  async function sendWebsiteMail(kind, subject, data){
    const response = await fetch('send-mail.php', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({kind, subject, data})
    });
    if(!response.ok) throw new Error('mail_failed');
    const result = await response.json().catch(() => ({}));
    if(result && result.ok === false) throw new Error(result.error || 'mail_failed');
    return result;
  }

  function openMailFallback(subject, body){
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  }

  function initHeader(){
    const header = $('.header');
    const toggle = $('.menu-toggle');
    const nav = $('.nav');
    if(!header) return;
    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    update();
    window.addEventListener('scroll', update, {passive:true});

    toggle?.addEventListener('click', () => {
      const open = header.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav?.addEventListener('click', event => {
      const link = event.target.closest('a');
      if(!link) return;
      header.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    });
  }

  function initSmoothLinks(){
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if(!link) return;
      const href = link.getAttribute('href');
      if(!href || href === '#') return;
      const target = href === '#top' ? document.body : $(href);
      if(!target) return;
      event.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
    });
  }

  function initReveal(){
    const items = $$('.reveal-on-scroll');
    if(!items.length) return;
    if(!('IntersectionObserver' in window)){
      items.forEach(item => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:.12, rootMargin:'0px 0px -7% 0px'});
    items.forEach(item => observer.observe(item));
  }

  function initServiceAccordion(){
    const cards = $$('.service-neo-card');
    if(!cards.length) return;
    const mobileQuery = window.matchMedia('(max-width: 780px)');

    function setExpanded(card, open){
      card.classList.toggle('is-open', Boolean(open));
      const btn = $('.service-toggle', card);
      if(btn) btn.setAttribute('aria-expanded', String(Boolean(open)));
    }

    function syncMode(){
      if(mobileQuery.matches){
        const hasOpen = cards.some(card => card.classList.contains('is-open'));
        cards.forEach((card, index) => setExpanded(card, hasOpen ? card.classList.contains('is-open') : index === 0));
      }else{
        cards.forEach(card => setExpanded(card, true));
      }
    }

    cards.forEach(card => {
      const btn = $('.service-toggle', card);
      btn?.addEventListener('click', () => {
        if(!mobileQuery.matches) return;
        const willOpen = !card.classList.contains('is-open');
        cards.forEach(item => setExpanded(item, false));
        setExpanded(card, willOpen);
      });
    });

    syncMode();
    mobileQuery.addEventListener?.('change', syncMode);
  }

  function initCalculator(){
    const form = byId('priceForm');
    if(!form) return;
    ['width','height','distanceKm','designService','urgency','currency'].forEach(id => {
      const el = byId(id);
      el?.addEventListener('input', renderEstimate);
      el?.addEventListener('change', renderEstimate);
    });
    byId('copyEstimate')?.addEventListener('click', async () => {
      const data = renderEstimate() || collectEstimate();
      const text = estimateText(data);
      try{
        await sendWebsiteMail('estimate', 'Main WallPrint Kostenschätzung', Object.assign({}, data, {messageText:text}));
        try{ await navigator.clipboard.writeText(text); } catch {}
        toast('Die Kostenschätzung wurde gesendet und in die Zwischenablage kopiert.');
      }catch(error){
        openMailFallback('Main WallPrint Kostenschätzung', text);
        toast('Eine vorbereitete E-Mail wurde geöffnet.');
      }
    });
    renderEstimate();
  }

  function fileListText(input){
    return Array.from(input?.files || []).map(file => file.name);
  }

  function renderFileList(){
    const input = byId('contactFiles');
    const box = byId('contactFileList');
    if(!input || !box) return;
    const files = fileListText(input);
    box.innerHTML = files.map(name => `<span>${escapeHTML(name)}</span>`).join('');
  }

  function contactPayload(){
    const width = byId('contactWidth')?.value || '';
    const height = byId('contactHeight')?.value || '';
    const area = (parseFloat(width) || 0) * (parseFloat(height) || 0);
    return {
      trackingId: trackingId(),
      createdAt: new Date().toISOString(),
      name: byId('contactName')?.value.trim() || '',
      email: byId('contactEmail')?.value.trim() || '',
      phone: byId('contactPhone')?.value.trim() || '',
      city: byId('contactCity')?.value.trim() || '',
      projectType: byId('contactProjectType')?.value || '',
      designState: byId('contactDesignState')?.value || '',
      width, height,
      area: area ? area.toFixed(2) : '',
      surface: byId('contactSurface')?.value || '',
      message: byId('contactMessage')?.value.trim() || '',
      fileNames: fileListText(byId('contactFiles')),
      consent: Boolean(byId('contactConsent')?.checked),
      status:'new'
    };
  }

  function validateContact(data){
    const errors = [];
    if(!data.name) errors.push('Name');
    if(!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push('gültige E-Mail');
    if(!data.projectType) errors.push('Projektart');
    if(!data.designState) errors.push('Designstatus');
    if(!data.message) errors.push('Projektdetails');
    if(!data.consent) errors.push('Zustimmung');
    return errors;
  }

  function contactText(data){
    return [
      'Neue Anfrage von der Main WallPrint Website',
      '',
      `Tracking-ID: ${data.trackingId}`,
      `Name: ${data.name}`,
      `E-Mail: ${data.email}`,
      `Telefon: ${data.phone || '-'}`,
      `Stadt: ${data.city || '-'}`,
      `Projektart: ${data.projectType}`,
      `Designstatus: ${data.designState}`,
      `Breite: ${data.width || '-'} m`,
      `Höhe: ${data.height || '-'} m`,
      `Ungefähre Fläche: ${data.area || '-'} m²`,
      `Oberfläche: ${data.surface || '-'}`,
      `Dateien: ${data.fileNames?.length ? data.fileNames.join(', ') : '-'}`,
      '',
      'Nachricht:',
      data.message
    ].join('\n');
  }

  function initContact(){
    const form = byId('contactForm');
    if(!form) return;
    byId('contactFiles')?.addEventListener('change', renderFileList);

    byId('prepareEmailBtn')?.addEventListener('click', () => {
      const data = contactPayload();
      const errors = validateContact(data).filter(item => item !== 'Zustimmung');
      if(errors.length){
        setStatus(`Bitte ausfüllen: ${errors.join(', ')}.`, true);
        return;
      }
      openMailFallback('Main WallPrint Projektanfrage', contactText(data));
    });

    form.addEventListener('submit', async event => {
      event.preventDefault();
      const data = contactPayload();
      const errors = validateContact(data);
      if(errors.length){
        setStatus(`Bitte ausfüllen: ${errors.join(', ')}.`, true);
        toast('Bitte prüfe die Pflichtfelder.');
        return;
      }
      const text = contactText(data);
      saveInquiry(data);
      try{
        await sendWebsiteMail('contact', 'Main WallPrint Projektanfrage', Object.assign({}, data, {messageText:text}));
        setStatus(`Die Anfrage wurde erfolgreich gesendet.<br><strong>Tracking-ID:</strong> ${escapeHTML(data.trackingId)}`, false);
        toast('Anfrage erfolgreich gesendet.');
        form.reset();
        renderFileList();
      }catch(error){
        openMailFallback('Main WallPrint Projektanfrage', text);
        setStatus('Der automatische Versand war nicht möglich. Eine vorbereitete E-Mail wurde geöffnet.', true);
      }
    });
  }

  function initFaq(){
    const list = $('.faq-list');
    if(!list) return;
    list.addEventListener('toggle', event => {
      const opened = event.target;
      if(opened.tagName !== 'DETAILS' || !opened.open) return;
      $$('details', list).forEach(item => {
        if(item !== opened) item.open = false;
      });
    }, true);
  }

  function initTilt(){
    if(!matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    $$('.service-card,.why-grid article,.process-grid article,.result-card,.project-detail-panel,.project-facts').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = `perspective(900px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  function initYear(){
    const year = byId('year');
    if(year) year.textContent = new Date().getFullYear();
  }

  function applyPricingConfig(pricing){
    if(!pricing || typeof pricing !== 'object') return;
    activePricing = Object.assign({}, activePricing, pricing);
    renderEstimate();
  }

  function applyMediaConfig(media){
    if(!media || typeof media !== 'object') return;
    if(media.logo){
      $$('.brand-logo-img,.footer img').forEach(img => { img.src = media.logo; });
    }
    if(media.heroVideo){
      $$('.hero-bg-video source').forEach(source => { source.src = media.heroVideo; });
      $$('.hero-bg-video').forEach(video => { try{ video.load(); video.play?.(); } catch{} });
    }
    if(Array.isArray(media.gallery)){
      $$('.gallery-track figure').forEach((figure, index) => {
        const item = media.gallery[index];
        if(!item) return;
        const img = $('img', figure);
        const caption = $('figcaption', figure);
        if(img && item.src) img.src = item.src;
        if(img && item.alt) img.alt = item.alt;
        if(caption && item.caption) caption.textContent = item.caption;
      });
    }
  }

  function sectionNode(key){
    const safeKey = String(key || '');
    return document.querySelector(`[data-section="${safeKey.replace(/"/g, '')}"]`) || document.getElementById(safeKey);
  }

  function applyVisibility(hiddenSections){
    if(!Array.isArray(hiddenSections)) return;
    hiddenSections.forEach(key => {
      const node = sectionNode(key);
      if(node) node.hidden = true;
    });
  }

  function applySectionOrder(order){
    if(!Array.isArray(order) || !order.length) return;
    const main = $('main');
    if(!main) return;
    order.forEach(key => {
      const node = sectionNode(key);
      if(node && node.parentElement === main) main.appendChild(node);
    });
  }

  function applyDesignConfig(design){
    if(!design || typeof design !== 'object') return;
    const root = document.documentElement;
    if(design.accent) root.style.setProperty('--green', design.accent);
    if(design.bg) root.style.setProperty('--bg', design.bg);
    if(design.fontWeight) document.body.style.fontWeight = design.fontWeight;
  }

  async function loadConfig(){
    const local = safeParse(localStorage.getItem(STORAGE_CONFIG), null);
    if(local) return local;
    try{
      const response = await fetch('assets/data/site-config.json', {cache:'no-store'});
      if(!response.ok) return null;
      return await response.json();
    }catch(error){ return null; }
  }

  async function initConfig(){
    const cfg = await loadConfig();
    if(!cfg || cfg.enabled === false) return;
    applyDesignConfig(cfg.design);
    applyVisibility(cfg.hiddenSections);
    applySectionOrder(cfg.sectionOrder);
    applyMediaConfig(cfg.media);
    applyPricingConfig(cfg.pricing);
  }

  function initLazyImages(){
    $$('img').forEach(img => {
      if(!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
      if(!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
    });
  }

  function init(){
    initHeader();
    initSmoothLinks();
    initReveal();
    initServiceAccordion();
    initCalculator();
    initContact();
    initFaq();
    initTilt();
    initYear();
    initLazyImages();
    initConfig();
  }

  window.MWP = {
    escapeHTML,
    toast,
    trackingId,
    getInquiries,
    STORAGE_INQUIRIES,
    calculateEstimate: collectEstimate,
    renderEstimate
  };

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init, {once:true});
  }else{
    init();
  }
})();
