(() => {
  const revealItems = [...document.querySelectorAll('.scroll-reveal')];
  if (!revealItems.length) return;

  document.documentElement.classList.add('js');

  const staggeredCards = document.querySelectorAll('.service, .card, .interactive-card');
  staggeredCards.forEach((card, index) => {
    card.style.setProperty('--reveal-delay', `${index % 2 ? 80 : 0}ms`);
  });

  document.querySelectorAll('.interactive-card').forEach(card => {
    card.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' || event.pointerType === 'pen') card.open = true;
    });
    const summary = card.querySelector('summary');
    summary.addEventListener('pointerdown', () => { card.dataset.openBeforePress = String(card.open); });
    summary.addEventListener('click', event => {
      if (event.detail > 0) {
        event.preventDefault();
        card.open = window.matchMedia('(hover: hover)').matches
          ? true
          : card.dataset.openBeforePress !== 'true';
      }
      delete card.dataset.openBeforePress;
    });
    card.addEventListener('pointerleave', event => {
      if ((event.pointerType === 'mouse' || event.pointerType === 'pen') && !card.contains(document.activeElement)) card.open = false;
    });
    card.addEventListener('focusin', () => { card.open = true; });
    card.addEventListener('focusout', event => {
      if (!card.contains(event.relatedTarget) && !card.matches(':hover')) card.open = false;
    });
  });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(item => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold:0.08, rootMargin:'0px 0px -8% 0px' });

  revealItems.forEach(item => observer.observe(item));
})();
