import {
  disableScroll
} from '../functions/disable-scroll.js';
import {
  enableScroll
} from '../functions/enable-scroll.js';

(function () {
  const burger = document.querySelector('[data-burger]');
  const menu = document.querySelector('[data-menu]');
  const menuItems = document.querySelectorAll('[data-menu-item]');
  const overlay = document.querySelector('[data-menu-overlay]');

  if (!burger || !menu || !overlay) {
    return;
  }

  const isMenuOpen = () => menu.classList.contains('menu--active');

  const openMenu = () => {
    burger.classList.add('burger--active');
    menu.classList.add('menu--active');
    overlay.classList.add('overlay--active');

    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Закрыть меню');

    disableScroll();
  };

  const closeMenu = () => {
    burger.classList.remove('burger--active');
    menu.classList.remove('menu--active');
    overlay.classList.remove('overlay--active');

    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');

    enableScroll();
  };

  const toggleMenu = () => {
    if (isMenuOpen()) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  burger.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  overlay.addEventListener('click', () => {
    closeMenu();
  });

  menuItems.forEach((item) => {
    item.addEventListener('click', () => {
      closeMenu();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen()) {
      closeMenu();
    }
  });
})();
