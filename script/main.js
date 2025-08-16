document.addEventListener('DOMContentLoaded', function () {
    // کلیک روی nav-button
    const navButtons = document.querySelectorAll('.nav-button');
    navButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btn.classList.toggle('change');
      });
    });
  
    // اسکرول صفحه
    window.addEventListener('scroll', function () {
      const navMenu = document.querySelector('.nav-menu');
      const position = window.scrollY;
  
      if (position >= 200) {
        navMenu.classList.add('custom-navbar');
      } else {
        navMenu.classList.remove('custom-navbar');
      }
    });
  });
  
  window.addEventListener('scroll', function () {
    const position = window.scrollY;
    const awardtext = document.querySelector('.award-text');
    const awardimg = document.querySelector('.award-img');
  
    if (position >= 700) {
      awardtext.classList.add('fromright');
      awardimg.classList.add('fromleft');
    } else {
      awardtext.classList.remove('fromright');
      awardimg.classList.remove('fromleft');
    }
  });
  