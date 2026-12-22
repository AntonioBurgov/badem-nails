'use strict';
/* Бадем · everything except the calendar: the scroll hero, the header, the menu, the nail artists, the hours, the phone bar. */
{
  const $ = (s) => document.querySelector(s);
  const cfg = SHOP_CONFIG;
  const hero = $('#top');

  ScrollHero.init(hero, HERO_FRAMES);                          // assets/js/hero-frames.js, written by video.mjs
  ScrollHeroSteps.init(hero, { points: 3, duration: 1500 });   // one small scroll = one step of the video

  // Nail artists as portrait cards (Tenfold's team row): a click opens the calendar with her photo
  const DAYS = ['', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];
  const ABOUT = {
    desi: 'Укрепва тънки и чупливи нокти. Обича нюд и млечни цветове.',
    nina: 'Рисува на ръка: точки, линии, малки цветя. Френски за 15 минути.',
    vera: 'Педикюр и класически гел. Най-спокойният час в студиото.',
  };
  $('#people').innerHTML = cfg.barbers.map((b) => `
    <a href="#booking" data-book-barber="${b.id}" aria-haspopup="dialog">
      <figure><img loading="lazy" src="assets/img/person-${b.id}.webp" width="800" height="898" alt="${b.name}, маникюристка"></figure>
      <h3>${b.name}</h3>
      <p class="role">${b.role[0].toUpperCase() + b.role.slice(1)} · ${b.days.map((d) => DAYS[d]).join(', ')}</p>
      <p>${ABOUT[b.id] || ''}</p>
      <span class="go">Свободни часове при ${b.name}</span>
    </a>`).join('');

  // The week's hours in the footer
  $('#hours').innerHTML = DAYS.slice(1).map((day, i) => {
    const h = cfg.hours[i + 1];
    return `<div><dt>${day}</dt><dd>${h ? h.join(' – ') : 'почивен ден'}</dd></div>`;
  }).join('');

  // Phone menu
  const menu = $('#menu');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Затвори' : 'Меню';
  };
  menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
  $('#links').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); menu.focus(); } });

  // The header turns solid once the video is behind it; the phone bar shows between the hero and the booking
  const header = $('header.top');
  const dock = $('.dock');
  const booking = $('#booking');
  const onScroll = () => {
    const heroEnd = hero.getBoundingClientRect().bottom;
    header.classList.toggle('solid', heroEnd <= header.offsetHeight);
    dock.classList.toggle('visible', heroEnd < 0 && booking.getBoundingClientRect().top > innerHeight * 0.7);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // The header slides away while you scroll down and comes back when you scroll up (as on elunex);
  // it stays while its menu is open or something in it has the keyboard focus
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - lastY) < 6) return;
    const busy = document.body.classList.contains('menu-open') || header.querySelector('.open, [aria-expanded="true"]') || header.querySelector(':focus-visible');
    header.classList.toggle('away', y > lastY && y > 160 && !busy);
    lastY = y;
  }, { passive: true });
  header.addEventListener('focusin', () => header.classList.remove('away'));

  BookingUI.mount();
}
