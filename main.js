/* ================================
   ELEMENT DEFINITIONS (TOP)
================================ */

const card = document.querySelector(".animate-on-scroll");
const image = card.querySelector("img");

/* ================================
   PURE FUNCTIONS
================================ */

// Clamp number between min and max
const clamp = (min, max) => (value) =>
  Math.min(max, Math.max(min, value));

// Calculate scroll progress (0 → 1)
const calculateProgress = (elementTop, viewportHeight) =>
  1 - elementTop / viewportHeight;

// Convert progress to translateY
const calculateTranslateY = (strength = 40) => (progress) =>
  -progress * strength;

/* ================================
   READ-ONLY DOM FUNCTIONS
================================ */

const getViewportHeight = () => window.innerHeight;
const getElementTop = (el) => el.getBoundingClientRect().top;

/* ================================
   WRITE-ONLY DOM FUNCTIONS
================================ */

const applyTransformY = (el) => (value) => {
  el.style.transform = `translateY(${value}px)`;
};

/* ================================
   VISIBILITY OBSERVER
================================ */

const observeVisibility = (element, onChange) => {
  const observer = new IntersectionObserver(
    ([entry]) => onChange(entry.isIntersecting),
    { threshold: 0 }
  );

  observer.observe(element);
  return observer;
};

/* ================================
   ANIMATION CONTROLLER
================================ */

const createAnimator = ({ card, image }) => {
  let isVisible = false;

  observeVisibility(card, (visible) => {
    isVisible = visible;
  });

  const update = () => {
    if (isVisible) {
      const top = getElementTop(card);
      const height = getViewportHeight();

      const progress = clamp(0, 1)(
        calculateProgress(top, height)
      );

      const translateY = calculateTranslateY(40)(progress);

      applyTransformY(image)(translateY);
    }

    requestAnimationFrame(update);
  };

  update();
};

/* ================================
   INIT
================================ */

createAnimator({ card, image });
