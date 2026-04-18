/* ===================================
   PREMIUM GYM WEBSITE - JAVASCRIPT
   Mobile Menu | Interactive Elements | Image Loading
   =================================== */

document.addEventListener('DOMContentLoaded', function() {
  initMobileMenu();
  initScrollAnimations();
  initFormValidation();
  initImageFallbacks();
});

/* ===================================
   IMAGE LOADING FALLBACKS
   =================================== */

function initImageFallbacks() {
  const images = document.querySelectorAll('img');
  
  images.forEach(img => {
    // Handle failed image loads
    img.addEventListener('error', function() {
      this.style.display = 'none';
      
      // Create colored placeholder
      const placeholder = document.createElement('div');
      placeholder.className = 'image-placeholder';
      
      const colors = [
        'linear-gradient(135deg, #39FF14 0%, #121212 100%)',
        'linear-gradient(135deg, #2a2a2a 0%, #39FF14 100%)',
        'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)',
      ];
      
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      placeholder.style.cssText = `
        width: 100%;
        height: 100%;
        background: ${randomColor};
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 3rem;
        color: #39FF14;
        font-weight: bold;
      `;
      placeholder.textContent = '🏋️';
      
      if (this.parentNode) {
        this.parentNode.appendChild(placeholder);
      }
    });
    
    // Lazy load images
    if ('loading' in img) {
      img.loading = 'lazy';
    }
  });
}

/* ===================================
   MOBILE HAMBURGER MENU
   =================================== */

function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav');

  if (hamburger) {
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('active');
      nav.classList.toggle('active');
    });

    // Close menu when a nav link is clicked
    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      if (!event.target.closest('.header')) {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
      }
    });
  }
}

/* ===================================
   SCROLL ANIMATIONS
   =================================== */

function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all cards and rows for animation
  const cardElements = document.querySelectorAll('.card, .alt-row, .profile-card, .gallery-item');
  cardElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(element);
  });
}

/* ===================================
   FORM VALIDATION & SUBMISSION
   =================================== */

function initFormValidation() {
  const contactForm = document.querySelector('.contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form values
      const name = document.querySelector('input[name="name"]');
      const phone = document.querySelector('input[name="phone"]');
      const goal = document.querySelector('select[name="goal"]');
      const message = document.querySelector('textarea[name="message"]');
      
      // Simple validation
      if (!name.value.trim()) {
        showMessage('Please enter your name', 'error');
        return;
      }
      
      if (!phone.value.trim()) {
        showMessage('Please enter your phone number', 'error');
        return;
      }
      
      if (!goal.value) {
        showMessage('Please select a fitness goal', 'error');
        return;
      }
      
      if (!message.value.trim()) {
        showMessage('Please enter a message', 'error');
        return;
      }
      
      // If validation passes, show success message
      showMessage('✓ Thanks for reaching out! We\'ll contact you at ' + phone.value.trim() + ' within 24 hours. Get ready to transform!', 'success');
      
      // Clear form
      contactForm.reset();
      
      // Optional: In production, send data to backend here
      // sendFormData({ name: name.value, phone: phone.value, goal: goal.value, message: message.value });
    });
  }
}

/* ===================================
   UTILITY FUNCTIONS
   =================================== */

function showMessage(message, type) {
  // Remove existing message if present
  const existingMessage = document.querySelector('.form-message');
  if (existingMessage) {
    existingMessage.remove();
  }
  
  // Create message element
  const messageDiv = document.createElement('div');
  messageDiv.className = `form-message form-message-${type}`;
  messageDiv.textContent = message;
  messageDiv.style.cssText = `
    padding: 12px 16px;
    margin-bottom: 16px;
    border-radius: 4px;
    font-weight: 500;
    animation: slideDown 0.3s ease-out;
    ${type === 'success' 
      ? 'background-color: rgba(57, 255, 20, 0.2); border: 1px solid #39FF14; color: #39FF14;' 
      : 'background-color: rgba(255, 50, 50, 0.2); border: 1px solid #ff3232; color: #ff3232;'
    }
  `;
  
  // Add animation
  const style = document.createElement('style');
  if (!document.querySelector('style[data-message-animation]')) {
    style.setAttribute('data-message-animation', 'true');
    style.textContent = `
      @keyframes slideDown {
        from {
          opacity: 0;
          transform: translateY(-20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;
    document.head.appendChild(style);
  }
  
  // Insert message
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.insertBefore(messageDiv, contactForm.firstChild);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      messageDiv.style.animation = 'slideDown 0.3s ease-out reverse';
      setTimeout(() => messageDiv.remove(), 300);
    }, 5000);
  }
}

/* ===================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   =================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

/* ===================================
   PAGE LOAD ANIMATIONS
   =================================== */

window.addEventListener('load', function() {
  // Fade in body
  document.body.style.opacity = '1';
  
  // Animate header
  const header = document.querySelector('.header');
  if (header) {
    header.style.opacity = '1';
    header.style.animation = 'fadeIn 0.8s ease-out';
  }
  
  // Add fade-in animation styles
  if (!document.querySelector('style[data-page-load]')) {
    const style = document.createElement('style');
    style.setAttribute('data-page-load', 'true');
    style.textContent = `
      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      
      body {
        opacity: 0;
        animation: fadeIn 0.8s ease-out forwards;
      }
    `;
    document.head.appendChild(style);
  }
});

/* ===================================
   ACTIVE NAVIGATION HIGHLIGHT
   =================================== */

function highlightActiveNav() {
  const currentLocation = location.pathname;
  const navLinks = document.querySelectorAll('.nav a');
  
  navLinks.forEach(link => {
    let href = link.getAttribute('href');
    
    // Handle both absolute paths and file names
    if (href === currentLocation || 
        href === currentLocation.split('/').pop() ||
        (href === '/' || href === 'index.html') && currentLocation === '/') {
      link.style.color = 'var(--color-neon-green)';
      link.style.textShadow = '0 0 10px rgba(57, 255, 20, 0.6)';
    }
  });
}

// Call on page load
document.addEventListener('DOMContentLoaded', highlightActiveNav);

/* ===================================
   PARALLAX EFFECT (Optional)
   =================================== */

function initParallax() {
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  
  window.addEventListener('scroll', function() {
    parallaxElements.forEach(element => {
      const scrollPosition = window.pageYOffset;
      const speed = element.getAttribute('data-parallax') || 0.5;
      element.style.backgroundPosition = `center ${scrollPosition * speed}px`;
    });
  });
}

// Initialize parallax if elements exist
if (document.querySelector('[data-parallax]')) {
  initParallax();
}

/* ===================================
   UTILITY: PHONE NUMBER FORMATTING
   =================================== */

function initPhoneNumberFormatting() {
  const phoneInputs = document.querySelectorAll('input[type="tel"]');
  
  phoneInputs.forEach(input => {
    input.addEventListener('input', function(e) {
      let value = e.target.value.replace(/\D/g, '');
      
      if (value.length > 0) {
        if (value.length <= 3) {
          value = value;
        } else if (value.length <= 6) {
          value = value.slice(0, 3) + '-' + value.slice(3);
        } else {
          value = value.slice(0, 3) + '-' + value.slice(3, 6) + '-' + value.slice(6, 10);
        }
      }
      
      e.target.value = value;
    });
  });
}

document.addEventListener('DOMContentLoaded', initPhoneNumberFormatting);
