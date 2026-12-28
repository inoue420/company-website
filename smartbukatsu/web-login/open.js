(function () {
  'use strict';
  const match = /^\?id=([A-Za-z0-9_-]{43})$/.exec(window.location.search);
  if (match && !window.location.hash) {
    document.getElementById('open-app').href = 'smartbukatsu://web-login?id=' + match[1];
    document.getElementById('launch').hidden = false;
  } else {
    document.getElementById('invalid').hidden = false;
  }
  const menu = document.querySelector('.c-navIcon');
  const nav = document.querySelector('.c-globalNav_list');
  menu.addEventListener('click', function () {
    const expanded = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('active', !expanded);
    nav.style.display = expanded ? '' : 'block';
  });
})();
