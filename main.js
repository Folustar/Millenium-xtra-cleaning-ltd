// Initialize AOS animations
AOS.init({
  duration: 800,
  once: true,
  offset: 100
});

// Sticky navbar effect on scroll
window.addEventListener('scroll', function() {
  const navbar = document.getElementById('mainNavbar');
  const backBtn = document.getElementById('backToTop');
  
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
    backBtn.classList.add('show');
  } else {
    navbar.classList.remove('scrolled');
    backBtn.classList.remove('show');
  }
});

// Back to top button functionality
const backBtn = document.getElementById('backToTop');
if (backBtn) {
  backBtn.addEventListener('click', function(e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Smooth scrolling for any internal anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href').substring(1);
    if (targetId && document.getElementById(targetId)) {
      e.preventDefault();
      document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Mobile menu auto-close after clicking (optional)
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const navbarCollapse = document.querySelector('.navbar-collapse');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (navbarCollapse.classList.contains('show')) {
      new bootstrap.Collapse(navbarCollapse).toggle();
    }
  });
});

// Simple form validation for contact page (client-side)
const contactForm = document.querySelector('form[action^="https://formsubmit.co"]');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    const name = this.querySelector('input[name="name"]');
    const email = this.querySelector('input[name="email"]');
    const message = this.querySelector('textarea[name="message"]');
    
    if (name && name.value.trim() === '') {
      e.preventDefault();
      alert('Please enter your full name.');
      name.focus();
      return false;
    }
    if (email && email.value.trim() === '') {
      e.preventDefault();
      alert('Please enter your email address.');
      email.focus();
      return false;
    }
    if (message && message.value.trim() === '') {
      e.preventDefault();
      alert('Please enter your message.');
      message.focus();
      return false;
    }
    // Form will submit to FormSubmit.co
    return true;
  });
}