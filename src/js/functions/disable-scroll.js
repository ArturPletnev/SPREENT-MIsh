import vars from '../_vars.js';

export const disableScroll = () => {
  const pagePosition = window.scrollY;

  vars.htmlEl.style.scrollBehavior = 'auto';
  vars.bodyEl.classList.add('dis-scroll');
  vars.bodyEl.dataset.position = pagePosition;
  vars.bodyEl.style.top = `-${pagePosition}px`;
};
