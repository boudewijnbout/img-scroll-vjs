const card = document.querySelector(".animate-on-scroll");
const image = card.querySelector("img");

console.log(card,  image)

let isVisible = false;

const observer = new IntersectionObserver(
  ([entry]) => {
    isVisible = entry.isIntersecting;
  },
  {
    threshold: 0,
  }
);

observer.observe(card);

function animate() {
  if (isVisible) {
    const rect = card.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Normalize scroll progress (0 → 1)
    const progress = 1 - rect.top / windowHeight;

    // Clamp value
    const clamped = Math.max(0, Math.min(1, progress));

    // Move image vertically
    image.style.transform = `translateY(${clamped * -80}px)`;
  }

  requestAnimationFrame(animate);
}

animate();
