document.addEventListener('DOMContentLoaded', () => {
  // Animated Counters
  const counters = document.querySelectorAll('.counter');
  const speed = 200; // The lower the slower

  const animateCounters = () => {
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const inc = target / speed;

        if (count < target) {
          counter.innerText = Math.ceil(count + inc);
          setTimeout(updateCount, 1);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  };

  // Intersection Observer for Counters
  const statsContainer = document.getElementById('stats-container');
  if (statsContainer) {
    const observer = new IntersectionObserver(entries => {
      if(entries[0].isIntersecting) {
        animateCounters();
        observer.disconnect();
      }
    });
    observer.observe(statsContainer);
  }

  // Slider Logic
  const slider = document.getElementById('slider');
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');
  
  if (slider) {
    let index = 0;
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;

    const showSlide = (i) => {
      if(i < 0) index = totalSlides - 1;
      else if(i >= totalSlides) index = 0;
      else index = i;
      slider.style.transform = `translateX(-${index * 100}%)`;
    };

    prevBtn.addEventListener('click', () => showSlide(index - 1));
    nextBtn.addEventListener('click', () => showSlide(index + 1));
    
    setInterval(() => {
      showSlide(index + 1);
    }, 5000);
  }

  // Modal Logic
  const modal = document.getElementById('package-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const closeBtns = document.querySelectorAll('.close-modal');
  const viewBtns = document.querySelectorAll('.view-details-btn');

  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modalTitle.innerText = btn.getAttribute('data-title');
      modalDesc.innerText = btn.getAttribute('data-desc');
      modal.classList.add('show');
    });
  });

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modal.classList.remove('show');
    });
  });

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('show');
    }
  });

  // Form Validation
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const msg = document.getElementById('message');

      const showError = (input, message) => {
        const formGroup = input.parentElement;
        const errorMsg = formGroup.querySelector('.error-msg');
        errorMsg.innerText = message;
        errorMsg.style.display = 'block';
        valid = false;
      };

      const clearError = (input) => {
        const formGroup = input.parentElement;
        const errorMsg = formGroup.querySelector('.error-msg');
        errorMsg.style.display = 'none';
      };

      if (name.value.trim() === '') showError(name, 'Name is required'); else clearError(name);
      
      const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
      if (!emailRegex.test(email.value)) showError(email, 'Valid email is required'); else clearError(email);
      
      if (msg.value.trim() === '') showError(msg, 'Message is required'); else clearError(msg);

      if (valid) {
        alert('Message sent successfully!');
        contactForm.reset();
      }
    });
  }
});
