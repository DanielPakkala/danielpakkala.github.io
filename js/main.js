/* DanielPakkala.com — Navigation, Gallery Filter & Lightbox */
(function () {
  'use strict';

  // Mobile navigation drawer
  const menuToggle = document.querySelector('[data-menu-open]');
  const menuClose = document.querySelector('[data-menu-close]');
  const drawer = document.querySelector('[data-mobile-drawer]');

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (menuToggle) menuToggle.setAttribute('aria-expanded', String(open));
  }

  if (menuToggle) menuToggle.addEventListener('click', () => setDrawer(true));
  if (menuClose) menuClose.addEventListener('click', () => setDrawer(false));

  if (drawer) {
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });
  }

  // Photography filter buttons
  const filterBtns = document.querySelectorAll('[data-filter]');
  const galleryItems = document.querySelectorAll('[data-category]');

  if (filterBtns.length && galleryItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        galleryItems.forEach((item) => {
          const cat = item.getAttribute('data-category');
          item.hidden = filter !== 'all' && cat !== filter;
        });
      });
    });
  }

  // Lightbox viewer for document pages & photography gallery
  const triggers = Array.from(document.querySelectorAll('[data-lightbox]'));
  if (!triggers.length) return;

  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Image viewer');
  lightbox.innerHTML =
    '<button type="button" class="lightbox-close" aria-label="Close viewer">&times;</button>' +
    '<button type="button" class="lightbox-prev" aria-label="Previous image">&#8249;</button>' +
    '<figure class="lightbox-figure">' +
    '  <img class="lightbox-img" src="" alt="">' +
    '  <figcaption class="lightbox-caption"></figcaption>' +
    '</figure>' +
    '<button type="button" class="lightbox-next" aria-label="Next image">&#8250;</button>';
  document.body.appendChild(lightbox);

  const imgEl = lightbox.querySelector('.lightbox-img');
  const capEl = lightbox.querySelector('.lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  let activeList = [];
  let currentIndex = 0;

  function visibleTriggers() {
    return triggers.filter((el) => {
      const parent = el.closest('[data-category]');
      return !parent || !parent.hidden;
    });
  }

  function showImage(index) {
    if (!activeList.length) return;
    currentIndex = (index + activeList.length) % activeList.length;
    const btn = activeList[currentIndex];
    imgEl.src = btn.getAttribute('data-lightbox');
    imgEl.alt = btn.getAttribute('data-caption') || '';
    capEl.textContent = btn.getAttribute('data-caption') || '';
    prevBtn.style.display = activeList.length > 1 ? 'inline-flex' : 'none';
    nextBtn.style.display = activeList.length > 1 ? 'inline-flex' : 'none';
  }

  function openLightbox(trigger) {
    activeList = visibleTriggers();
    const idx = Math.max(0, activeList.indexOf(trigger));
    showImage(idx);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(btn));
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => showImage(currentIndex - 1));
  nextBtn.addEventListener('click', () => showImage(currentIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('open')) closeLightbox();
      if (drawer && drawer.classList.contains('open')) setDrawer(false);
    } else if (lightbox.classList.contains('open')) {
      if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
      if (e.key === 'ArrowRight') showImage(currentIndex + 1);
    }
  });
})();
