import vars from '../_vars.js';

export const enableScroll = () => {
  const pagePosition = parseInt(vars.bodyEl.dataset.position || '0', 10);

  vars.bodyEl.classList.remove('dis-scroll');
  vars.bodyEl.style.top = '';
  vars.bodyEl.removeAttribute('data-position');

  window.scroll({
    top: pagePosition,
    left: 0,
  });

  vars.htmlEl.style.scrollBehavior = 'smooth';
};
