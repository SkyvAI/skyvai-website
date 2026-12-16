(() => {
  const steps = [...document.querySelectorAll('.sky-step')];
  const workflow = document.querySelector('.sky-workflow');
  const play = document.querySelector('.sky-play');
  const offer = document.querySelector('.sky-offer');
  if (!workflow || !play || !steps.length) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let timers = [];
  let selected = -1;
  function stop() { timers.forEach(clearTimeout); timers = []; }
  function choose(index) {
    selected = index;
    steps.forEach((step, i) => step.setAttribute('aria-pressed', String(i === index)));
    workflow.style.setProperty('--sky-progress', `${(index + 1) * 100 / steps.length}%`);
  }
  steps.forEach((step, index) => step.addEventListener('click', () => { stop(); choose(index); }));
  play.addEventListener('click', () => {
    stop();
    if (reduced.matches) { choose((selected + 1) % steps.length); return; }
    choose(0);
    timers = steps.slice(1).map((_, i) => setTimeout(() => choose(i + 1), (i + 1) * 800));
    timers.push(setTimeout(() => choose(-1), 2650));
  });
  reduced.addEventListener('change', stop);
  if (offer && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      offer.classList.add('is-visible');
      observer.disconnect();
    }, { threshold: 0.16 });
    observer.observe(offer);
  }
})();
