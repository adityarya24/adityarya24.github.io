// Product screens on a gentle inward curve: they drift, and can be dragged.
(() => {
  const reel = document.getElementById('reel');
  const base = [...reel.children];
  base.forEach(c => { const d = c.cloneNode(true); d.setAttribute('aria-hidden', 'true'); d.tabIndex = -1; reel.append(d); });
  const cards = [...reel.children], n = cards.length;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pos = 0, last = 0, drag = null, moved = 0, hold = false, seen = true;
  function draw() {
    const w = cards[0].offsetWidth, step = w * 1.06;
    cards.forEach((c, i) => {
      let k = (((i - pos + n / 2) % n) + n) % n - n / 2;
      const a = Math.max(-1.6, Math.min(1.6, k));
      c.style.transform = `translate3d(${k * step}px,0,${Math.abs(a) * 70}px) rotateY(${-a * 17}deg)`;
      c.style.visibility = Math.abs(k) > 2.6 ? 'hidden' : 'visible';
    });
  }
  function tick(t) {
    const dt = Math.min(50, t - last); last = t;
    if (!drag && !hold && !still && seen) { pos += dt * 0.00009; draw(); }
    requestAnimationFrame(tick);
  }
  reel.addEventListener('pointerdown', e => { drag = { x: e.clientX, p: pos }; moved = 0; });
  addEventListener('pointermove', e => { if (!drag) return; moved = Math.abs(e.clientX - drag.x); pos = drag.p - (e.clientX - drag.x) / (cards[0].offsetWidth * 1.06); draw(); });
  ['pointerup', 'pointercancel'].forEach(v => addEventListener(v, () => { drag = null; }));
  reel.addEventListener('click', e => { if (moved > 6) e.preventDefault(); }, true);
  reel.addEventListener('dragstart', e => e.preventDefault());
  reel.addEventListener('mouseenter', () => { hold = true; });
  reel.addEventListener('mouseleave', () => { hold = false; });
  reel.addEventListener('focusin', e => { const i = base.indexOf(e.target); if (i > -1 && e.target.matches(':focus-visible')) { hold = true; pos = i; reel.scrollLeft = 0; draw(); } });
  reel.addEventListener('focusout', () => { hold = false; });
  new IntersectionObserver(x => { seen = x[0].isIntersecting; }).observe(reel);
  if (still) reel.querySelectorAll('video').forEach(v => { v.autoplay = false; v.pause(); });
  addEventListener('resize', draw); draw(); requestAnimationFrame(tick);
})();
