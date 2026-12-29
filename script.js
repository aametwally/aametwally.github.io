(() => {
  // 1. Publication category filtering
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const pubItems = Array.from(document.querySelectorAll('.pub-item'));
  const pubCountEl = document.getElementById('pub-count');

  function applyFilter(category) {
    let visible = 0;
    pubItems.forEach((item) => {
      const cats = (item.dataset.categories || '').split(/\s+/);
      const match = category === 'all' || cats.includes(category);
      item.classList.toggle('is-hidden', !match);
      if (match) visible += 1;
    });
    if (pubCountEl) {
      pubCountEl.textContent = category === 'all' ? '' : ` · Showing ${visible} selected`;
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      applyFilter(btn.dataset.filter || 'all');
    });
  });

  // 2. BibTeX toggle & clipboard copy
  document.querySelectorAll('.bibtex-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const box = document.getElementById(targetId);
      if (!box) return;
      const isOpen = !box.hidden;
      box.hidden = isOpen;
      btn.setAttribute('aria-expanded', String(!isOpen));
      btn.textContent = isOpen ? 'BibTeX' : 'Hide BibTeX';
    });
  });

  document.querySelectorAll('.copy-bib-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const pre = btn.parentElement && btn.parentElement.querySelector('pre');
      if (!pre) return;
      const text = pre.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => { btn.textContent = orig; }, 1600);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        btn.textContent = 'Copied';
        setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
      }
    });
  });

  // 3. Minimal figure lightbox for zooming paper diagrams
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src, alt, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    if (lightboxCaption) lightboxCaption.textContent = caption || alt || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.pub-thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const img = btn.querySelector('img');
      if (!img) return;
      const caption = btn.dataset.caption || img.alt || '';
      openLightbox(img.src, img.alt, caption);
    });
  });

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('open')) closeLightbox();
      if (bioModal && bioModal.classList.contains('open')) closeBioModal();
    }
  });

  // 4. Speaker Bio modal & clipboard copy
  const bioOpen = document.getElementById('bio-open');
  const bioModal = document.getElementById('bio-modal');
  const bioClose = document.getElementById('bio-close');
  const bioCopy = document.getElementById('bio-copy');
  const bioContent = document.getElementById('bio-content');

  function openBioModal() {
    if (!bioModal) return;
    bioModal.classList.add('open');
    bioModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeBioModal() {
    if (!bioModal) return;
    bioModal.classList.remove('open');
    bioModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (window.location.hash === '#bio') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  if (bioOpen) {
    bioOpen.addEventListener('click', openBioModal);
  }
  if (bioClose) {
    bioClose.addEventListener('click', closeBioModal);
  }
  if (bioModal) {
    bioModal.addEventListener('click', (e) => {
      if (e.target === bioModal) closeBioModal();
    });
  }
  if (bioCopy && bioContent) {
    bioCopy.addEventListener('click', async () => {
      const text = Array.from(bioContent.querySelectorAll('p'))
        .map((p) => p.textContent.trim().replace(/\s+/g, ' '))
        .join('\n\n');
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      const orig = bioCopy.textContent;
      bioCopy.textContent = 'Copied';
      setTimeout(() => { bioCopy.textContent = orig; }, 1600);
    });
  }
  if (window.location.hash === '#bio') {
    openBioModal();
  }
})();
