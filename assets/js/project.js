(function(){
  'use strict';

  const SERVICE_PROJECTS = {
    akustikpaneele: {
      slug:'akustikpaneele',
      category:'Leistung',
      title:'Bedruckte Akustikpaneele',
      excerpt:'Akustik trifft visuelles Branding: bedruckte Paneele für Büros, Studios, Hotels, Praxen und hochwertige Innenräume.',
      body:[
        'Akustikpaneele müssen nicht nur technisch wirken. Mit dem passenden Motiv, Logo oder Muster werden sie zu einem starken Teil der Raumidentität.',
        'Wir prüfen Paneeltyp, Format, Oberfläche und Druckdatei vor der Umsetzung, damit Optik, Maß und Material sauber zusammenspielen.'
      ],
      image:'assets/img/mainwall-pics/mwp-acoustic-lath.webp',
      facts:{'Einsatz':'Büros, Studios, Hotels, Praxen', 'Material':'Paneele / Akustikflächen', 'Motiv':'Logo, Pattern, Foto, Illustration', 'Ziel':'Raumwirkung und visuelle Markenpräsenz'},
      features:['Druck auf geeigneten Paneeloberflächen', 'Professioneller Look passend zur Marke', 'Saubere Vorbereitung der Druckdaten'],
      process:['Paneel und Motiv prüfen', 'Maße und Position definieren', 'Druckdatei vorbereiten', 'Produktion und Übergabe']
    },
    wanddrucke: {
      slug:'wanddrucke',
      category:'Leistung',
      title:'Direkter Wanddruck',
      excerpt:'Logos, Fotos, Muster und Illustrationen werden direkt auf die Wand gedruckt – ohne klassische Tapete oder Standardfolie.',
      body:[
        'Direkter Wanddruck eignet sich für Empfangsbereiche, Büros, Restaurants, Kinderzimmer, Studios und kreative Markenflächen. Das Motiv wird passend zu Wandgröße und Blickrichtung geplant.',
        'Vor dem Druck prüfen wir Oberfläche, Maße und Designstatus, damit das Ergebnis hochwertig, sauber und langlebig wirkt.'
      ],
      image:'assets/img/mainwall-pics/mwp-wall-tropical.webp',
      facts:{'Einsatz':'Logos, Bilder, Muster, Texte', 'Oberfläche':'Innenwand oder geeignete Fläche', 'Vorbereitung':'Je nach Wandzustand und Datei', 'Ergebnis':'Direkter, sauberer Wanddruck'},
      features:['Keine klassische Tapete nötig', 'Präziser Druck direkt auf der Oberfläche', 'Geeignet für Business- und Privaträume'],
      process:['Idee oder Datei senden', 'Wand und Maße prüfen', 'Preview freigeben', 'Druck vor Ort umsetzen']
    },
    designerstellung: {
      slug:'designerstellung',
      category:'Design',
      title:'Design & Druckdaten-Erstellung',
      excerpt:'Wir verwandeln eine Idee, ein Logo oder ein Bild in eine druckfähige Datei für Wanddruck, Paneele, Banner oder Leinwand.',
      body:[
        'Wenn du noch keine fertige Datei hast, erstellen oder optimieren wir dein Motiv und passen es an Maß, Oberfläche und gewünschte Wirkung an.',
        'Im Fokus stehen klare Botschaft, passende Farben, korrekte Auflösung und eine Datei, die sich zuverlässig drucken lässt.'
      ],
      image:'assets/img/mainwall-pics/mwp-designer-tablet.webp',
      facts:{'Input':'Logo, Foto, Skizze oder Idee', 'Output':'Druckfertige Datei', 'Fokus':'Klarheit, Maß, Qualität', 'Geeignet für':'Unternehmen und private Projekte'},
      features:['Neues Design oder Optimierung vorhandener Dateien', 'Maße und Auflösung druckfertig vorbereitet', 'Preview vor der Umsetzung'],
      process:['Idee aufnehmen', 'Visuelle Richtung definieren', 'Preview erstellen', 'Druckdatei finalisieren']
    },
    stoffbanner: {
      slug:'stoffbanner',
      category:'Leistung',
      title:'Stoffbanner & Displays',
      excerpt:'Großformatige textile Drucke für Messen, Events, Werbeflächen, Bühnen und flexible Markenauftritte.',
      body:[
        'Stoffbanner eignen sich für temporäre oder mobile Auftritte: Events, Messewände, Hintergründe, Kampagnenflächen und Ausstellungen.',
        'Wir helfen bei Format, Druckdatei und Motivaufbau, damit das Ergebnis aus der Nähe und aus der Distanz stark wirkt.'
      ],
      image:'assets/img/mainwall-pics/mwp-banner-rollup.webp',
      facts:{'Einsatz':'Messen, Events, Bühnen, Promotions', 'Material':'Textil / Stoffbanner', 'Vorteil':'Flexibel und transportabel', 'Look':'Groß, auffällig, markenstark'},
      features:['Flexible Größen für viele Einsatzorte', 'Starke Farben und klare Lesbarkeit', 'Ideal für Branding und Events'],
      process:['Format definieren', 'Design prüfen', 'Druckdaten vorbereiten', 'Druck und Lieferung']
    },
    leinwand: {
      slug:'leinwand',
      category:'Leistung',
      title:'Leinwanddruck',
      excerpt:'Fotos, Kunstwerke und Markenmotive auf Leinwand – hochwertig, warm und passend für Räume mit Atmosphäre.',
      body:[
        'Leinwanddrucke passen in Wohnungen, Hotels, Büros, Restaurants und Empfangsbereiche. Sie geben Motiven eine warme, wertige Präsenz.',
        'Geeignet sind persönliche Bilder, Kunstwerke, Illustrationen oder visuelle Markenbotschaften.'
      ],
      image:'assets/img/mainwall-pics/mwp-leinwand-sunflowers.webp',
      facts:{'Einsatz':'Deko, Kunst, Branding, Geschenke', 'Material':'Leinwand', 'Wirkung':'Wertig und warm', 'Geeignet für':'Zuhause, Büro, Hotel'},
      features:['Hochwertige Druckwirkung', 'Künstlerischer Look', 'Geeignet für Deko und Branding'],
      process:['Motiv auswählen', 'Format festlegen', 'Datei optimieren', 'Druck und Übergabe']
    }
  };

  const $ = (sel, root=document) => root.querySelector(sel);
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('project') || 'wanddrucke';
  const data = SERVICE_PROJECTS[slug] || SERVICE_PROJECTS.wanddrucke;

  function escapeHTML(value){
    return String(value ?? '').replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  }

  function setText(id, value){
    const el = $('#'+id);
    if(el) el.textContent = value || '';
  }

  function render(){
    document.documentElement.lang = 'de';
    document.documentElement.dir = 'ltr';
    document.title = `${data.title} | Main WallPrint`;

    const hero = $('#projectHeroArt');
    if(hero){
      hero.style.backgroundImage = `linear-gradient(180deg, rgba(0,0,0,.08), rgba(0,0,0,.52)), url("${data.image}")`;
      hero.href = 'index.html#services';
    }

    setText('projectCategory', data.category);
    setText('projectNumber', '');
    setText('projectTitle', data.title);
    setText('projectExcerpt', data.excerpt);
    setText('projectDetailTitle', data.title);

    const body = $('#projectBody');
    if(body) body.innerHTML = data.body.map(p => `<p>${escapeHTML(p)}</p>`).join('');

    const facts = $('#projectFacts');
    if(facts){
      facts.innerHTML = Object.entries(data.facts).map(([k,v]) => `<div><strong>${escapeHTML(k)}</strong><span>${escapeHTML(v)}</span></div>`).join('');
    }

    const features = $('#projectFeatures');
    if(features){
      features.innerHTML = data.features.map(feature => `<article class="project-feature-card"><span></span><p>${escapeHTML(feature)}</p></article>`).join('');
    }

    const process = $('#projectProcess');
    if(process){
      process.innerHTML = data.process.map(step => `<article class="project-step"><span></span><h3>${escapeHTML(step)}</h3></article>`).join('');
    }

    const related = $('#projectRelated');
    if(related){
      related.innerHTML = Object.values(SERVICE_PROJECTS).filter(item => item.slug !== data.slug).slice(0,4).map(item => `
        <a class="related-card" href="project.html?project=${encodeURIComponent(item.slug)}">
          <span></span>
          <strong>${escapeHTML(item.title)}</strong>
          <small>${escapeHTML(item.excerpt)}</small>
        </a>`).join('');
    }
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render, {once:true});
  else render();
})();
