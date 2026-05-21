// =========================
// FAQ ACCORDION
// =========================

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {

  const question = item.querySelector('.faq-question');

  question.addEventListener('click', () => {

    // close others
    faqItems.forEach(other => {

      if(other !== item){

        other.classList.remove('active');

      }

    });

    // current toggle
    item.classList.toggle('active');

  });

});


// =========================
// FORM SUBMIT
// =========================

const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', (e) => {

  e.preventDefault();

  const checkbox = document.querySelector(
    '.check-wrap input'
  );

  // checkbox validation
  if(!checkbox.checked){

    alert('개인정보 동의가 필요합니다.');

    return;
  }

  // success
  alert('신청이 완료되었습니다!');

  contactForm.reset();

});