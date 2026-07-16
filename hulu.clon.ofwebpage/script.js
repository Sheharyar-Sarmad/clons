

 document.addEventListener('DOMContentLoaded', () => {
          const hamburgerBtn = document.querySelector('.hamburger-btn');
          const navMenu = document.getElementById('main-navigation');

          // Function to toggle the menu's state
          function toggleMenu() {
            const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true' || false;
            hamburgerBtn.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('is-open');
          }

          // Add event listener for the hamburger button click
          if (hamburgerBtn) {
              hamburgerBtn.addEventListener('click', toggleMenu);
          }

          // Optional: Close menu on Escape key press
          document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
              toggleMenu();
            }
          });

          // Optional: Close menu when a link inside is clicked
          const navLinks = navMenu.querySelectorAll('a');
          navLinks.forEach(link => {
            link.addEventListener('click', () => {
              if (navMenu.classList.contains('is-open')) {
                toggleMenu();
              }
            });
          });
        });

















        
document.addEventListener('DOMContentLoaded', () => {
    const slidesContainer = document.querySelector('.slides');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');
    const totalSlides = dots.length;
    let currentSlideIndex = 0;

    const updateSlider = () => {
        const slideWidth = slidesContainer.querySelector('.slide').clientWidth;
        slidesContainer.style.transform = `translateX(${-currentSlideIndex * slideWidth}px)`;

        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlideIndex);
        });
    };

    const nextSlide = () => {
        currentSlideIndex = (currentSlideIndex + 1) % totalSlides;
        updateSlider();
    };

    const prevSlide = () => {
        currentSlideIndex = (currentSlideIndex - 1 + totalSlides) % totalSlides;
        updateSlider();
    };

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlideIndex = index;
            updateSlider();
        });
    });

});



