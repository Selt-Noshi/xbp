(() => {
  const links = [...document.querySelectorAll('.photo-block a[href]')].filter(a => /\.(?:png|jpe?g|webp)(?:[?#]|$)/i.test(a.getAttribute('href')));
  if (!links.length || typeof HTMLDialogElement === 'undefined') return;
  const dialog = document.createElement('dialog');
  dialog.className = 'image-viewer';
  dialog.setAttribute('aria-label', '画像の拡大表示');
  dialog.innerHTML = '<button type="button" class="viewer-close" autofocus>閉じる ×</button><div class="viewer-content"><img class="viewer-image" alt=""><p class="viewer-caption"></p></div>';
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('.viewer-caption');
  let opener; let readingPosition = 0;
  links.forEach(a => {
    a.dataset.imagePreview = '';
    a.setAttribute('aria-haspopup', 'dialog');
    a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      opener = a; readingPosition = window.scrollY;
      image.src = a.href;
      image.alt = a.querySelector('img')?.alt || '調査資料';
      caption.textContent = a.closest('figure')?.querySelector('figcaption')?.textContent.trim() || image.alt;
      dialog.showModal();
    });
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {image.removeAttribute('src');opener?.focus({preventScroll:true});window.scrollTo({top:readingPosition,behavior:'instant'});});
})();
