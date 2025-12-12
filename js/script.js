'strict';

document.querySelector('.nav__links').addEventListener('click', function (e) {
  e.preventDefault();

  if (e.target.classList.contains('nav__link')) {
    const link = e.target;
    const siblings = link.closest('.nav__links').querySelectorAll('.nav__link');
    link.classList.add('nav__link--active');

    siblings.forEach(el => {
      if (el !== link) {
        el.classList.remove('nav__link--active');
      }
    });
  }
});
