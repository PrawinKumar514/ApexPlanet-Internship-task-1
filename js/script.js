// ========== DOM CONTENT LOADED ==========
document.addEventListener('DOMContentLoaded', () => {
  // ========== THEME TOGGLE SYSTEM ==========
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;
  
  // Check for saved theme preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
  } else if (savedTheme === 'light') {
    body.classList.remove('dark-mode');
  } else {
    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      body.classList.add('dark-mode');
    }
  }
  
  // Theme toggle button functionality
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
      const isDark = body.classList.contains('dark-mode');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }
  
  // ========== SCROLL REVEAL ANIMATION ==========
  const fadeElements = document.querySelectorAll('.fade-in-up');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  
  fadeElements.forEach(el => revealObserver.observe(el));
  
  // ========== STATISTICS COUNTER ANIMATION ==========
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length) {
    const animateNumbers = () => {
      statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50;
        const updateCounter = () => {
          current += increment;
          if (current < target) {
            stat.innerText = Math.ceil(current);
            requestAnimationFrame(updateCounter);
          } else {
            stat.innerText = target;
          }
        };
        updateCounter();
      });
    };
    
    const statsSection = document.querySelector('.stats-section');
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateNumbers();
        statsObserver.disconnect();
      }
    }, { threshold: 0.3 });
    
    if (statsSection) statsObserver.observe(statsSection);
  }
  
  // ========== BACK TO TOP BUTTON ==========
  const backToTop = document.getElementById('back-to-top');
  
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });
    
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
  
  // ========== DOWNLOAD RESUME BUTTON ==========
  const downloadBtn = document.getElementById('downloadResumeBtn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      alert('📄 Resume download simulation: Prawin_Kumar_C_Resume.pdf would be downloaded.');
    });
  }
  
  // ========== PROJECT CARD BUTTONS ==========
  const projectButtons = document.querySelectorAll('.btn-card');
  projectButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const projectName = btn.getAttribute('data-project') || "this project";
      alert(`✨ Opening demo for "${projectName}". Full project case study available soon!`);
    });
  });
  
  // ========== CONTACT FORM VALIDATION ==========
  const contactForm = document.getElementById('contactForm');
  const feedbackDiv = document.getElementById('form-feedback');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      const subject = document.getElementById('subject')?.value.trim();
      const message = document.getElementById('message')?.value.trim();
      
      if (!name || !email || !subject || !message) {
        feedbackDiv.innerHTML = '<i class="fas fa-exclamation-circle"></i> All fields are required.';
        feedbackDiv.style.color = '#dc2626';
        return;
      }
      if (!email.includes('@') || !email.includes('.')) {
        feedbackDiv.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please enter a valid email address.';
        feedbackDiv.style.color = '#dc2626';
        return;
      }
      
      feedbackDiv.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your message has been sent (demo).';
      feedbackDiv.style.color = '#16a34a';
      contactForm.reset();
      setTimeout(() => { feedbackDiv.innerHTML = ''; }, 4000);
    });
  }
  
  // ========== ACTIVE NAVIGATION STATE ==========
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.main-nav a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.setAttribute('aria-current', 'page');
      link.classList.add('active');
    } else {
      link.removeAttribute('aria-current');
    }
  });
  
  // ========== KEYBOARD ACCESSIBILITY ==========
  document.querySelectorAll('.btn-card, .btn, .theme-toggle, .back-to-top').forEach(btn => {
    btn.setAttribute('tabindex', '0');
  });
});