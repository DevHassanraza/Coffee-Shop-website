const navLinks = document.querySelectorAll('.nav-menu .nav-item');
const menuOpenButton = document.querySelector('#menu-open-button');
const menuCloseButton = document.querySelector('#menu-close-button');
//MENU OPEN BUTTON
menuOpenButton.addEventListener('click', () => {
    document.body.classList.toggle('menu-opened');
});
///Close button
menuCloseButton.addEventListener('click' , () => menuOpenButton.click());
//SWIPER CODE
navLinks.forEach(link =>{
  link.addEventListener('click' , () => menuOpenButton.click());
});


const swiper = new Swiper('.slider-wrapper', {
  // Optional parameters
  loop: true,
  spaceBetween: 30,
  grabCursor: true,


  // If we need pagination
  pagination: {
    el: '.swiper-pagination',

    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  //This is breakpoints in the swiper
  breakpoints:{
    0:{
        slidesPerView: 1,
    },
    768:{
        slidesPerView: 2,
    },
    1024:{
        slidesPerView: 3,
    }
  }

});