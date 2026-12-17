'use strict';
const cards = [...document.querySelectorAll('.project-card')];
const filters = [...document.querySelectorAll('[data-filter]')];
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
  let count = 0;
  cards.forEach(card => {
    card.hidden = category !== 'All' && card.dataset.category !== category;
    if (!card.hidden) count++;
  });
  document.querySelector('.project-count').textContent = `${count} ${count === 1 ? 'project' : 'projects'}`;
}));
const dialog = document.querySelector('#project-dialog');
let previewTrigger;
function closePreview() { dialog.close(); }
document.querySelectorAll('.project-preview').forEach(button => button.addEventListener('click', () => {
  previewTrigger = button;
  document.querySelector('#dialog-title').textContent = button.dataset.title;
  document.querySelector('#dialog-description').textContent = button.dataset.description;
  document.querySelector('#dialog-stack').textContent = button.dataset.stack;
  const imageContainer = document.querySelector('.dialog-image');
  imageContainer.replaceChildren();
  const source = button.querySelector('img');
  if (source) {
    const image = new Image();
    image.src = source.src;
    image.alt = source.alt;
    imageContainer.append(image);
  }
  dialog.showModal();
  document.body.style.overflow = 'hidden';
}));
document.querySelector('.dialog-close').addEventListener('click', closePreview);
dialog.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) closePreview();
});
dialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  previewTrigger?.focus();
});
document.querySelector('.print-button').addEventListener('click', () => window.print());
document.querySelector('#year').textContent = new Date().getFullYear();
