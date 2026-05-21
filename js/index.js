// =========================
// COUNTER ANIMATION
// =========================

const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      const counter = entry.target;

      const target = Number(counter.dataset.target);

      let current = 0;

      const increment = Math.ceil(target / 100);

      const timer = setInterval(() => {

        current += increment;

        if(current >= target){

          counter.innerText = target.toLocaleString();

          clearInterval(timer);

        } else {

          counter.innerText = current.toLocaleString();

        }

      }, 20);

      counterObserver.unobserve(counter);

    }

  });

}, {
  threshold: 0.5
});

counters.forEach(counter => {

  counterObserver.observe(counter);

});


// =========================
// SWIPER
// =========================

const reviewSwiper = new Swiper('.reviewSwiper', {

  loop: true,

  spaceBetween: 30,

  navigation: {
    nextEl: '.review-next',
    prevEl: '.review-prev',
  },

  breakpoints: {

    // mobile
    0: {
      slidesPerView: 1
    },

    // tablet
    768: {
      slidesPerView: 2
    },

    // pc
    1200: {
      slidesPerView: 3
    }

  }

});