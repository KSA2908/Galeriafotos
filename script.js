// set year
document.getElementById('year').textContent = new Date().getFullYear();

// lightbox logic
const lightbox = document.getElementById('lightbox');
const lbImg = lightbox.querySelector('img');
const lbCaption = lightbox.querySelector('.lb-caption');
const closeBtn = lightbox.querySelector('.lb-close');

document.querySelectorAll('.gallery img').forEach(img => {
  img.addEventListener('click', () => {
    lbImg.src = img.src;
    lbImg.alt = img.alt || '';
    lbCaption.textContent = img.closest('figure')?.querySelector('figcaption')?.textContent || '';
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  });
});

function closeLightbox(){
  lightbox.classList.add('hidden');
  lbImg.src = '';
  document.body.style.overflow = '';
}

// close handlers
closeBtn.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});
