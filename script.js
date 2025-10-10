// Run only if testimonials section exists
const testimonialSection = document.querySelector('.testimonials');
if (testimonialSection) {
  const cards = document.querySelectorAll('.testimonial-card');
  const dotsContainer = document.querySelector('.testimonial-dots');
  let currentIndex = 0;

  // Create dots
  cards.forEach((_, index) => {
    const dot = document.createElement('span');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => showTestimonial(index));
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll('.testimonial-dots span');

  function showTestimonial(index) {
    cards.forEach((card, i) => {
      card.classList.remove('active');
      dots[i].classList.remove('active');
      if (i === index) {
        card.classList.add('active');
        dots[i].classList.add('active');
      }
    });
    currentIndex = index;
  }

  // Auto slide
  setInterval(() => {
    let nextIndex = (currentIndex + 1) % cards.length;
    showTestimonial(nextIndex);
  }, 5000);
}

event.preventDefault();

document.getElementById("shopBtn").addEventListener("click", goToShop);

function goToShop(){
  window.location.href="shop.html";
}