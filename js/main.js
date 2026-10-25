// Espresso Schenke – kleine Interaktionen: Desktop-Menü und Pfeile der Wisch-Karten (Handy)
document.addEventListener('click', function (e) {
  var burger = e.target.closest('.es-nav__burger');
  if (burger) {
    var nav = burger.closest('.es-nav');
    nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', nav.classList.contains('is-open'));
    return;
  }
  var open = document.querySelector('.es-nav.is-open');
  if (open && (e.target.closest('.es-menu a') || !e.target.closest('.es-menu'))) open.classList.remove('is-open');

  var arrow = e.target.closest('.m-arrow');
  if (arrow) {
    var s = arrow.closest('.m-navwrap').querySelector('.m-scroll');
    s.scrollBy({ left: (arrow.classList.contains('m-arrow--l') ? -1 : 1) * 270, behavior: 'smooth' });
  }
});
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  var open = document.querySelector('.es-nav.is-open');
  if (open) open.classList.remove('is-open');
});
