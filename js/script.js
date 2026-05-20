// script.js - Shared JavaScript for all pages (counter animation, etc.)
document.addEventListener('DOMContentLoaded', () => {
  // Animate counter numbers on index page
  const counters = document.querySelectorAll('.counter');
  const speed = 200;

  const animateCounter = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;
      const increment = target / speed;
      
      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(animateCounter, 10);
      } else {
        counter.innerText = target;
      }
    });
  };

  // Intersection Observer to trigger counter when visible
  const statSection = document.querySelector('.stat-item');
  if (statSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    const statContainer = document.querySelector('.bg-black.py-5.border-top');
    if (statContainer) observer.observe(statContainer);
  }

  // Active navigation highlight based on current page (simple detection)
  const currentLocation = window.location.pathname;
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href && currentLocation.includes(href.replace('.html',''))) {
      link.classList.add('active');
    } else if (currentLocation.endsWith('/') && href === 'index.html') {
      link.classList.add('active');
    }
  });
});