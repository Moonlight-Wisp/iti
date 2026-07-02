/* ÌTÌ — brand guide interactions (kept intentionally light) */

// Reveal on scroll — IntersectionObserver so anchor jumps never leave
// content stuck hidden.
const revealables = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      obs.unobserve(entry.target);
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
);
revealables.forEach((el) => io.observe(el));

// Condense the header once the hero is scrolled past.
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Highlight the current section in the nav.
const navLinks = [...document.querySelectorAll('.site-nav a')];
const byId = new Map(navLinks.map((a) => [a.getAttribute('href').slice(1), a]));
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const link = byId.get(entry.target.id);
      if (link && entry.isIntersecting) {
        navLinks.forEach((a) => a.classList.remove('active'));
        link.classList.add('active');
      }
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);
document.querySelectorAll('section[id]').forEach((s) => spy.observe(s));
