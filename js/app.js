{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- content ---------- */
const projects = [
  {
    id: 'ghofran', isNew: true,
    name: 'Al-Ghofran Digital Platform',
    cat: 'Education · Web and mobile',
    tag: 'From a daily need to a connected learning experience.',
    sum: 'A Quran education platform for managing circles, attendance, memorization and progress, with parent accounts and an offline-ready Flutter app for teachers that syncs when connected.',
    overview: 'Built from my work at Al-Ghofran Quran Memorization Center, the platform brings the center, teachers, students and parents into one connected workflow. It replaces scattered manual records with clear, measurable follow-up.',
    features: [
      'Manage circles, students, teachers, attendance and daily records.',
      'Track recitation, memorization, revision, progress and academic alerts.',
      "Give parents a dedicated account to follow their child's progress and records.",
      'Support teachers with a Flutter app that works offline and syncs when connectivity returns.',
      'Manage reports, courses, achievements, site content, accounts and permissions.'
    ],
    eng: 'A Laravel, Livewire and MySQL platform connected to a Flutter app through an API, with role-based permissions, data protection, tests and automated production deployment.',
    tech: ['Laravel', 'Livewire', 'MySQL', 'Flutter'],
    img: 'ghofran', w: [700, 1254], gallery: []
  },
  {
    id: 'tadawy',
    name: 'Tadawy Pharmacy',
    cat: 'Healthcare · E-commerce',
    tag: 'A more accessible pharmacy experience.',
    sum: 'An online pharmacy bringing product shopping and consultation services into one responsive web experience.',
    overview: 'An electronic pharmacy website combining product sales and consultation services in a responsive experience for desktop, tablet and mobile.',
    features: [
      'Online presentation of pharmacy products and services.',
      'A responsive shopping experience across screen sizes.',
      'Consultation services alongside the product offering.'
    ],
    eng: 'Full-stack web development with Laravel, JavaScript and MySQL.',
    tech: ['Laravel', 'JavaScript', 'MySQL'],
    url: 'https://www.tadawypharmacy.com',
    img: 'tadawy', w: [760, 1472], gallery: ['tadawy-home-760.webp']
  },
  {
    id: 'alamal',
    name: 'Al-Amal Center Website',
    cat: 'Nonprofit · Web platform',
    tag: 'A clear, trusted home for a charity working on the ground.',
    sum: 'The official website of Al-Amal Center for Development and Orphan Care in Gaza, bringing its programs, campaigns, field projects and news into one bilingual, responsive site.',
    overview: 'The website presents the center\'s work with orphans and displaced families in Gaza, from orphan sponsorship and family empowerment to emergency relief, with clear paths for supporters to follow the work and donate.',
    features: [
      'Programs and campaign pages with goals, target beneficiaries and donation paths.',
      'Field project pages with photo and video galleries.',
      'News, an activity gallery and regularly updated impact figures.',
      'Language switching, with full right-to-left Arabic support.',
      'An admin dashboard for managing the site content.'
    ],
    eng: 'A PHP web platform with a content management dashboard, a responsive right-to-left interface, and links to the center\'s donation campaigns.',
    tech: ['PHP', 'Admin dashboard', 'Arabic RTL', 'Responsive UI'],
    url: 'https://alamal-center.org',
    img: 'alamal', w: [760, 1536], gallery: []
  },
  {
    id: 'sabeel',
    name: 'Sabeel Al-Rashaad',
    cat: 'Education · Web platform',
    tag: 'Education management, brought together.',
    sum: 'An educational management platform with a responsive dashboard that brings day-to-day follow-up into one place.',
    overview: 'An educational management system designed around a responsive dashboard and a clear view of day-to-day activity.',
    features: [
      'An educational management dashboard.',
      'An organized overview for everyday follow-up.',
      'A responsive experience across desktop, tablet and mobile.'
    ],
    eng: 'A web platform focused on organized information and responsive dashboard design.',
    tech: ['Laravel', 'MySQL', 'Responsive UI'],
    img: 'sabeel', w: [760, 1536], gallery: []
  }
];

const skills = [['HTML', 100], ['Laravel', 95], ['CSS', 90], ['MySQL', 90], ['PHP', 80], ['JavaScript', 75]];

const icon = {
  web: '<path d="M3 5h18v14H3z"/><path d="M3 9h18M7 7h.01M10 7h.01"/><path d="m10 13-2 2 2 2M14 13l2 2-2 2"/>',
  dash: '<path d="M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z"/>',
  shop: '<path d="M5 7h14l-1.2 12.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
  mobile: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
  api: '<path d="M8 8 4 12l4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>'
};
const services = [
  ['web', 'Web applications', 'Custom systems built with Laravel and Livewire, with a clear structure that fits the project and is ready to grow.'],
  ['dash', 'Dashboards and admin panels', 'Clear panels for managing users, permissions and content, and for following data and daily reports.'],
  ['shop', 'E-commerce solutions', 'Online stores with a responsive browsing and checkout experience, and organized product and order management.'],
  ['mobile', 'Flutter apps', 'Mobile apps connected to your systems, with offline support and sync when the project needs it.'],
  ['api', 'APIs and integrations', 'APIs that connect your website, app and external services, with authentication and organized access.'],
  ['shield', 'Performance and data security', 'MySQL query tuning, permissions and input validation, testing and deployment.']
];
const process = [
  ['Understand', 'We define the need, the users and the project priorities.'],
  ['Plan', 'I map the user journey, the data structure and the system.'],
  ['Build', 'I build the solution, reviewing the details as I go.'],
  ['Launch', 'I test, prepare the deployment, then keep improving.']
];
const cases = [
  { tech: ['Laravel', 'MySQL'], title: 'E-commerce checkout optimization', challenge: 'Checkout process taking 8+ seconds during peak traffic.',
    solution: ['Implemented a queue system for payment processing', 'Optimized 12 critical database queries', 'Added Redis caching for cart data'],
    results: [['1.2s', 'Average checkout time'], ['68%', 'Conversion increase']] },
  { tech: ['Node.js', 'AWS'], title: 'API scaling solution', challenge: 'API failing under 500+ concurrent requests.',
    solution: ['Implemented horizontal scaling with a PM2 cluster', 'Added rate limiting and request queuing', 'Optimized database connection pooling'],
    results: [['10x', 'Throughput increase'], ['99.9%', 'Uptime']] },
  { tech: ['JavaScript', 'Security'], title: 'Data protection system', challenge: 'Vulnerability to XSS and SQL injection attacks.',
    solution: ['Implemented parameterized queries', 'Added input sanitization middleware', 'Created an automated security testing suite'],
    results: [['100%', 'Vulnerabilities fixed'], ['A+', 'Security rating']] }
];
const roles = ['Laravel specialist', 'Flutter developer', 'freelancer', 'problem solver'];

/* ---------- render ---------- */
const chips = list => `<div class="chips">${list.map(t => `<span>${esc(t)}</span>`).join('')}</div>`;
$('#projects').innerHTML = projects.map((p, i) => `
  <article class="proj" data-i="${i}">
    <button class="proj-media" type="button" data-open="${i}" aria-label="Open ${esc(p.name)}">
      <img src="img/${p.img}-${p.w[0]}.webp" srcset="img/${p.img}-${p.w[0]}.webp ${p.w[0]}w, img/${p.img}-${p.w[1]}.webp ${p.w[1]}w" sizes="(max-width:820px) 100vw, 58vw" alt="${esc(p.name)} shown on several devices" loading="lazy" decoding="async">
    </button>
    <div class="proj-info">
      <p class="proj-cat">${esc(p.cat)}${p.isNew ? '<span class="badge">New</span>' : ''}</p>
      <h3>${esc(p.name)}</h3>
      <p class="proj-tag">${esc(p.tag)}</p>
      <p class="sum">${esc(p.sum)}</p>
      ${chips(p.tech)}
      <div class="proj-actions">
        <button class="textlink" type="button" data-open="${i}">Case study <span aria-hidden="true">→</span></button>
        ${p.url ? `<a class="textlink" href="${esc(p.url)}" target="_blank" rel="noopener">Live site <span aria-hidden="true">↗</span></a>` : ''}
      </div>
    </div>
  </article>`).join('');

$('#skills').innerHTML = skills.map(([n, v], i) => `
  <div class="skill r" data-r="up" style="--d:${(i % 2) * .08}s">
    <div class="bar-top">${esc(n)}<span data-count="${v}">0%</span></div>
    <div class="bar"><i style="--w:${v}%;--d:${.15 + i * .06}s"></i></div>
  </div>`).join('');

$('#cards').innerHTML = services.map(([ic, t, d], i) => `
  <article class="card r" data-r="up" style="--d:${(i % 3) * .08}s">
    <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon[ic]}</svg>
    <h3>${esc(t)}</h3><p>${esc(d)}</p>
  </article>`).join('');

$('#process').innerHTML = process.map(([t, d], i) => `
  <li class="step r" data-r="up" style="--d:${i * .1}s"><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('');

$('#caseList').innerHTML = cases.map((c, i) => `
  <article class="case r" data-r="up" style="--d:${i * .08}s">
    ${chips(c.tech)}
    <h3>${esc(c.title)}</h3>
    <dl>
      <div><dt>Challenge</dt><dd>${esc(c.challenge)}</dd></div>
      <div><dt>Solution</dt><dd><ul>${c.solution.map(s => `<li>${esc(s)}</li>`).join('')}</ul></dd></div>
    </dl>
    <div class="results">${c.results.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>
  </article>`).join('');

/* marquee: duplicate for a seamless loop */
const track = $('.marquee-track');
track.innerHTML += track.innerHTML;
$$('span', track).slice(track.children.length / 2).forEach(s => s.setAttribute('aria-hidden', 'true'));

/* ---------- intro ---------- */
const start = performance.now();
const finishIntro = () => {
  document.body.classList.add('ready');
  document.body.classList.remove('loading');
  setTimeout(() => document.body.classList.add('done'), 1300);
};
if (reduce) { document.body.classList.add('ready', 'done'); document.body.classList.remove('loading'); }
else {
  const heroImg = $('.hero-media img');
  const go = () => setTimeout(finishIntro, Math.max(0, 1100 - (performance.now() - start)));
  const imgReady = heroImg.complete ? Promise.resolve() : new Promise(r => { heroImg.addEventListener('load', r, { once: true }); heroImg.addEventListener('error', r, { once: true }); });
  Promise.race([Promise.all([imgReady, document.fonts ? document.fonts.ready : 0]), new Promise(r => setTimeout(r, 2500))]).then(go);
}

/* ---------- reveals ---------- */
const countUp = el => {
  const end = +el.dataset.count; const t0 = performance.now(); const dur = 1400;
  const tick = t => { const k = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(end * e) + '%'; if (k < 1) requestAnimationFrame(tick); };
  if (reduce) el.textContent = end + '%'; else requestAnimationFrame(tick);
};
const revealIO = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    const el = e.target;
    el.classList.add('in');
    $$('[data-count]', el).forEach(countUp);
    revealIO.unobserve(el);
  }
}, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
$$('.r, .proj, .head, .about-text .big, .contact .huge').forEach(el => revealIO.observe(el));

/* ---------- scroll effects ---------- */
const bar = $('.progress');
const top = $('.top');
const heroMedia = $('.hero-media');
const heroIn = $('.hero-in');
const hero = $('#hero');
const speeds = $$('[data-speed]');
const projImgs = $$('.proj-media img');
const processEl = $('#process');
const tlLine = $('.tl-line');
const timeline = $('.timeline');
let lastY = scrollY, ticking = false;

const prog = (el, startAt = .85, endAt = .35) => {
  const r = el.getBoundingClientRect(); const h = innerHeight;
  return Math.min(1, Math.max(0, (h * startAt - r.top) / (r.height + h * (startAt - endAt))));
};

const onScroll = () => {
  ticking = false;
  const y = scrollY, h = innerHeight;
  const max = document.documentElement.scrollHeight - h;
  bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  top.classList.toggle('solid', y > 40);
  top.classList.toggle('hide', y > h * .8 && y > lastY + 4 && !document.body.classList.contains('menu-open'));
  if (y < lastY - 4) top.classList.remove('hide');
  lastY = y;
  if (reduce) return;
  if (y < h * 1.1) {
    const p = Math.min(1, y / hero.offsetHeight);
    heroMedia.style.transform = `translate3d(0,${p * 22}%,0) scale(${1 + p * .08})`;
    heroMedia.style.opacity = String(1 - p * .5);
    heroIn.style.transform = `translate3d(0,${-p * 90}px,0)`;
    heroIn.style.opacity = String(Math.max(0, 1 - p * 1.4));
  }
  for (const el of speeds) {
    const r = el.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > h) continue;
    const off = (r.top + r.height / 2 - h / 2) * +el.dataset.speed;
    el.style.transform = `translate3d(0,${off}px,0)`;
  }
  for (const img of projImgs) {
    const r = img.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > h) continue;
    const off = (r.top + r.height / 2 - h / 2) * -.06;
    img.style.translate = `0 ${off}px`;
  }
  processEl.style.setProperty('--p', prog(processEl, .9, .5).toFixed(3));
  tlLine.style.setProperty('--p', prog(timeline, .8, .5).toFixed(3));
};
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);
onScroll();
if (reduce) { processEl.style.setProperty('--p', 1); tlLine.style.setProperty('--p', 1); }

/* active nav link */
const navLinks = $$('.links a');
const navIO = new IntersectionObserver(entries => {
  for (const e of entries) if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}, { rootMargin: '-45% 0px -50% 0px' });
['work', 'about', 'services', 'experience'].forEach(id => navIO.observe(document.getElementById(id)));

/* ---------- rotating role ---------- */
const roleEl = $('.role');
let ri = 0;
if (!reduce) setInterval(() => {
  if (document.hidden) return;
  roleEl.classList.add('out');
  setTimeout(() => {
    ri = (ri + 1) % roles.length;
    roleEl.textContent = roles[ri];
    roleEl.classList.remove('out'); roleEl.classList.add('pre');
    void roleEl.offsetWidth;
    roleEl.classList.remove('pre');
  }, 550);
}, 2600);

/* ---------- menu ---------- */
const menuBtn = $('.menu-btn'), menu = $('#menu');
const setMenu = open => {
  document.body.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.setAttribute('aria-hidden', !open);
  document.body.style.overflow = open ? 'hidden' : '';
};
menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
$$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) setMenu(false); });

/* ---------- cursor, magnetic buttons, card spotlight ---------- */
if (fine && !reduce) {
  const cur = $('.cursor');
  let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; cur.classList.add('on'); }, { passive: true });
  document.addEventListener('pointerleave', () => cur.classList.remove('on'));
  const loop = () => { cx += (tx - cx) * .18; cy += (ty - cy) * .18; cur.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(loop); };
  loop();
  document.addEventListener('pointerover', e => cur.classList.toggle('big', !!e.target.closest('.proj-media')));

  $$('.magnetic').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
  $$('.card').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', `${e.clientX - r.left}px`);
    c.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));
}

/* ---------- project detail with shared-image transition ---------- */
const dlg = $('#detail');
const dImg = $('#dImg');
let fromImg = null;
const fill = p => {
  dImg.src = `img/${p.img}-${p.w[1]}.webp`;
  dImg.alt = `${p.name} shown on several devices`;
  $('#dCat').textContent = p.cat;
  $('#dTitle').textContent = p.name;
  $('#dTag').textContent = p.tag;
  $('#dOverview').textContent = p.overview;
  $('#dFeatures').innerHTML = p.features.map(f => `<li>${esc(f)}</li>`).join('');
  $('#dEng').textContent = p.eng;
  $('#dTech').innerHTML = p.tech.map(t => `<span>${esc(t)}</span>`).join('');
  $('#dGallery').innerHTML = p.gallery.map(g => `<img src="img/${g}" alt="Another view of ${esc(p.name)}" loading="lazy">`).join('');
  const link = $('#dLink');
  link.hidden = !p.url;
  if (p.url) link.href = p.url;
};
const canVT = !!document.startViewTransition && !reduce;
const openProject = i => {
  const p = projects[i];
  fromImg = $(`.proj[data-i="${i}"] .proj-media img`);
  if (canVT) {
    fromImg.style.viewTransitionName = 'shot';
    dlg.classList.add('vt');
    const t = document.startViewTransition(() => {
      fromImg.style.viewTransitionName = '';
      dImg.style.viewTransitionName = 'shot';
      fill(p); dlg.showModal(); dlg.scrollTop = 0;
    });
    t.finished.finally(() => { dImg.style.viewTransitionName = ''; dlg.classList.remove('vt'); });
  } else { fill(p); dlg.showModal(); dlg.scrollTop = 0; }
};
const closeProject = () => {
  if (!dlg.open) return;
  if (canVT && fromImg && dlg.scrollTop < 200) {
    dImg.style.viewTransitionName = 'shot';
    dlg.classList.add('vt');
    const t = document.startViewTransition(() => {
      dImg.style.viewTransitionName = '';
      fromImg.style.viewTransitionName = 'shot';
      dlg.close();
    });
    t.finished.finally(() => { fromImg.style.viewTransitionName = ''; dlg.classList.remove('vt'); });
  } else if (!reduce) {
    dlg.classList.add('closing');
    setTimeout(() => { dlg.classList.remove('closing'); dlg.close(); }, 380);
  } else dlg.close();
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-open]');
  if (b) openProject(+b.dataset.open);
});
$('.d-close').addEventListener('click', closeProject);
dlg.addEventListener('click', e => { if (e.target === dlg) closeProject(); });
dlg.addEventListener('cancel', e => { e.preventDefault(); closeProject(); });

/* ---------- contact ---------- */
$$('.copy').forEach(b => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; }
  catch { b.textContent = 'Select the address to copy'; }
  setTimeout(() => { b.textContent = 'Copy'; }, 2200);
}));
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target; let ok = true;
  $$('input, textarea', f).forEach(el => { const bad = !el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value)); el.classList.toggle('bad', bad); if (bad) ok = false; });
  const note = $('#formNote');
  if (!ok) { note.textContent = 'Please fill in every field with a valid email.'; return; }
  const body = `${f.message.value}\n\n${f.name.value} (${f.email.value})`;
  location.href = `mailto:tariqmadhoon@gmail.com?subject=${encodeURIComponent(f.subject.value)}&body=${encodeURIComponent(body)}`;
  note.textContent = 'Your email app should open with the message ready. If it does not, write to tariqmadhoon@gmail.com.';
});
}
