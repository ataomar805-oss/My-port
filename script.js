// Smooth reveal on scroll
const revealItems = document.querySelectorAll('.card, .experience li');

const reveal = () => {
  const trigger = window.innerHeight * 0.85;

  revealItems.forEach(item => {
    const top = item.getBoundingClientRect().top;
    if (top < trigger) {
      item.classList.add('show');
    }
  });
};

revealItems.forEach(item => {
  item.style.opacity = '0';
  item.style.transform = 'translateY(30px)';
  item.style.transition = '0.7s ease';
});

window.addEventListener('scroll', reveal);
reveal();

// Navbar effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.style.background = '#f6b84c';
    navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
  } else {
    navbar.style.background = 'transparent';
    navbar.style.boxShadow = 'none';
  }
});

// Apply reveal animation
document.addEventListener('scroll', () => {
  revealItems.forEach(item => {
    if (item.classList.contains('show')) {
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    }
  });
});

console.log('Omar Atta Portfolio Loaded');