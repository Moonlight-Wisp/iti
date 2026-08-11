/* ============================================================
   ÌTÌ — Charte de marque
   Trois comportements, pas un de plus :
   la courbe se trace, les blocs entrent, l'en-tête suit.
   ============================================================ */

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── L'ouverture ────────────────────────────────────────────
   Les deux accents se referment sur le T. On attend la fonte,
   sinon le signe s'anime dans la police de secours puis saute. */
const open = () => document.body.classList.add('ready');
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(open);
  setTimeout(open, 900); // filet de sécurité si la fonte traîne
} else {
  open();
}

/* ── Les entrées ────────────────────────────────────────────
   Marquées ici plutôt que dans le HTML : la structure du
   document n'a pas à porter les classes d'animation. */
const RISERS = [
  '.band', '.sec-head', '.creed', '.vows li', '.sign', '.dont li',
  '.scale-strip', '.scale-keys li', '.ratio', '.face', '.logbook',
  '.swap li', '.rules li', '.mock', '.tile', '.foot-in',
];

const risers = document.querySelectorAll(RISERS.join(','));
risers.forEach((el, i) => {
  el.classList.add('up');
  // Décalage court entre voisins d'une même rangée : au-delà de
  // 80 ms l'ensemble commence à traîner.
  el.style.transitionDelay = `${(i % 4) * 55}ms`;
});

const seen = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('seen');
      obs.unobserve(entry.target);
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -8% 0px' }
);
risers.forEach((el) => seen.observe(el));

/* ── La courbe ──────────────────────────────────────────────
   Le tracé se remplit à la progression du document. La
   longueur est mesurée sur le chemin réel, jamais devinée. */
const line = document.querySelector('.rail-line');
const dots = [...document.querySelectorAll('.rail-dots circle')];

let len = 0;
if (line) {
  len = line.getTotalLength();
  line.style.strokeDasharray = `${len}`;
  line.style.strokeDashoffset = `${len}`;
}

/* ── L'en-tête et la phase courante ─────────────────────────── */
const head = document.querySelector('.head');
const phaseOut = document.querySelector('[data-phase]');
const links = [...document.querySelectorAll('.head-nav a')];
const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));

const PHASES = [
  ['manifeste', 'Point de bascule'],
  ['signe', 'Séchage'],
  ['palette', 'Maillard'],
  ['typographie', '1er crack'],
  ['voix', 'Développement'],
  ['situation', 'Drop'],
];

let phaseNow = 'Charge';

const paint = () => {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

  if (line) line.style.strokeDashoffset = `${len * (1 - progress)}`;
  dots.forEach((d) => {
    d.classList.toggle('lit', progress >= parseFloat(d.dataset.at));
  });

  head.classList.toggle('stuck', y > 40);
};

/* Un seul passage par frame, quel que soit le nombre
   d'événements de scroll reçus. */
let queued = false;
const onScroll = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    paint();
    queued = false;
  });
};

paint();
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });

/* La section courante : lue à la bande médiane de l'écran,
   pas au bord — sinon deux sections s'allument ensemble. */
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;

      links.forEach((a) => a.classList.remove('on'));
      byId.get(id)?.classList.add('on');

      const found = PHASES.find(([key]) => key === id);
      const next = found ? found[1] : 'Charge';
      if (phaseOut && next !== phaseNow) {
        phaseNow = next;
        phaseOut.textContent = next;
      }
    });
  },
  { rootMargin: '-46% 0px -48% 0px' }
);
document.querySelectorAll('section[id]').forEach((s) => spy.observe(s));

/* Repasser en « Charge » quand on remonte au-dessus de la
   première section observée. */
const heroSpy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.remove('on'));
      if (phaseOut && phaseNow !== 'Charge') {
        phaseNow = 'Charge';
        phaseOut.textContent = 'Charge';
      }
    });
  },
  { rootMargin: '-46% 0px -48% 0px' }
);
const hero = document.querySelector('.hero');
if (hero) heroSpy.observe(hero);

/* Le mouvement réduit désactive le tracé progressif : la
   courbe est posée d'emblée, entière. */
if (reduced && line) {
  line.style.strokeDasharray = 'none';
  line.style.strokeDashoffset = '0';
  dots.forEach((d) => d.classList.add('lit'));
}
