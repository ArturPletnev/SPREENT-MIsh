const title = document.querySelector('.about__title');
let observerInstance = null;

if (title) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        title.classList.add('is-visible');
        observer.disconnect();
      }
    });
  }, {
    threshold: 0.8
  });

  observer.observe(title);
  observerInstance = observer;
}

export function destroyTitleAnimation() {
  if (observerInstance) {
    observerInstance.disconnect();
    observerInstance = null;
  }
}
