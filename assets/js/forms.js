/* Form Validation & Accessible Lightbox Gallery — Smart Café & Bakery */
(function () {
  'use strict';

  const DATA = window.CAFE_DATA;

  /* ---------- Inline Form Validation ---------- */
  document.querySelectorAll('[data-validated-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      form.querySelectorAll('.field-error').forEach((el) => (el.textContent = ''));

      form.querySelectorAll('[required]').forEach((input) => {
        const err = input.closest('.field')?.querySelector('.field-error');
        const value = input.value.trim();
        let message = '';

        if (!value) {
          message = 'This field is required.';
        } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          message = 'Please enter a valid email address.';
        } else if (input.type === 'number' && input.min && Number(value) < Number(input.min)) {
          message = `Please enter at least ${input.min}.`;
        }

        if (message) {
          isValid = false;
          if (err) err.textContent = message;
          if (!form.dataset.firstErrFocused) {
            input.focus();
            form.dataset.firstErrFocused = '1';
          }
        }
      });

      delete form.dataset.firstErrFocused;

      const notice = form.querySelector('[data-form-notice]');
      if (!isValid) {
        if (notice) {
          notice.className = 'form-notice form-notice--err';
          notice.textContent = 'Please check the highlighted fields above and try again.';
        }
        return;
      }

      const name = form.querySelector('[name="name"]')?.value.trim() || 'friend';
      const successText =
        form.dataset.successMessage?.replace('{name}', name) ||
        `Thanks, ${name}! We received your message and will reply within one business day.`;

      if (notice) {
        notice.className = 'form-notice form-notice--ok';
        notice.textContent = successText;
      }
      form.reset();
    });
  });

  /* ---------- Gallery & Lightbox ---------- */
  const galleryRoot = document.querySelector('[data-gallery-grid]');
  const lightbox = document.querySelector('[data-lightbox]');
  if (!galleryRoot || !lightbox || !DATA?.gallery) return;

  let activeIdx = 0;

  galleryRoot.innerHTML = DATA.gallery
    .map(
      (item, idx) => `
      <button class="gallery-tile reveal" type="button" data-gallery-idx="${idx}" aria-label="View photo: ${item.alt}">
        <img src="${item.src}" alt="${item.alt}" width="480" height="360" loading="lazy" decoding="async">
      </button>
    `
    )
    .join('');

  window.CAFE_UI?.observeReveals();

  const lbImg = lightbox.querySelector('img');
  const lbCap = lightbox.querySelector('.lightbox__caption');

  const showSlide = (idx) => {
    activeIdx = (idx + DATA.gallery.length) % DATA.gallery.length;
    const item = DATA.gallery[activeIdx];
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCap.textContent = item.caption;
  };

  const openLightbox = (idx) => {
    showSlide(idx);
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  galleryRoot.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-gallery-idx]');
    if (!btn) return;
    openLightbox(Number(btn.dataset.galleryIdx));
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.closest('[data-lb-close]')) closeLightbox();
    if (e.target.closest('[data-lb-prev]')) showSlide(activeIdx - 1);
    if (e.target.closest('[data-lb-next]')) showSlide(activeIdx + 1);
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showSlide(activeIdx - 1);
    if (e.key === 'ArrowRight') showSlide(activeIdx + 1);
  });
})();
