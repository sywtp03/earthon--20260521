// =========================
// AOS INIT
// =========================

AOS.init({
  duration: 1000,
  once: true
});


// =========================
// NAV SCROLL
// =========================

const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {

  nav.classList.toggle(
    'scrolled',
    window.scrollY > 50
  );

});


// =========================
// MOBILE NAV
// =========================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

function closeMenu(){

  hamburger.classList.remove('open');

  navMenu.classList.remove('open');

  document.body.style.overflow = 'auto';
}

hamburger.addEventListener('click', () => {

  hamburger.classList.toggle('open');

  navMenu.classList.toggle('open');

  if(navMenu.classList.contains('open')){

    document.body.style.overflow = 'hidden';

  } else {

    document.body.style.overflow = 'auto';

  }

});


// auto close menu
navLinks.forEach(link => {

  link.addEventListener('click', () => {

    closeMenu();

  });

});



// =========================
// MOBILE MENU
// =========================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

function closeMenu(){

  hamburger.classList.remove('active');

  navMenu.classList.remove('active');

  document.body.classList.remove('menu-open');
}


// open / close
hamburger.addEventListener('click', () => {

  hamburger.classList.toggle('active');

  navMenu.classList.toggle('active');

  document.body.classList.toggle('menu-open');

});


// auto close
navLinks.forEach(link => {

  link.addEventListener('click', () => {

    closeMenu();

  });

});


// =========================
// ACTIVE LINK
// =========================

const currentPage = location.pathname.split('/').pop();

navLinks.forEach(link => {

  const linkPage = link.getAttribute('href');

  if(linkPage === currentPage){

    link.classList.add('active');

  }


// =========================
// AOS
// =========================

AOS.init({
  duration: 800,
  once: true
});