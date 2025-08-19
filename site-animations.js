
// Testimonial picture slides: multiple testimonials, keep sliding automatically
const testimonialSection = document.querySelector('#testimonial');
if (testimonialSection) {
  // Array of testimonial data (image, name, title, text)
  const testimonials = [
    {
      img: './images/jane D2.png',
      name: 'Jane D',
      title: 'Exceptional service!',
      text: 'With their expertise and creativity, they turned our vision into reality. Every detail was thoughtfully executed, making our dream home a perfect blend of style, functionality, and comfort. Truly exceptional!'
    },
    {
      img: './images/jane D3.png',
      name: 'Michael O',
      title: 'Professional and creative',
      text: 'The team was professional, creative, and attentive to our needs. The result exceeded our expectations. Highly recommended!'
    },
    {
      img: './images/jane D.png',
      name: 'Sarah K',
      title: 'Amazing transformation',
      text: 'Our home was transformed into a beautiful, functional space. The process was smooth and enjoyable. Thank you!'
    }
  ];

  // Create slide container if not present
  let slideContainer = testimonialSection.querySelector('.testimonial-slides');
  if (!slideContainer) {
    slideContainer = document.createElement('div');
    slideContainer.className = 'testimonial-slides relative w-full max-w-3xl mx-auto min-h-[220px] flex justify-center items-center';
    testimonialSection.querySelector('.flex.justify-center.items-center.w-full').innerHTML = '';
    testimonialSection.querySelector('.flex.justify-center.items-center.w-full').appendChild(slideContainer);
  }

  // Create slides
  testimonials.forEach((t, idx) => {
    const slide = document.createElement('div');
    slide.className = 'testimonial-slide absolute left-0 top-0 w-full h-full flex flex-row bg-white rounded-lg shadow-lg p-8 md:w-[600px] w-full items-center gap-8 z-10 mx-auto justify-center transition-all duration-700 opacity-0 translate-x-20';
    slide.innerHTML = `
      <div class="flex flex-col items-center">
        <img src="${t.img}" alt="${t.name}" class="w-32 h-32 rounded object-cover mb-4 shadow-xl" />
        <img src="./images/Frame 174.svg" alt="Quote Icon" class="w-16 h-16" />
      </div>
      <div class="flex-1 flex flex-col justify-center">
        <div class="font-bold text-2xl mb-2">${t.title}</div>
        <p class="text-gray-700 text-base mb-4">${t.text}</p>
        <div class="font-bold text-[#5a3a1b] text-lg">${t.name}</div>
      </div>
    `;
    slideContainer.appendChild(slide);
  });

  const slides = slideContainer.querySelectorAll('.testimonial-slide');
  let current = 0;
  function showSlide(idx) {
    slides.forEach((slide, i) => {
      if (i === idx) {
        slide.style.opacity = '1';
        slide.style.transform = 'translateX(0)';
        slide.style.zIndex = '2';
        slide.style.pointerEvents = 'auto';
      } else {
        slide.style.opacity = '0';
        slide.style.transform = 'translateX(80px)';
        slide.style.zIndex = '1';
        slide.style.pointerEvents = 'none';
      }
    });
  }
  showSlide(current);

  // Auto-slide
  let slideInterval = setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
  }, 3500);

  // Pause on hover
  slideContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
  slideContainer.addEventListener('mouseleave', () => {
    slideInterval = setInterval(() => {
      current = (current + 1) % slides.length;
      showSlide(current);
    }, 3500);
  });
}
  
  // Number icons in third section slide up, repeat on mouseenter
  const thirdSection = document.querySelectorAll('section')[2];
  if (thirdSection) {
    const numberIcons = thirdSection.querySelectorAll('.number-icon');
    let iconTimeouts = [];
    let mouseInside = false;
    function setInitialIcons() {
      iconTimeouts.forEach(t => clearTimeout(t));
      iconTimeouts = [];
      numberIcons.forEach((icon, i) => {
        icon.style.opacity = '0';
        icon.style.transform = 'translateY(80px)';
        icon.style.transition = 'none';
        if (i === 0) {
          icon.style.zIndex = '1';
          icon.style.position = 'relative';
        } else {
          icon.style.zIndex = '';
          icon.style.position = '';
        }
      });
    }
    setInitialIcons();
    function iconsIn() {
      setInitialIcons();
      void thirdSection.offsetWidth;
      numberIcons.forEach((icon, i) => {
        iconTimeouts.push(setTimeout(() => {
          icon.style.transition = 'transform 0.4s cubic-bezier(0.6,0.05,0.1,1), opacity 0.4s';
          if (i === 0) {
            icon.style.transform = 'translateY(-40px)';
            icon.style.opacity = '1';
            icon.style.zIndex = '3';
          } else {
            icon.style.transform = 'translateY(-20px)';
            icon.style.opacity = '1';
          }
          setTimeout(() => {
            icon.style.transition = 'transform 0.25s cubic-bezier(0.6,0.05,0.1,1)';
            icon.style.transform = 'translateY(0)';
            if (i === 0) {
              icon.style.zIndex = '1';
            }
          }, 350);
        }, i * 180));
      });
    }
    thirdSection.addEventListener('mouseenter', function() {
      mouseInside = true;
      iconsIn();
    });
    thirdSection.addEventListener('mouseleave', function() {
      mouseInside = false;
      setInitialIcons();
    });
    // Play once on load if in view, but not if mouse is already inside
    const iconsObserver = new window.IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !mouseInside) {
          iconsIn();
        }
      });
    }, { threshold: 0.3 });
    iconsObserver.observe(thirdSection);
  }

  // About Us section: left slides in from left, right from right
  const aboutSection = document.querySelector('section.animate-fadeInUp');
  if (aboutSection) {
    const left = aboutSection.querySelector('.about-left');
    const right = aboutSection.querySelector('.about-right');
    const aboutImg = right ? right.querySelector('img') : null;
    function setInitial() {
      if (left) {
        left.style.opacity = '0';
        left.style.transform = 'translateX(-60px)';
        left.style.transition = 'none';
      }
      if (right) {
        right.style.opacity = '0';
        right.style.transform = 'translateX(60px)';
        right.style.transition = 'none';
      }
      if (aboutImg) {
        aboutImg.style.opacity = '0';
        aboutImg.style.transform = 'translateX(60px)';
        aboutImg.style.transition = 'none';
      }
    }
    function aboutIn() {
      if (left) {
        left.style.transition = 'transform 0.8s cubic-bezier(0.6,0.05,0.1,1), opacity 0.8s';
        left.style.transform = 'translateX(0)';
        left.style.opacity = '1';
      }
      if (right) {
        right.style.transition = 'transform 0.8s cubic-bezier(0.6,0.05,0.1,1), opacity 0.8s';
        right.style.transform = 'translateX(0)';
        right.style.opacity = '1';
      }
      if (aboutImg) {
        aboutImg.style.transition = 'transform 0.8s cubic-bezier(0.6,0.05,0.1,1), opacity 0.8s';
        aboutImg.style.transform = 'translateX(0)';
        aboutImg.style.opacity = '1';
      }
    }
    setInitial();
    aboutSection.addEventListener('mouseenter', function() {
      setInitial();
      void aboutSection.offsetWidth;
      aboutIn();
    });
    aboutSection.addEventListener('mouseleave', setInitial);
    const observer = new window.IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          aboutIn();
        }
      });
    }, { threshold: 0.3 });
    observer.observe(aboutSection);
  }

  // Our Services section: right column cards bounce up one after the other
  const servicesSection = document.querySelector('.component-3');
  if (servicesSection) {
    const serviceCards = servicesSection.querySelectorAll('.flex-1.flex.flex-col.gap-6 > div');
    let serviceTimeouts = [];
    function setInitialServices() {
      serviceTimeouts.forEach(t => clearTimeout(t));
      serviceTimeouts = [];
      serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(80px)';
        card.style.transition = 'none';
      });
    }
    setInitialServices();
    function servicesInBounce() {
      setInitialServices();
      void servicesSection.offsetWidth;
      serviceCards.forEach((card, i) => {
        serviceTimeouts.push(setTimeout(() => {
          card.style.transition = 'transform 0.4s cubic-bezier(0.6,0.05,0.1,1), opacity 0.4s';
          card.style.transform = 'translateY(-20px)';
          card.style.opacity = '1';
          setTimeout(() => {
            card.style.transition = 'transform 0.25s cubic-bezier(0.6,0.05,0.1,1)';
            card.style.transform = 'translateY(0)';
          }, 350);
        }, i * 180));
      });
    }
    servicesSection.addEventListener('mouseenter', servicesInBounce);
    servicesSection.addEventListener('mouseleave', setInitialServices);
    const servicesObserver = new window.IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          servicesInBounce();
        }
      });
    }, { threshold: 0.3 });
    servicesObserver.observe(servicesSection);
  }
// site-animations.js
// This script triggers slide-in and widen-out animations for images in any section when hovered or focused.

document.addEventListener('DOMContentLoaded', function () {
  // Animate hero images in any section
  document.querySelectorAll('section').forEach(section => {
    const images = section.querySelectorAll('.flex.gap-6 img');
    if (images.length > 0) {
      function addAnimations() {
        images.forEach((img, i) => {
          img.classList.remove('animate-slideInBroaden', 'animate-slideInBroaden-2', 'animate-slideInBroaden-3', 'animate-slideInBroaden-4');
          void img.offsetWidth;
          if (i === 0) img.classList.add('animate-slideInBroaden');
          if (i === 1) img.classList.add('animate-slideInBroaden-2');
          if (i === 2) img.classList.add('animate-slideInBroaden-3');
          if (i === 3) img.classList.add('animate-slideInBroaden-4');
        });
      }
      function removeAnimations() {
        images.forEach((img) => {
          img.classList.remove('animate-slideInBroaden', 'animate-slideInBroaden-2', 'animate-slideInBroaden-3', 'animate-slideInBroaden-4');
        });
      }
      section.addEventListener('mouseenter', addAnimations);
      section.addEventListener('focusin', addAnimations);
      section.addEventListener('mouseleave', removeAnimations);
      section.addEventListener('focusout', removeAnimations);
    }
  });

  // About section left/right slide in
  const aboutSection = document.querySelector('section.animate-fadeInUp');
  if (aboutSection) {
    const left = aboutSection.querySelector('.about-left');
    const right = aboutSection.querySelector('.about-right');
    const aboutImg = right ? right.querySelector('img') : null;
    // Set initial state
    function setInitial() {
      if (left) {
        left.style.opacity = '0';
        left.style.transform = 'translateX(-60px)';
        left.style.transition = 'none';
      }
      if (right) {
        right.style.opacity = '0';
        right.style.transform = 'translateX(60px)';
        right.style.transition = 'none';
      }
      if (aboutImg) {
        aboutImg.style.opacity = '0';
        aboutImg.style.transform = 'translateX(60px)';
        aboutImg.style.transition = 'none';
      }
    }
    function aboutIn() {
      if (left) {
        left.style.transition = 'transform 0.8s cubic-bezier(0.6,0.05,0.1,1), opacity 0.8s';
        left.style.transform = 'translateX(0)';
        left.style.opacity = '1';
      }
      if (right) {
        right.style.transition = 'transform 0.8s cubic-bezier(0.6,0.05,0.1,1), opacity 0.8s';
        right.style.transform = 'translateX(0)';
        right.style.opacity = '1';
      }
      if (aboutImg) {
        aboutImg.style.transition = 'transform 0.8s cubic-bezier(0.6,0.05,0.1,1), opacity 0.8s';
        aboutImg.style.transform = 'translateX(0)';
        aboutImg.style.opacity = '1';
      }
    }
    setInitial();
    aboutSection.addEventListener('mouseenter', function() {
      setInitial();
      // Force reflow
      void aboutSection.offsetWidth;
      aboutIn();
    });
    aboutSection.addEventListener('mouseleave', setInitial);
    // Optionally, play once on load if in view
    const observer = new window.IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          aboutIn();
        }
      });
    }, { threshold: 0.3 });
    observer.observe(aboutSection);
  }
});
