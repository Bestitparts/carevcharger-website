// Mobile menu toggle
function toggleMenu() {
  const menu = document.querySelector('.mobile-menu');
  const hamburger = document.querySelector('.hamburger');
  if (menu) menu.classList.toggle('active');
  if (hamburger) hamburger.classList.toggle('active');
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// Model tabs (for product detail pages with multiple models)
function switchModel(model) {
  document.querySelectorAll('.model-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.model-content').forEach(c => c.style.display = 'none');
  document.querySelector(`.model-tab[onclick*="${model}"]`)?.classList.add('active');
  document.getElementById(model) && (document.getElementById(model).style.display = 'block');
}

// Product filter
function filterProducts(type) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`.filter-btn[onclick*="${type}"]`)?.classList.add('active');
  document.querySelectorAll('.product-card').forEach(c => {
    if (type === 'all') {
      c.style.display = 'block';
    } else {
      c.style.display = c.dataset.type === type ? 'block' : 'none';
    }
  });
}

// Contact form (placeholder)
document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('.contact-form form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for your inquiry! We will get back to you within 24 hours.');
      form.reset();
    });
  }
});