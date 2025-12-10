
// script.js - scripts simples para interação
document.addEventListener('DOMContentLoaded', function() {
  // Example: smooth scroll for navbar links
  document.querySelectorAll('a.nav-link[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({behavior: 'smooth'});
    });
  });
});
