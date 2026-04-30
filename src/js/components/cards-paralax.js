const skillCard = document.querySelector('.about-card--skills');
const knowledgeCard = document.querySelector('.about-card--knowledge');

let verticalOffset = 0;
let rafId = null;
let isActive = true;

function isAnimationEnabled() {
  return window.innerWidth > 1200;
}

function updateTransforms(offset = 0) {
  if (!skillCard || !knowledgeCard) {
    return;
  }

  if (window.innerWidth <= 1200) {
    skillCard.style.transform = '';
    knowledgeCard.style.transform = '';
  } else {
    skillCard.style.transform = `translateX(-239px) translateY(${offset * 0.5}px)`;
    knowledgeCard.style.transform = `translate(-354px, 188px) translateY(${offset}px)`;
  }
}

function resetTransforms() {
  verticalOffset = 0;
  updateTransforms(0);
}

function handleWheel(event) {
  if (!isActive) {
    return;
  }
  if (window.innerWidth <= 768) {
    return;
  }
  if (!isAnimationEnabled()) {
    return;
  }

  if (rafId) {
    return;
  }

  verticalOffset += event.deltaY * 0.06;
  verticalOffset = Math.max(-40, Math.min(40, verticalOffset));

  rafId = requestAnimationFrame(() => {
    updateTransforms(verticalOffset);
    rafId = null;
  });
}

function handleResize() {
  if (!isActive) {
    return;
  }
  if (isAnimationEnabled()) {
    updateTransforms(verticalOffset);
  } else {
    resetTransforms();
  }
}

window.addEventListener('wheel', handleWheel, {
  passive: true
});
window.addEventListener('resize', handleResize);

resetTransforms();

export function destroyParallax() {
  isActive = false;
  window.removeEventListener('wheel', handleWheel);
  window.removeEventListener('resize', handleResize);
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}
