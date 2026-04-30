const badgeRotator = document.querySelector('.about-card__badge-rotator');

let rotation = 0;
let rafId = null;
let isActive = true;
let lastTouchY = null;

function rotateBadge(deltaY) {
  if (!isActive) {
    return;
  }
  rotation += deltaY * 0.15;
  if (badgeRotator) {
    badgeRotator.style.transform = `rotate(${rotation}deg)`;
  }
}

function onWheel(event) {
  if (!isActive) {
    return;
  }
  if (rafId) {
    return;
  }
  rafId = requestAnimationFrame(() => {
    rotateBadge(event.deltaY);
    rafId = null;
  });
}

let lastCall = 0;

function throttledWheel(event) {
  const now = Date.now();
  if (now - lastCall >= 16) {
    lastCall = now;
    onWheel(event);
  }
}

function handleTouchMove(event) {
  if (!isActive) {
    return;
  }
  const touch = event.touches[0];
  if (!touch) {
    return;
  }

  if (lastTouchY === null) {
    lastTouchY = touch.clientY;
  } else {
    const deltaY = lastTouchY - touch.clientY;
    lastTouchY = touch.clientY;

    if (rafId) {
      return;
    }
    rafId = requestAnimationFrame(() => {
      rotateBadge(deltaY);
      rafId = null;
    });
  }
}

function handleTouchStart() {
  lastTouchY = null;
}

if (badgeRotator) {
  window.addEventListener('wheel', throttledWheel, {
    passive: true
  });
  window.addEventListener('touchmove', handleTouchMove, {
    passive: true
  });
  window.addEventListener('touchstart', handleTouchStart);
}

export function destroyBadgeRotate() {
  isActive = false;
  window.removeEventListener('wheel', throttledWheel);
  window.removeEventListener('touchmove', handleTouchMove);
  window.removeEventListener('touchstart', handleTouchStart);
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}
