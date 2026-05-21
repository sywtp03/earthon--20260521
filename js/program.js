// =========================
// FILTER
// =========================

const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.program-card');

filterBtns.forEach(btn => {

  btn.addEventListener('click', () => {

    // active button
    filterBtns.forEach(item => {
      item.classList.remove('active');
    });

    btn.classList.add('active');

    const filter = btn.dataset.filter;

    cards.forEach(card => {

      if(filter === 'all'){

        card.style.display = 'block';

      } else {

        if(card.classList.contains(filter)){

          card.style.display = 'block';

        } else {

          card.style.display = 'none';

        }
      }
    });

  });

});


// =========================
// TAB FILTER
// =========================

const filterBtns = document.querySelectorAll('.filter-btn');

const cards = document.querySelectorAll('.program-card');

filterBtns.forEach(btn => {

  btn.addEventListener('click', () => {

    // active move
    filterBtns.forEach(item => {
      item.classList.remove('active');
    });

    btn.classList.add('active');

    const filter = btn.dataset.filter;

    cards.forEach(card => {

      if(filter === 'all'){

        card.classList.remove('hidden');

      } else {

        if(card.classList.contains(filter)){

          card.classList.remove('hidden');

        } else {

          card.classList.add('hidden');

        }
      }

    });

  });

});


// =========================
// SWIPER
// =========================

const missionSwiper = new Swiper('.missionSwiper', {

  loop: true,

  spaceBetween: 30,

  navigation: {
    nextEl: '.mission-next',
    prevEl: '.mission-prev',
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