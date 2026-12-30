/* =====================================================
   E-CERTIFICATES  —  EDIT THIS LIST
   -----------------------------------------------------
   title    : certificate name shown on the card
   issuer   : who issued it / where it was earned (optional, "" to hide)
   year     : year (optional, "" to hide)
   category : "Technical Course" | "Recognition" | "Event / Participation"
   file     : path to your certificate image (.jpg / .png) or a .pdf
              Put the files in the  assets/certificates/  folder.
              If the file is missing, a neat placeholder is shown instead.
   ===================================================== */
const certificates = [
  /* ---- Technical Courses ---- */
  { title: "Introduction to Cryptography and Network Security (CS260)", issuer: "Certificate of Completion", year: "", category: "Technical Course", file: "assets/certificates/cs260-cryptography.jpg" },
  { title: "Introduction to Programming 1 (CS101)",                     issuer: "Certificate of Completion", year: "", category: "Technical Course", file: "assets/certificates/cs101-programming.jpg" },
  { title: "Introduction to Modern Database Systems (CS403)",           issuer: "Certificate of Completion", year: "", category: "Technical Course", file: "assets/certificates/cs403-database.jpg" },
  { title: "Fundamentals of Machine Learning (CS207)",                  issuer: "Certificate of Completion", year: "", category: "Technical Course", file: "assets/certificates/cs207-machine-learning.jpg" },
  { title: "Introduction to AI Literacy and Responsible Use",           issuer: "Mapúa University", year: "", category: "Technical Course", file: "assets/certificates/mapua-ai-literacy.jpg" },

  /* ---- Recognitions ---- */
  { title: "Certificate of Academic Excellence in CodeFest — 1st Place (Local Level)", issuer: "STI College Iligan", year: "2024–2025", category: "Recognition", file: "assets/certificates/codefest-2024-2025.jpg" },
  { title: "Certificate of Academic Excellence in CodeFest — 1st Place (Local Level)", issuer: "STI College Iligan", year: "2025–2026", category: "Recognition", file: "assets/certificates/codefest-2025-2026.jpg" },
  { title: "Best in Internship — CDIIS and Digital Creatives Hub Iligan (DCHI)",       issuer: "STI College Iligan", year: "2026", category: "Recognition", file: "assets/certificates/best-in-internship.jpg" },
  { title: "Best in Service Business — SHS Entrep Expo",                               issuer: "STI College Iligan", year: "2026", category: "Recognition", file: "assets/certificates/entrep-expo-2026.jpg" },

  /* ---- Events & Participation ---- */
  { title: "Hour of AI and Fundamentals — Participant",                  issuer: "ASEAN Foundation", year: "2026", category: "Event / Participation", file: "assets/certificates/hour-of-ai-2026.jpg" },
  { title: "Certificate of Participation — IliganDiGiWORKEXPO",           issuer: "", year: "2025", category: "Event / Participation", file: "assets/certificates/iligandigiworkexpo-2025.jpg" },
  { title: "Digital Creatives Talk: CreataVerse and WikiClub Iligan",     issuer: "Certificate of Participation", year: "", category: "Event / Participation", file: "assets/certificates/digital-creatives-talk.png" },
  { title: "Navigating the Global Digital Workforce",                     issuer: "CDIIS", year: "", category: "Event / Participation", file: "assets/certificates/global-digital-workforce.jpg" },
  { title: "Work Immersion Completion — CDIIS, LGU Iligan City",          issuer: "Certificate of Completion", year: "2026", category: "Event / Participation", file: "assets/certificates/work-immersion-cdiis.jpg" }

  /* CISSP 2026 — your Standard resume lists it. Before showing it here, confirm the
     exact title on the certificate (e.g. a CISSP preparation/training course vs. the
     (ISC)² credential itself), then add it with the accurate wording. */
];

/* ===================== Certificates: render + filter ===================== */
const certGrid = document.getElementById('cert-grid');
const statCerts = document.getElementById('stat-certs');
if (statCerts) statCerts.textContent = certificates.length;

function isPdf(path){ return /\.pdf($|\?)/i.test(path); }

function renderCerts(filter){
  certGrid.innerHTML = '';
  certificates
    .filter(c => filter === 'all' || c.category === filter)
    .forEach(c => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'cert-card reveal visible';

      const meta = [c.issuer, c.year].filter(Boolean).join(' · ');
      const thumb = document.createElement('div');
      thumb.className = 'cert-thumb';

      const placeholder = () => {
        thumb.innerHTML = '<div class="cert-placeholder"><div class="seal">★</div>' +
          (isPdf(c.file) ? 'PDF certificate' : 'Certificate image<br>coming soon') + '</div>';
      };

      if (isPdf(c.file)) {
        placeholder();
      } else {
        const img = document.createElement('img');
        img.src = c.file; img.alt = c.title; img.loading = 'lazy';
        img.onerror = placeholder;
        thumb.appendChild(img);
      }

      const info = document.createElement('div');
      info.className = 'cert-info';
      info.innerHTML =
        '<span class="cert-cat">' + c.category + '</span>' +
        '<h4>' + c.title + '</h4>' +
        (meta ? '<p>' + meta + '</p>' : '') +
        '<span class="cert-view">' + (isPdf(c.file) ? 'Open PDF →' : 'View certificate →') + '</span>';

      card.appendChild(thumb);
      card.appendChild(info);
      card.addEventListener('click', () => openCert(c));
      certGrid.appendChild(card);
    });
}

document.querySelectorAll('#cert-filters .filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#cert-filters .filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCerts(btn.dataset.filter);
  });
});
renderCerts('all');

/* ===================== Lightbox ===================== */
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightbox-img');
const lbCap = document.getElementById('lightbox-cap');

function openCert(c){
  if (isPdf(c.file)) { window.open(c.file, '_blank', 'noopener'); return; }
  lbImg.onerror = () => { lbImg.removeAttribute('src'); lbCap.textContent = c.title + ' — image not uploaded yet.'; };
  lbImg.src = c.file;
  lbImg.alt = c.title;
  lbCap.textContent = c.title + (c.issuer ? ' — ' + c.issuer : '') + (c.year ? ' (' + c.year + ')' : '');
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}
function closeLightbox(){
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}
document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

/* ===================== Mobile menu ===================== */
const menuToggle = document.getElementById('menu-toggle');
const siteNav = document.getElementById('site-nav');
menuToggle.addEventListener('click', () => {
  const open = siteNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
});
siteNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  siteNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

/* ===================== Active nav link on scroll ===================== */
const navLinks = [...siteNav.querySelectorAll('a')].filter(a => a.getAttribute('href').startsWith('#') && !a.classList.contains('nav-cta'));
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => navObserver.observe(s));

/* ===================== Scroll reveal ===================== */
document.querySelectorAll('.skill-card, .acc, .contact-card, .about-card').forEach(el => el.classList.add('reveal'));
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal:not(.visible)').forEach(el => revealObserver.observe(el));

/* ===================== Copy email ===================== */
const copyBtn = document.getElementById('copy-email');
const copiedMsg = document.getElementById('copied');
copyBtn.addEventListener('click', () => {
  const email = 'zalsosjay123@gmail.com';
  const done = () => { copiedMsg.textContent = '✓ Email address copied to clipboard'; setTimeout(() => copiedMsg.textContent = '', 2500); };
  if (navigator.clipboard) { navigator.clipboard.writeText(email).then(done); }
  else { copiedMsg.textContent = email; }
});


/* ===================== Click-to-expand lists (Education / Experience) ===================== */
document.querySelectorAll('.acc-head').forEach(head => {
  head.addEventListener('click', () => {
    const item = head.closest('.acc');
    const open = item.classList.toggle('open');
    head.setAttribute('aria-expanded', open);
  });
});
document.querySelectorAll('[data-toggle-all]').forEach(btn => {
  btn.addEventListener('click', () => {
    const list = document.getElementById(btn.dataset.toggleAll);
    const items = list.querySelectorAll('.acc');
    const expand = btn.textContent.trim() === 'Expand all';
    items.forEach(i => {
      i.classList.toggle('open', expand);
      i.querySelector('.acc-head').setAttribute('aria-expanded', expand);
    });
    btn.textContent = expand ? 'Collapse all' : 'Expand all';
  });
});

/* ===================== Achievement tabs ===================== */
const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

/* ===================== Footer year ===================== */
document.getElementById('year').textContent = new Date().getFullYear();
