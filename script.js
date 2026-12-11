const btn = document.getElementById('menu');
const nav = document.getElementById('links');
document.documentElement.classList.add('js');
const setMenu = open => {
  nav.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
};
btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });

// Brand logos: save as assets/logos/<instagram-handle>.png; the letter stays if missing.
document.querySelectorAll('.brand-card').forEach(card => {
  const img = new Image();
  img.className = 'brand-mark logo-img';
  img.alt = '';
  img.onload = () => card.querySelector('.brand-mark').replaceWith(img);
  img.src = 'assets/logos/' + card.pathname.replaceAll('/', '') + '.png';
});
