/* Effets propres à Stratygo. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles, les mesures
   et la bibliothèque d'effets (posés par attributs dans les pages). Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, boucle, versObjet } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Déclencheur lié au défilement, sur la section (jamais sur un élément en cours d'apparition). */
function auDefilement(section, tl, { start = 'top 82%', end = 'top 30%', scrub = 0.6 } = {}) {
  if (!section || !ST()) return;
  ST().create({ trigger: section, start, end, scrub, animation: tl, invalidateOnRefresh: true });
}

/* ===== Le moment de l'accueil : la tournée ===== */
const L = 5600, LOIN = 4200, PORTES = [1250, 2250, 3250, 4250];
function tournee() {
  const sec = $('.tournee');
  if (!sec || !gsap || !ST()) return;
  const fen = $('.rue-fenetre', sec), rue = $('.rue', sec), vend = $('.vendeur', sec), loin = $('.rue-loin', sec);
  const fiches = $$('.fiche', sec), cases = $$('[data-case]', sec), etatEl = $('[data-carnet-etat]', sec);
  const nuages = $$('.nuage', sec);
  const m = { s: 0.4, W: 1000, V: 300, vw: 50, f: 0.4 };
  const mesurer = () => {
    m.s = fen.clientHeight / 1000;
    m.W = fen.clientWidth;
    m.V = m.W * (window.matchMedia('(max-width: 760px)').matches ? 0.36 : 0.34);
    m.vw = vend.getBoundingClientRect().width || m.s * 120;
    /* Le plan lointain défile moins vite, sans jamais montrer son bord. */
    const course = Math.max(1, L * m.s - m.W);
    m.f = Math.max(0, Math.min(0.42, (LOIN * m.s - m.W) / course));
  };
  mesurer();
  const p = { u: 640 };
  const camera = (u) => Math.min(0, Math.max(m.W - L * m.s, m.V - u * m.s));
  const arrets = [640, ...PORTES.map((d) => d - 110), 4900];
  const marches = [], frappes = [], ouvertures = [];
  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  tl.set(p, { u: arrets[0] }, 0).set(sec, { '--p1': 0, '--p2': 0, '--p3': 0, '--p4': 0 }, 0);
  let t = 0.45;
  for (let i = 1; i <= 5; i++) {
    tl.fromTo(p, { u: arrets[i - 1] }, { u: arrets[i], duration: 1.2, ease: 'power1.inOut', immediateRender: false }, t);
    marches.push([t, t + 1.2]);
    t += 1.2;
    if (i <= 4) {
      /* Il frappe (bulle « Toc toc ! »), puis la porte s'ouvre et la lumière se répand sur le trottoir. */
      frappes.push([t, t + 0.45]);
      t += 0.45;
      ouvertures.push(t);
      tl.fromTo(sec, { [`--p${i}`]: 0 }, { [`--p${i}`]: 1, duration: 0.35, ease: 'power2.out', immediateRender: false }, t);
      t += 1.05;
    }
  }
  const fin = t - 0.25;
  tl.to({}, { duration: 0.7 }, t);

  let actif = -1, bulle = 0, frappe = false;
  const majFiche = (tt) => {
    let k = 0;
    ouvertures.forEach((o, i) => { if (tt >= o - 0.05) k = i + 1; });
    if (tt >= fin) k = 5;
    let b = 0;
    frappes.forEach(([a], i) => { if (tt >= a - 0.02 && tt < ouvertures[i] + 0.5) b = i + 1; });
    const f = frappes.some(([a, z]) => tt >= a && tt < z);
    if (b !== bulle) { bulle = b; sec.dataset.toc = String(b); }
    if (f !== frappe) { frappe = f; vend.classList.toggle('frappe', f); }
    if (k === actif) return;
    actif = k;
    fiches.forEach((fi, i) => fi.classList.toggle('actif', i === k));
    cases.forEach((c, i) => c.classList.toggle('coche', i < Math.min(k, 4)));
    const d = etatEl.dataset;
    etatEl.textContent = k === 0 ? d.depart : k === 5 ? d.fin : `${d.porte} ${k}\u00a0${d.sur}`;
  };
  const placer = () => {
    const u = p.u, tt = tl.time();
    const cam = camera(u);
    rue.style.transform = `translate3d(${cam.toFixed(1)}px,0,0)`;
    if (loin) loin.style.transform = `translate3d(${(cam * m.f).toFixed(1)}px,0,0)`;
    vend.style.transform = `translate3d(${(u * m.s - m.vw / 2).toFixed(1)}px,0,0)`;
    const enMarche = marches.some(([a, b]) => tt > a + 0.02 && tt < b - 0.02);
    const phase = u / 30;
    vend.style.setProperty('--pas', enMarche ? (Math.sin(phase) * 24).toFixed(1) : '0');
    vend.style.setProperty('--sautille', enMarche ? (-Math.abs(Math.sin(phase)) * 4).toFixed(1) : '0');
    majFiche(tt);
  };
  tl.eventCallback('onUpdate', placer);
  ST().addEventListener('refreshInit', mesurer);
  ST().create({ trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.5, animation: tl, invalidateOnRefresh: true, onRefresh: placer });
  placer();
  /* Les nuages passent tout seuls, même à l'arrêt ; la boucle ne tourne qu'à l'écran. */
  const vit = [14, 9, 11, 7];
  boucle($('.ciel', sec), (dt, temps) => {
    const W = m.W + 400;
    nuages.forEach((n, i) => { const x = ((temps * vit[i] * 3 + i * W / 4) % W) - 200; n.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`; });
  });
}

/* ===== Petites animations de l'accueil ===== */
function atouts() {
  const sec = $('.pourquoi');
  if (!sec || !gsap) return;
  const tl = gsap.timeline();
  const jauge = $('.jauge', sec), troph = $('.trophee', sec), sign = $('.trait-signature', sec), marches = $('.marches', sec), point = $('.marche-point', sec);
  if (jauge) tl.fromTo(jauge, { scaleY: 0.35 }, { scaleY: 1.12, transformOrigin: '50% 100%', duration: 1, ease: 'power2.out' }, 0);
  if (troph) tl.fromTo(troph, { y: 46 }, { y: 0, duration: 0.8, ease: 'back.out(2)' }, 0.1);
  if (sign) tl.fromTo(sign, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9 }, 0.2);
  if (marches) tl.fromTo(marches, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8 }, 0.25);
  if (point) tl.fromTo(point, { scale: 0 }, { scale: 1, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)' }, 1);
  auDefilement(sec, tl, { start: 'top 75%', end: 'top 15%' });
}

function badges() {
  const sec = $('.postes');
  if (!sec || !gsap) return;
  const tl = gsap.timeline();
  const rot = window.matchMedia('(max-width: 860px)').matches ? 0 : -9;
  $$('.badge', sec).forEach((b, i) => {
    tl.fromTo($('.badge-cordon', b), { scaleY: 0 }, { scaleY: 1, duration: 0.4 }, i * 0.18)
      .fromTo($('.badge-carte', b), { y: -90, rotation: rot }, { y: 0, rotation: 0, duration: 0.9, ease: 'elastic.out(1, .45)' }, i * 0.18 + 0.15);
  });
  auDefilement(sec, tl, { start: 'top 80%', end: 'top 20%' });
}

function tampons() {
  const sec = $('.marques');
  if (!sec || !gsap) return;
  const tl = gsap.timeline();
  $$('.tampons li', sec).forEach((li, i) => {
    tl.fromTo(li, { scale: 1.5, rotation: -10 + i * 6 }, { scale: 1, rotation: 0, duration: 0.45, ease: 'power3.in' }, i * 0.22);
  });
  auDefilement(sec, tl, { start: 'top 75%', end: 'top 25%' });
}

function voiture() {
  const sec = $('.appel'), route = $('.appel-route');
  if (!sec || !route || !gsap) return;
  const tl = gsap.timeline();
  tl.fromTo(route, { xPercent: -55, skewX: 0 }, { xPercent: 4, skewX: -3, duration: 0.8, ease: 'power2.out' })
    .to(route, { xPercent: 0, skewX: 0, duration: 0.25, ease: 'power2.inOut' });
  auDefilement(sec, tl, { start: 'top 85%', end: 'top 30%' });
}

/* La vapeur de la tasse et la photo de l'ouverture bougent en CSS ; la tasse se balance doucement. */
function tasse() {
  const t = $('.tasse');
  if (!t || !gsap) return;
  boucle(t, (dt, temps) => { t.style.transform = `rotate(${(Math.sin(temps * 1.6) * 4).toFixed(2)}deg)`; });
}

/* ===== Candidature en trois étapes ===== */
function candidature() {
  const f = $('[data-etapes]');
  if (!f) return;
  const etapes = $$('[data-etape]', f), reperes = $$('[data-etape-repere]');
  const recap = (n) => $(`[data-recap="${n}"]`);
  let i = 0;
  const majRecap = () => {
    const p = $('input[name="poste"]:checked', f);
    if (p && recap('poste')) recap('poste').textContent = p.closest('.choix').querySelector('b').textContent;
    ['ville', 'dispo'].forEach((n) => { const ch = f.elements[n]; if (ch && recap(n)) recap(n).textContent = ch.value ? (n === 'dispo' ? new Date(ch.value + 'T12:00').toLocaleDateString('fr-FR') : ch.value) : '·'; });
  };
  const montrer = (n) => {
    etapes.forEach((e, k) => { e.hidden = k !== n; });
    reperes.forEach((r, k) => { r.classList.toggle('courante', k === n); r.classList.toggle('faite', k < n); });
    i = n;
    const lg = $('legend', etapes[n]);
    if (lg) { lg.tabIndex = -1; lg.focus({ preventScroll: true }); }
    window.ScrollTrigger && window.ScrollTrigger.refresh();
  };
  const valide = () => {
    let ok = true;
    $$('[required]', etapes[i]).forEach((ch) => {
      const vide = !(ch.value || '').trim();
      ch.setAttribute('aria-invalid', vide ? 'true' : 'false');
      if (vide && ok) { ch.focus(); ok = false; }
    });
    return ok;
  };
  f.addEventListener('click', (e) => {
    if (e.target.closest('[data-suivant]') && valide()) montrer(Math.min(i + 1, etapes.length - 1));
    if (e.target.closest('[data-precedent]')) montrer(Math.max(i - 1, 0));
  });
  f.addEventListener('input', majRecap);
  f.addEventListener('change', majRecap);
  majRecap();
  if (location.hash === '#candidature' && new URLSearchParams(location.search).get('poste')) majRecap();
}

/* ===== Quel poste vous ressemble ? ===== */
function quiz() {
  const z = $('[data-quiz]');
  if (!z) return;
  const qs = $$('[data-quiz-question]', z), points = $$('[data-quiz-point]'), res = $('[data-quiz-resultat]', z);
  const votes = [];
  let i = 0, choisi = 'commercial';
  const montrer = (n) => {
    qs.forEach((q, k) => { q.hidden = k !== n; });
    points.forEach((p, k) => { p.classList.toggle('courant', k === n); p.classList.toggle('fait', k < n); });
    const q = qs[n];
    if (q && gsap) gsap.fromTo($$('.quiz-reponse', q), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.06, ease: 'power2.out' });
  };
  const conclure = () => {
    const ordre = ['commercial', 'manager', 'adv'];
    const compte = Object.fromEntries(ordre.map((p) => [p, votes.filter((v) => v === p).length]));
    const max = Math.max(...Object.values(compte));
    const gagnants = ordre.filter((p) => compte[p] === max);
    choisi = gagnants[0];
    qs.forEach((q) => { q.hidden = true; });
    points.forEach((p) => { p.classList.remove('courant'); p.classList.add('fait'); });
    $$('[data-quiz-poste]', res).forEach((e) => { e.hidden = e.dataset.quizPoste !== choisi; });
    $('[data-quiz-egalite]', res).hidden = gagnants.length < 2;
    res.hidden = false;
    res.focus({ preventScroll: true });
    if (gsap) {
      gsap.fromTo($('.badge-cordon', res), { scaleY: 0 }, { scaleY: 1, duration: 0.35, ease: 'power2.out' });
      gsap.fromTo($('.quiz-badge', res), { y: -80, rotation: -8 }, { y: 0, rotation: 0, duration: 1, ease: 'elastic.out(1, .45)', delay: 0.15 });
    }
    window.ScrollTrigger && window.ScrollTrigger.refresh();
  };
  z.addEventListener('click', (e) => {
    const r = e.target.closest('.quiz-reponse');
    if (r) {
      votes[i] = r.dataset.poste;
      r.classList.add('choisie');
      setTimeout(() => { i += 1; if (i < qs.length) montrer(i); else conclure(); }, 220);
      return;
    }
    if (e.target.closest('[data-quiz-recommencer]')) {
      votes.length = 0; i = 0; res.hidden = true;
      $$('.quiz-reponse.choisie', z).forEach((b) => b.classList.remove('choisie'));
      montrer(0); window.ScrollTrigger && window.ScrollTrigger.refresh();
      $('.quiz-reponse', qs[0]).focus({ preventScroll: true });
      return;
    }
    if (e.target.closest('[data-quiz-postuler]')) {
      const radio = document.querySelector(`input[name="poste"][value="${choisi}"]`);
      if (radio) { radio.checked = true; radio.dispatchEvent(new Event('change', { bubbles: true })); }
    }
  });
}

/* ===== Pages intérieures ===== */
function escalierCarriere() {
  const sec = $('.carriere');
  if (!sec || !gsap) return;
  const tl = gsap.timeline();
  const trace = $('.carriere-trace', sec);
  if (trace) tl.fromTo(trace, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1 }, 0);
  $$('.carriere-marche', sec).forEach((m, i) => tl.fromTo(m, { y: 40 }, { y: 0, duration: 0.5, ease: 'back.out(1.8)' }, 0.15 + i * 0.25));
  auDefilement(sec, tl, { start: 'top 75%', end: 'top 20%' });
}

function methode() {
  const sec = $('.methode');
  if (!sec || !gsap) return;
  const tl = gsap.timeline();
  const fil = $('.methode-fil', sec);
  if (fil) tl.fromTo(fil, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 1 }, 0);
  $$('.methode-pastille', sec).forEach((p, i) => tl.fromTo(p, { scale: 0.2 }, { scale: 1, duration: 0.3, ease: 'back.out(3)' }, 0.1 + i * 0.2));
  auDefilement(sec, tl, { start: 'top 75%', end: 'top 25%' });
}

function billets() {
  const sec = $('.challenges');
  if (!sec || !gsap) return;
  const tl = gsap.timeline();
  $$('.billet', sec).forEach((b, i) => tl.fromTo(b, { rotationX: -88 }, { rotationX: 0, duration: 0.5, ease: 'power2.out', transformPerspective: 700, transformOrigin: '50% 0' }, i * 0.1));
  auDefilement(sec, tl, { start: 'top 80%', end: 'top 20%' });
}

function frise() {
  const sec = $('.frise');
  if (!sec || !gsap) return;
  const tl = gsap.timeline();
  const trait = $('.frise-trait', sec);
  if (trait) tl.fromTo(trait, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 1 }, 0);
  $$('.frise-point', sec).forEach((p, i) => tl.fromTo(p, { scale: 0 }, { scale: 1, duration: 0.25, ease: 'back.out(3)' }, 0.1 + i * 0.25));
  auDefilement(sec, tl, { start: 'top 75%', end: 'top 30%' });
}

function coeur() {
  const c = $('.care-coeur');
  if (!c || !gsap) return;
  const tl = gsap.timeline();
  tl.fromTo($('.coeur-plein', c), { scaleY: 0 }, { scaleY: 1, transformOrigin: '50% 100%', duration: 1 });
  auDefilement(c.closest('section'), tl, { start: 'top 75%', end: 'top 25%' });
}

function planContact() {
  const s = $('.plan-contact');
  if (!s || !gsap) return;
  const traits = $$('.plan-rue', s), epingle = $('.plan-epingle', s);
  gsap.set(traits, { strokeDashoffset: 1 });
  boucle(s, (dt, t) => { if (epingle) epingle.style.transform = `translateY(${(-Math.abs(Math.sin(t * 2.2)) * 10).toFixed(1)}px)`; });
  window.addEventListener('socle:ouverte', () => {}, { once: true });
  return () => gsap.to(traits, { strokeDashoffset: 0, duration: 1.4, stagger: 0.08, ease: 'power2.out' });
}

function chiffreRoule() {
  const el = $('.metiers-chiffre b');
  if (!el || !gsap) return null;
  return () => {
    const fin = 83000, o = { v: 0 };
    gsap.to(o, { v: fin, duration: 1.4, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('fr-FR').replace(/\s/g, '\u00a0'); } });
  };
}

let lancerPlan = null, lancerChiffre = null;
const apresOuverture = () => { lancerPlan && lancerPlan(); lancerChiffre && lancerChiffre(); };

/* Titre de l'ouverture de l'accueil : les lignes montent de leur masque, puis la classe pose les lève. */
function titreAccueil(tl, a) {
  const lignes = $$('.hero-ligne');
  if (!lignes.length) return;
  const h1 = $('.hero-titre');
  tl.fromTo(lignes, { clipPath: 'inset(0 0 100% 0)', y: '0.4em' }, { clipPath: 'inset(0 0 -20% 0)', y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' }, a)
    .call(() => { h1.classList.add('pose'); gsap.set(lignes, { clearProps: 'clipPath,transform' }); }, null, a + 0.95);
  const trait = $('.souligne');
  if (trait) tl.fromTo(trait, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' }, a + 0.55);
}

demarrer({
  preparer() {
    tournee(); atouts(); badges(); tampons(); voiture(); tasse();
    escalierCarriere(); methode(); billets(); frise(); coeur(); candidature(); quiz();
    lancerPlan = planContact(); lancerChiffre = chiffreRoule();
  },
  /* Intro : une porte rouge se trace, le logo apparaît, la porte glisse jusqu'à celle de la page et le panneau s'ouvre sur elle. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.op-cadre', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.inOut' }, 0.05)
      .fromTo('.op-battant', { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: 'power2.out' }, 0.42)
      .fromTo('.ouverture-nom, .ouverture-ligne', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.08 }, 0.3)
      .to('.ouverture-nom, .ouverture-ligne', { opacity: 0, duration: 0.2 }, 0.85);
    versObjet(tl, { a: 0.9, duree: 0.45, ouverture: 0.75 });
    titreAccueil(tl, 1.55);
    tl.call(apresOuverture, null, 2.1);
    return tl;
  },
  etatFinal() {
    const h1 = $('.hero-titre');
    if (h1) h1.classList.add('pose');
    if (gsap) gsap.set('.hero-ligne', { clearProps: 'clipPath,transform' });
    $$('.plan-rue').forEach((t) => { t.style.strokeDashoffset = '0'; });
    const trait = $('.souligne');
    if (trait) trait.style.strokeDashoffset = '0';
  },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline();
    titreAccueil(tl, 0.15);
    tl.call(apresOuverture, null, 0.4);
  },
});
