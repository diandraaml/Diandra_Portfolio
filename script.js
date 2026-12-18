const PLACEHOLDERS = {
  profile: 'assets/profile-placeholder.webp',
  akseskita: 'assets/akseskita-placeholder.webp',
  dashboard: 'assets/dashboard-placeholder.webp',
  kelilink: 'assets/kelilink.webp',
  geotera: 'assets/geotera.webp'
};
/* EDIT THESE LINKS AND IMAGES BEFORE PUBLISHING.
   Use a relative path in assets/ or a direct https:// URL.
   Empty optional links show an informative message rather than a broken page. */
const CONFIG = {
  profile: PLACEHOLDERS.profile, // REPLACE with your profile photo
  akseskitaImage: PLACEHOLDERS.akseskita, // REPLACE with actual AksesKita screenshot
  dashboardImage: PLACEHOLDERS.dashboard, // REPLACE with actual Power BI screenshot
  kelilinkImage: PLACEHOLDERS.kelilink, // Optional: replace Kelilink mockup
  geoteraImage: PLACEHOLDERS.geotera, // Optional: replace GeoTera mockup
  linkedin: '', // REPLACE with your full LinkedIn URL
  cv: '', // REPLACE with 'assets/Diandra-CV.pdf' or public CV URL
  email: 'diandraaml@student.ub.ac.id'
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const images = [
  ['#profile-image', CONFIG.profile, 'Professional portrait of Diandra Amelia Hartanto', PLACEHOLDERS.profile],
  ['#akseskita-image', CONFIG.akseskitaImage, 'AksesKita mobile application interface', PLACEHOLDERS.akseskita],
  ['#dashboard-image', CONFIG.dashboardImage, 'Superstore retail sales dashboard in Power BI', PLACEHOLDERS.dashboard],
  ['#kelilink-image', CONFIG.kelilinkImage, 'Kelilink mobile app design', PLACEHOLDERS.kelilink],
  ['#geotera-image', CONFIG.geoteraImage, 'GeoTera mobile app design', PLACEHOLDERS.geotera]
];
for (const [selector, source, alt, fallback] of images) {
  const img = $(selector);
  if (source && source !== fallback) {
    img.addEventListener('error', () => { img.src = fallback; img.alt = 'Image placeholder'; }, {once:true});
    img.src = source;
    img.alt = alt;
  }
}
let toastTimer;
function notify(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}
for (const link of $$('.linkedin-link')) {
  if (CONFIG.linkedin) {
    link.href = CONFIG.linkedin;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  } else {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      notify('LinkedIn profile link has not been added yet.');
    });
  }
}
$('#cv-link').addEventListener('click', () => {
  if (!CONFIG.cv) return notify('CV has not been uploaded yet.');
  const a = document.createElement('a');
  a.href = CONFIG.cv;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  if (!/^https?:/i.test(CONFIG.cv)) a.download = '';
  document.body.append(a);
  a.click();
  a.remove();
});
$('#copy-email').addEventListener('click', async () => {
  try {
    if (!navigator.clipboard) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(CONFIG.email);
  } catch {
    const text = document.createElement('textarea');
    text.value = CONFIG.email;
    text.style.position = 'fixed';
    text.style.opacity = '0';
    document.body.append(text);
    text.select();
    const copied = document.execCommand('copy');
    text.remove();
    if (!copied) return notify('Please copy the email address manually.');
  }
  notify('Email copied to clipboard.');
});

const menu = $('#menu-toggle'), nav = $('#nav-links');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
  nav.classList.remove('open');
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  if (open) return closeMenu();
  menu.setAttribute('aria-expanded', 'true');
  menu.setAttribute('aria-label', 'Close navigation');
  nav.classList.add('open');
});
$$('.nav-link').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => {if(e.key === 'Escape') closeMenu();});
window.addEventListener('resize', () => { if (innerWidth > 720) closeMenu(); });

// Project filtering
$$('.filter').forEach(button => button.addEventListener('click', () => {
  $$('.filter').forEach(b => {
    b.classList.toggle('active', b === button);
    b.setAttribute('aria-pressed', String(b === button));
  });
  $$('.project-card').forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
    if (!card.hidden) card.classList.add('visible');
  });
}));

// Project details: descriptions only use the provided project information.
const projects = {
  kelilink: {
    title:'Kelilink — Mobile Culinary Vendor & Customer Platform',
    meta:'UI/UX Design · Mobile Product',
    image: () => $('#kelilink-image').src,
    overview:'Kelilink addresses the difficulty of locating roaming food vendors and the challenges vendors face in managing sales manually. The design connects vendors with customers while simplifying the sales tracking experience.',
    heading:'Design highlights',
    points:['Research-driven design decisions for vendors and customers.','Real-time vendor location and map discovery.','Vendor route history and menu information.','Sales recording and performance insights.']
  },
  geotera: {
    title:'GeoTera — AI-Powered Geothermal Access for Farmers',
    meta:'UI/UX Design · Mobile Product',
    image: () => $('#geotera-image').src,
    overview:'GeoTera is a mobile design concept that helps farmers assess geothermal energy potential and access it collectively. The proposed experience combines geothermal mapping, AI-based feasibility assessment, and farmer partnerships to support productive use of geothermal heat.',
    heading:'Design highlights',
    points:['Design thinking approach: empathize, define, ideate, prototype, and test.','Geothermal power plant mapping and nearby facility discovery.','AI-assisted feasibility assessment for agricultural businesses.','TemuMitra partner matching for collective access to geothermal energy.']
  },
  akseskita: {
    title:'AksesKita — Inclusive Accessibility Mobile Application',
    meta:'Mobile App Development · Feb – Jul 2026',
    image: () => $('#akseskita-image').src,
    overview:'An Android application that helps people with disabilities discover inclusive and accessible public places, share reviews, and connect with inclusive communities.',
    heading:'Development highlights',
    points:['Kotlin and Jetpack Compose for Android development.','Supabase authentication, database, and cloud storage.','Place directory with search, filters, and accessible facility information.','Community recommendations, ratings, and group chat.']
  },
  dashboard: {
    title:'Sales Performance Dashboard — Superstore Retail',
    meta:'Data & Business Analysis · Power BI Desktop',
    image: () => $('#dashboard-image').src,
    overview:'An interactive dashboard designed to track retail performance against annual targets and help users explore core business KPIs.',
    heading:'Core KPIs and analytical features',
    points:['Total Sales: $733.22K','Net Profit: $93.44K','Net Profit Margin: 12.74%','Revenue Growth Rate: 20.36%','Multi-dimensional filters and actual vs. predicted sales.','2018 sales forecasting and automated margin alerts.']
  }
};
const modal = $('#project-modal');
let lastTrigger;
$$('[data-project]').forEach(button => button.addEventListener('click', () => {
  lastTrigger = button;
  const p = projects[button.dataset.project];
  const content = $('#modal-content');
  content.replaceChildren();
  const create = (tag, text, attrs={}) => {
    const el = document.createElement(tag); el.textContent = text;
    Object.entries(attrs).forEach(([key,value]) => el.setAttribute(key,value));
    return el;
  };
  content.append(create('p',p.meta,{class:'eyebrow'}),create('h2',p.title,{id:'modal-title'}),
    create('img','',{src:p.image(),alt:'Project visual'}),create('p',p.overview),create('h3',p.heading));
  const list = create('ul','');
  p.points.forEach(point => list.append(create('li',point)));
  content.append(list);
  modal.showModal();
  document.body.style.overflow='hidden';
  $('#close-modal').focus();
}));
$('#close-modal').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if(e.target===modal) modal.close(); });
modal.addEventListener('close', () => {
  document.body.style.overflow='';
  lastTrigger?.focus();
});

// Lightweight scroll animations. Content remains visible with JavaScript disabled.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if(entry.isIntersecting) {entry.target.classList.add('visible');observer.unobserve(entry.target);} });
  }, {threshold:0.03});
  $$('.reveal').forEach(el => observer.observe(el));
} else {
  $$('.reveal').forEach(el => el.classList.add('visible'));
}
// Highlight current section in navigation.
const sections = $$('.nav-link').map(a => $(a.getAttribute('href'))).filter(Boolean);
function updateActive() {
  const line = scrollY + Math.min(innerHeight * .35, 220);
  const current = [...sections].reverse().find(s => s.offsetTop <= line) || sections[0];
  $$('.nav-link').forEach(a => {
    const active = a.hash === '#' + current.id;
    a.classList.toggle('active',active);
    if(active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateActive,{passive:true});
updateActive();
