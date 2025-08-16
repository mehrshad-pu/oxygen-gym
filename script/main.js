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
  document.querySelectorAll('.gallery-list-item').forEach(item => {
    item.addEventListener('click', function() {
        let value = this.getAttribute('data-filter');
        
        // اضافه کردن کلاس active-item به آیتم کلیک شده و حذف از بقیه
        this.classList.add('active-item');
        this.parentNode.querySelectorAll('.gallery-list-item').forEach(sibling => {
            if (sibling !== this) {
                sibling.classList.remove('active-item');
            }
        });

        // فیلتر کردن آیتم‌ها
        const filterItems = document.querySelectorAll('.filter');
        if (value === 'all') {
            filterItems.forEach(element => {
                element.style.display = 'block';
            });
        } else {
            filterItems.forEach(element => {
                if (!element.classList.contains(value)) {
                    element.style.display = 'none';
                } else {
                    element.style.display = 'block';
                }
            });
        }
    });
});
  
window.addEventListener('scroll', function() {
    let position = window.scrollY || document.documentElement.scrollTop;
    console.log(position);
    
    const card1 = document.querySelector('.card-1');
    const card2 = document.querySelector('.card-2');
    const card3 = document.querySelector('.card-3');
    
    if (position >= 4400) {
        card1.classList.add('movefromright');
        card2.classList.add('movefrombottom');
        card3.classList.add('movefromleft');
    } else {
        card1.classList.remove('movefromright');
        card2.classList.remove('movefrombottom');
        card3.classList.remove('movefromleft');
    }
});