(function () {
  // Menu mobile
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu');
  const openMenu = (open) => burger.setAttribute('aria-expanded', open);
  burger.addEventListener('click', () => openMenu(burger.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) openMenu(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.top')) openMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { openMenu(false); burger.focus(); }
  });

  // Photos en plein écran (sans JS, le lien ouvre l'image)
  const shots = [...document.querySelectorAll('.shots a')];
  const viewer = document.createElement('dialog');
  if (!shots.length || !viewer.showModal) return;
  viewer.className = 'viewer';
  viewer.setAttribute('aria-label', 'Photo agrandie');
  viewer.innerHTML = '<img alt=""><div><p aria-live="polite"></p><button type="button" data-go="-1">Précédente</button><button type="button" data-go="1">Suivante</button><button type="button">Fermer</button></div>';
  document.body.append(viewer);
  const big = viewer.querySelector('img');
  let at = 0;
  const show = (i) => {
    at = (i + shots.length) % shots.length;
    big.src = shots[at].href;
    big.alt = shots[at].querySelector('img').alt;
    viewer.querySelector('p').textContent = shots[at].querySelector('span').textContent;
  };
  shots.forEach((a, i) => a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); show(i); viewer.showModal();
  }));
  viewer.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b && b.dataset.go) show(at + Number(b.dataset.go)); else if (b || e.target !== big) { if (b || e.target === viewer) viewer.close(); }
  });
  viewer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(at + 1);
    if (e.key === 'ArrowLeft') show(at - 1);
  });
  // Glisser au doigt
  let x = null;
  big.addEventListener('touchstart', (e) => { x = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  big.addEventListener('touchend', (e) => {
    if (x === null) return;
    const d = e.changedTouches[0].clientX - x; x = null;
    if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1));
  });
})();
