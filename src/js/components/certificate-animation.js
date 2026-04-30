const certificateTitle = document.querySelector('.certificate__title');
const certificateBtn = document.querySelector('.certificate__btn');
const certificateCard = document.querySelector('.certificate__card');

let observers = [];

if (certificateTitle) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        certificateTitle.classList.add('is-visible');
        observer.disconnect();
      }
    });
  }, {
    threshold: 0.3
  });
  observer.observe(certificateTitle);
  observers.push(observer);
}

if (certificateBtn) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        certificateBtn.classList.add('is-visible');
        observer.disconnect();
      }
    });
  }, {
    threshold: 0.3
  });
  observer.observe(certificateBtn);
  observers.push(observer);
}

if (certificateCard) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        certificateCard.classList.add('is-visible');
        observer.disconnect();
      }
    });
  }, {
    threshold: 0.3
  });
  observer.observe(certificateCard);
  observers.push(observer);
}

export function destroyCertificateAnimation() {
  observers.forEach((observer) => {
    if (observer) {
      observer.disconnect();
    }
  });
  observers = [];
}
