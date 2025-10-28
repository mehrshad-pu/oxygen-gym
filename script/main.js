document.addEventListener('DOMContentLoaded', function () {
  // کلیک روی nav-button
  const navButtons = document.querySelectorAll('.nav-button');
  navButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
          btn.classList.toggle('change');
      });
  });

  // اسکرول صفحه برای navbar
  window.addEventListener('scroll', function () {
      const navMenu = document.querySelector('.nav-menu');
      const position = window.scrollY;

      if (position >= 200) {
          navMenu.classList.add('custom-navbar');
      } else {
          navMenu.classList.remove('custom-navbar');
      }
  });

  // فیلتر گالری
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

  // انیمیشن‌های اسکرول با Intersection Observer (ریسپانسیو)
  initScrollAnimations();
});

// تابع اصلی برای انیمیشن‌های اسکرول
function initScrollAnimations() {
  // تنظیمات Observer برای دستگاه‌های مختلف
  const getObserverOptions = () => {
      if (window.innerWidth < 768) { // موبایل
          return {
              threshold: 0.2,  // وقتی 20% المنت دیده شد
              rootMargin: '0px 0px -50px 0px' // 50px از پایین ignore
          };
      } else { // دسکتاپ و تبلت
          return {
              threshold: 0.3,  // وقتی 30% المنت دیده شد
              rootMargin: '0px 0px -100px 0px' // 100px از پایین ignore
          };
      }
  };

  // انیمیشن awards
  const awardObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          const awardtext = document.querySelector('.award-text');
          const awardimg = document.querySelector('.award-img');
          
          if (entry.isIntersecting) {
              awardtext.classList.add('fromright');
              awardimg.classList.add('fromleft');
          } else {
              // اگر می‌خواهید انیمیشن فقط یکبار اجرا شود، این قسمت رو حذف کنید
              awardtext.classList.remove('fromright');
              awardimg.classList.remove('fromleft');
          }
      });
  }, getObserverOptions());

  // مشاهده یک المنت trigger برای awards (مثلاً خود section awards)
  const awardsSection = document.querySelector('.awards');
  if (awardsSection) {
      awardObserver.observe(awardsSection);
  }

  // انیمیشن membership cards
  const cardsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          const card1 = document.querySelector('.card-1');
          const card2 = document.querySelector('.card-2');
          const card3 = document.querySelector('.card-3');
          
          if (entry.isIntersecting) {
              card1.classList.add('movefromright');
              card2.classList.add('movefrombottom');
              card3.classList.add('movefromleft');
          } else {
              // اگر می‌خواهید انیمیشن فقط یکبار اجرا شود، این قسمت رو حذف کنید
              card1.classList.remove('movefromright');
              card2.classList.remove('movefrombottom');
              card3.classList.remove('movefromleft');
          }
      });
  }, getObserverOptions());

  // مشاهده یک المنت trigger برای membership cards
  const membershipSection = document.querySelector('.membership-cards-container'); // باید این المنت رو داشته باشی
  if (membershipSection) {
      cardsObserver.observe(membershipSection);
  }

  // برای المنت‌های عمومی‌تر (اگر المان‌های بیشتری داری)
  const generalObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.style.opacity = "1";
              entry.target.style.transform = "translateY(0)";
          }
      });
  }, getObserverOptions());

  // مشاهده تمام المنت‌هایی که می‌خواهید انیمیشن داشته باشند
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
      generalObserver.observe(el);
  });
}

// ریسپانسیو کردن Observer هنگام تغییر سایز صفحه
window.addEventListener('resize', function() {
  // اگر نیاز به re-initialize دارید، اینجا می‌توانید Observerها رو مجدداً ایجاد کنید
});

// نسخه جایگزین ساده‌تر (اگر می‌خواهید فقط یکبار انیمیشن اجرا شود)
function initScrollAnimationsSimple() {
  const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              // awards
              if (entry.target.classList.contains('awards')) {
                  const awardtext = document.querySelector('.award-text');
                  const awardimg = document.querySelector('.award-img');
                  awardtext.classList.add('fromright');
                  awardimg.classList.add('fromleft');
              }
              
              // membership cards
              if (entry.target.classList.contains('membership-section')) {
                  const card1 = document.querySelector('.card-1');
                  const card2 = document.querySelector('.card-2');
                  const card3 = document.querySelector('.card-3');
                  card1.classList.add('movefromright');
                  card2.classList.add('movefrombottom');
                  card3.classList.add('movefromleft');
              }
              
              // برای اجرای یکباره، unobserve کنید
              observer.unobserve(entry.target);
          }
      });
  }, {
      threshold: window.innerWidth < 768 ? 0.1 : 0.2
  });

  // مشاهده section‌ها
  const awardsSection = document.querySelector('.awards');
  const membershipSection = document.querySelector('.membership-section');
  
  if (awardsSection) observer.observe(awardsSection);
  if (membershipSection) observer.observe(membershipSection);
}