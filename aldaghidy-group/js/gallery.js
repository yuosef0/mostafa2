/**
 * gallery.js
 * Project filter with animation, lightbox
 */

/* =============================================
   PROJECT FILTER
   ============================================= */

(function initFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.proj-card');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      filterBtns.forEach((b) => b.classList.remove('active'));
      this.classList.add('active');

      const filter = this.dataset.filter;

      cards.forEach((card) => {
        const category = card.dataset.category || '';
        const show = filter === 'all' || category === filter;

        if (show) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();

/* =============================================
   LIGHTBOX
   ============================================= */

(function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCaption = document.getElementById('lb-caption');
  const lbClose = document.getElementById('lb-close');

  if (!lightbox || !lbImg) return;

  function openLightbox(src, caption) {
    lbImg.src = src;
    if (lbCaption) lbCaption.textContent = caption || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      lbImg.src = '';
    }, 350);
  }

  // Attach click to project cards
  document.querySelectorAll('.proj-card').forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      const label = card.querySelector('.proj-label');
      if (!img) return;
      openLightbox(img.src, label ? label.textContent.trim() : '');
    });
  });

  // Close events
  if (lbClose) lbClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
})();
