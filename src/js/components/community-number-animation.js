const statSection = document.querySelector('.community');
const statNumbers = document.querySelectorAll('.community__stat-number');
let observerInstance = null;
let timers = [];

function animateNumber(element) {
  const target = parseInt(element.dataset.target, 10);
  let current = 0;
  const increment = target / 50;
  const stepTime = 1500 / 50;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
      const index = timers.indexOf(timer);
      if (index !== -1) {
        timers.splice(index, 1);
      }
    } else {
      element.textContent = Math.floor(current);
    }
  }, stepTime);

  timers.push(timer);
}

function animateNumbers() {
  statNumbers.forEach(animateNumber);
}

if (statSection) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateNumbers();
        observer.disconnect();
      }
    });
  }, {
    threshold: 0.5
  });

  observer.observe(statSection);
  observerInstance = observer;
}

export function destroyCounterAnimation() {
  if (observerInstance) {
    observerInstance.disconnect();
    observerInstance = null;
  }
  timers.forEach((timer) => clearInterval(timer));
  timers = [];
}
