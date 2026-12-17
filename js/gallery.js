(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const canHover = window.matchMedia('(hover: hover)');

  document.querySelectorAll('.gallery-card').forEach(card => {
    const strip = card.querySelector('.gallery-strip');
    const photoCount = strip.querySelectorAll('.gallery-photo').length;
    if (photoCount < 2) return;

    let width = strip.clientWidth;
    let current = 0;
    function syncCurrent() {
      if (!width || width !== strip.clientWidth) return;
      current = Math.max(0, Math.min(Math.round(strip.scrollLeft / width), photoCount - 1));
    }
    if ('onscrollend' in strip) {
      strip.addEventListener('scrollend', syncCurrent);
    } else {
      // Without scrollend (older Safari), wait for scrolling to settle so a quick
      // second click is not undone by a position read mid-animation.
      let settle;
      strip.addEventListener('scroll', () => {
        window.clearTimeout(settle);
        settle = window.setTimeout(syncCurrent, 150);
      }, { passive: true });
    }

    // Keep the same photo when the grid switches between one and two columns.
    new ResizeObserver(() => {
      if (width === strip.clientWidth) return;
      width = strip.clientWidth;
      strip.scrollLeft = current * width;
    }).observe(strip);

    function move(step) {
      const next = (current + step + photoCount) % photoCount;
      const wrap = current + step !== next;
      current = next;
      strip.scrollTo({ left: next * width, behavior: reducedMotion.matches || wrap ? 'auto' : 'smooth' });
    }

    function advance() {
      if (reducedMotion.matches || document.hidden || (canHover.matches && card.matches(':hover'))) return;
      if (card.matches(':active') || card.querySelector(':focus-visible')) return;
      const bounds = strip.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      move(1);
    }

    let timer;
    function restartTimer() {
      window.clearInterval(timer);
      timer = window.setInterval(advance, 5000);
    }

    card.querySelector('.gallery-prev').addEventListener('click', () => move(-1));
    card.querySelector('.gallery-next').addEventListener('click', () => move(1));
    card.addEventListener('pointerdown', restartTimer);
    card.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
      restartTimer();
    });
    restartTimer();
  });
})();
